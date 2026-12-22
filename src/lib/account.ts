'use client'

// Optional Keystone accounts (Supabase). Everything saved to an account is locked on the
// device first (see vault-crypto.ts), so the account server only ever holds an email address
// and an encrypted blob it cannot open.

import { useSyncExternalStore } from 'react'
import { accountsConfig } from '@/config/accounts'
import { onStoredChange, readStored, removeStored, writeStored, type StoredKey } from './storage'
import { deriveKeys, lock, unlock } from './vault-crypto'

export type Session = {
  email: string
  userId: string
  accessToken: string
  refreshToken: string
  /** Milliseconds since 1970. */
  expiresAt: number
  /** Unlocks saved info. Never sent anywhere. */
  vaultKey: string
}

/** What an account keeps in sync across devices. */
const SYNCED: StoredKey[] = [
  'language',
  'target-language',
  'onboarding-complete',
  'onboarding-answers',
  'priority',
  'tour-complete',
  'large-text',
  'high-contrast',
  'translation-consent',
  'terms-accepted',
  'medical-info',
  'history',
]

/** Personal details removed from this device on sign-out (they stay in the account). */
const PERSONAL: StoredKey[] = ['medical-info', 'history', 'onboarding-answers']

export type AccountError = 'exists' | 'wrong-password' | 'weak-password' | 'busy' | 'offline' | 'not-set-up' | 'failed'

export class AccountProblem extends Error {
  constructor(public code: AccountError) {
    super(code)
  }
}

// ---------- Session state, shared with React ----------

type State = { session: Session | null; saving: boolean; lastSaved: number | null }
let state: State = { session: null, saving: false, lastSaved: null }
let loaded = false
const subscribers = new Set<() => void>()

function emit(next: Partial<State>) {
  state = { ...state, ...next }
  subscribers.forEach((notify) => notify())
}

function load() {
  if (loaded || typeof window === 'undefined') return
  loaded = true
  try {
    const raw = readStored('account')
    if (raw) state = { ...state, session: JSON.parse(raw) as Session }
  } catch {
    // A damaged entry means signed out.
  }
}

function subscribe(notify: () => void) {
  load()
  subscribers.add(notify)
  return () => {
    subscribers.delete(notify)
  }
}

const serverState: State = { session: null, saving: false, lastSaved: null }

export function useAccount() {
  const current = useSyncExternalStore(
    subscribe,
    () => {
      load()
      return state
    },
    () => serverState,
  )
  return { enabled: Boolean(accountsConfig), ...current }
}

export function currentSession() {
  load()
  return state.session
}

function setSession(session: Session | null) {
  if (session) writeStored('account', JSON.stringify(session))
  else removeStored('account')
  emit({ session })
}

// ---------- Talking to the account server ----------

async function request<T>(path: string, init: RequestInit & { token?: string } = {}): Promise<{ status: number; body: T }> {
  if (!accountsConfig) throw new AccountProblem('not-set-up')
  const headers: Record<string, string> = {
    apikey: accountsConfig.anonKey,
    'Content-Type': 'application/json',
    Authorization: `Bearer ${init.token ?? accountsConfig.anonKey}`,
    ...((init.headers as Record<string, string>) ?? {}),
  }
  let response: Response
  try {
    response = await fetch(`${accountsConfig.url}${path}`, { ...init, headers, credentials: 'omit', cache: 'no-store' })
  } catch {
    throw new AccountProblem('offline')
  }
  const text = await response.text()
  let body: unknown = null
  try {
    body = text ? JSON.parse(text) : null
  } catch {
    body = text
  }
  return { status: response.status, body: body as T }
}

type TokenReply = {
  access_token?: string
  refresh_token?: string
  expires_in?: number
  user?: { id: string; email?: string }
  error_code?: string
  msg?: string
  error_description?: string
}

function sessionFrom(reply: TokenReply, email: string, vaultKey: string): Session | null {
  if (!reply.access_token || !reply.refresh_token || !reply.user) return null
  return {
    email,
    userId: reply.user.id,
    accessToken: reply.access_token,
    refreshToken: reply.refresh_token,
    expiresAt: Date.now() + (reply.expires_in ?? 3600) * 1000,
    vaultKey,
  }
}

/** A valid access token, refreshing it if it is about to run out. */
async function token(): Promise<string> {
  const session = currentSession()
  if (!session) throw new AccountProblem('failed')
  if (session.expiresAt - Date.now() > 60_000) return session.accessToken
  const { status, body } = await request<TokenReply>('/auth/v1/token?grant_type=refresh_token', {
    method: 'POST',
    body: JSON.stringify({ refresh_token: session.refreshToken }),
  })
  const next = status < 300 ? sessionFrom(body, session.email, session.vaultKey) : null
  if (!next) {
    // The sign-in has expired or was removed: sign out on this device.
    setSession(null)
    throw new AccountProblem('failed')
  }
  setSession(next)
  return next.accessToken
}

// ---------- Saved info ("vault") ----------

type Vault = { version: 1; saved: Partial<Record<StoredKey, string>> }

function collect(): Vault {
  const saved: Partial<Record<StoredKey, string>> = {}
  for (const key of SYNCED) {
    const value = readStored(key)
    if (value !== null) saved[key] = value
  }
  return { version: 1, saved }
}

let applying = false

/** Uploads this device's saved info, locked. */
export async function saveNow() {
  const session = currentSession()
  if (!session) return
  emit({ saving: true })
  try {
    const data = await lock(collect(), session.vaultKey)
    const { status } = await request('/rest/v1/vaults?on_conflict=user_id', {
      method: 'POST',
      token: await token(),
      headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
      body: JSON.stringify({ user_id: session.userId, data, updated_at: new Date().toISOString() }),
    })
    if (status >= 300) throw new AccountProblem('failed')
    emit({ lastSaved: Date.now() })
  } finally {
    emit({ saving: false })
  }
}

/** Downloads the account's saved info onto this device. Returns false if there is none yet. */
async function restore(): Promise<boolean> {
  const session = currentSession()
  if (!session) return false
  const { status, body } = await request<{ data: string }[]>(`/rest/v1/vaults?select=data&user_id=eq.${session.userId}`, {
    token: await token(),
  })
  if (status >= 300) throw new AccountProblem('failed')
  const row = Array.isArray(body) ? body[0] : undefined
  if (!row?.data) return false
  const vault = await unlock<Vault>(row.data, session.vaultKey)
  applying = true
  try {
    for (const key of SYNCED) {
      const value = vault.saved[key]
      if (typeof value === 'string') writeStored(key, value)
    }
  } finally {
    applying = false
  }
  return true
}

// Save a moment after anything synced changes, while signed in.
let timer: ReturnType<typeof setTimeout> | undefined
if (typeof window !== 'undefined') {
  onStoredChange((key) => {
    if (applying || !SYNCED.includes(key) || !currentSession()) return
    clearTimeout(timer)
    timer = setTimeout(() => {
      void saveNow().catch(() => undefined)
    }, 1500)
  })
}

// ---------- What the pages call ----------

function check(email: string, password: string) {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) throw new AccountProblem('failed')
  if (password.length < 8) throw new AccountProblem('weak-password')
}

/** Creates an account. Returns "check-email" if the server wants the address confirmed first. */
export async function createAccount(email: string, password: string): Promise<'signed-in' | 'check-email'> {
  check(email, password)
  const keys = await deriveKeys(email, password)
  const { status, body } = await request<TokenReply & { id?: string }>('/auth/v1/signup', {
    method: 'POST',
    body: JSON.stringify({ email: email.trim(), password: keys.signInSecret }),
  })
  if (status === 422 || body?.error_code === 'user_already_exists') throw new AccountProblem('exists')
  if (status === 429) throw new AccountProblem('busy')
  if (status >= 300) throw new AccountProblem('failed')
  const session = sessionFrom(body, email.trim(), keys.vaultKey)
  if (!session) return 'check-email'
  setSession(session)
  await saveNow()
  return 'signed-in'
}

/** Signs in and brings the account's saved info onto this device. */
export async function signIn(email: string, password: string) {
  check(email, password)
  const keys = await deriveKeys(email, password)
  const { status, body } = await request<TokenReply>('/auth/v1/token?grant_type=password', {
    method: 'POST',
    body: JSON.stringify({ email: email.trim(), password: keys.signInSecret }),
  })
  if (status === 400 || status === 401) throw new AccountProblem('wrong-password')
  if (status === 429) throw new AccountProblem('busy')
  const session = status < 300 ? sessionFrom(body, email.trim(), keys.vaultKey) : null
  if (!session) throw new AccountProblem('failed')
  setSession(session)
  const restored = await restore()
  // A new account on this device: keep what is here and save it.
  if (!restored) await saveNow()
}

/** Signs out. Personal details leave this device; they stay safe in the account. */
export async function signOut() {
  const session = currentSession()
  if (session) {
    try {
      await saveNow()
      await request('/auth/v1/logout', { method: 'POST', token: await token() })
    } catch {
      // Signing out on this device works even offline.
    }
  }
  setSession(null)
  PERSONAL.forEach(removeStored)
}

/** Deletes the account and everything saved in it. */
export async function deleteAccount() {
  const { status } = await request('/rest/v1/rpc/delete_my_account', { method: 'POST', token: await token(), body: '{}' })
  if (status >= 300) throw new AccountProblem('failed')
  setSession(null)
  PERSONAL.forEach(removeStored)
}

// ---------- Saved translations ----------

export type SavedTranslation = {
  at: string
  targetLanguage: string
  original: string[]
  plainEnglish: string[]
  translated: string[]
}

const MAX_SAVED = 50

export function readHistory(): SavedTranslation[] {
  try {
    const value = JSON.parse(readStored('history') ?? '[]') as SavedTranslation[]
    return Array.isArray(value) ? value : []
  } catch {
    return []
  }
}

/** Keeps a translation in the account (only while signed in). */
export function rememberTranslation(entry: Omit<SavedTranslation, 'at'>) {
  if (!currentSession()) return
  const next = [{ ...entry, at: new Date().toISOString() }, ...readHistory()].slice(0, MAX_SAVED)
  writeStored('history', JSON.stringify(next))
}

export function forgetTranslation(at: string) {
  writeStored('history', JSON.stringify(readHistory().filter((item) => item.at !== at)))
}

// ---------- Free translations without an account ----------

export function freeTranslationsUsed() {
  return Number(readStored('free-translations') ?? '0') || 0
}

export function countFreeTranslation() {
  writeStored('free-translations', String(freeTranslationsUsed() + 1))
}
