'use client'

import { useState } from 'react'
import {
  AccountProblem,
  createAccount,
  deleteAccount,
  forgetTranslation,
  readHistory,
  signIn,
  signOut,
  useAccount,
  type SavedTranslation,
} from '@/lib/account'
import { getLanguage, isLanguageCode } from '@/lib/languages'
import { Icon } from '../components/Icon'
import { PageHeader } from '../components/PageHeader'
import { useI18n } from '../i18n/I18nProvider'
import { msg } from '../i18n/msg'
import type { Page } from './types'

const problems = {
  exists: msg('There is already an account with this email. Sign in instead.'),
  'wrong-password': msg('The email or password is not right. Check them and try again.'),
  'weak-password': msg('Use a password with at least 8 characters.'),
  busy: msg('Too many tries. Wait a few minutes and try again.'),
  offline: msg('Keystone could not connect. Check your internet connection and try again.'),
  'not-set-up': msg('Accounts are not available yet.'),
  failed: msg('Something went wrong. Check your email address and try again.'),
} as const

function SavedItem({ item, onDelete }: { item: SavedTranslation; onDelete: () => void }) {
  const { t, language } = useI18n()
  const [open, setOpen] = useState(false)
  const target = isLanguageCode(item.targetLanguage) ? getLanguage(item.targetLanguage) : null
  const date = new Date(item.at)
  const locale = isLanguageCode(language) ? getLanguage(language).bcp47 : 'en-US'
  return (
    <li className="saved-item">
      <button aria-expanded={open} className="saved-item-head" onClick={() => setOpen(!open)} type="button">
        <span>
          <strong>{item.plainEnglish[0] ?? item.original[0]}</strong>
          <small>
            {date.toLocaleDateString(locale, { year: 'numeric', month: 'long', day: 'numeric' })}
            {target && target.code !== 'en' ? ` · ${target.native}` : ''}
          </small>
        </span>
        <Icon name={open ? 'close' : 'arrow'} size={18} />
      </button>
      {open && (
        <div className="saved-item-body">
          <div>
            <h3>{t('Plain English')}</h3>
            <ol>
              {item.plainEnglish.map((line, index) => (
                <li key={index}>{line}</li>
              ))}
            </ol>
          </div>
          {target && target.code !== 'en' && item.translated.length > 0 && (
            <div lang={target.bcp47} dir={target.rtl ? 'rtl' : 'ltr'}>
              <h3>{target.native}</h3>
              <ol>
                {item.translated.map((line, index) => (
                  <li key={index}>{line}</li>
                ))}
              </ol>
            </div>
          )}
          <button className="text-link danger-link" onClick={onDelete} type="button">
            <Icon name="trash" size={16} /> {t('Remove from my account')}
          </button>
        </div>
      )}
    </li>
  )
}

export function AccountPage({ go, start = 'create' }: { go: (page: Page) => void; start?: 'create' | 'sign-in' }) {
  const { t } = useI18n()
  const account = useAccount()
  const [mode, setMode] = useState<'create' | 'sign-in'>(start)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [understood, setUnderstood] = useState(false)
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState<keyof typeof problems | 'mismatch' | null>(null)
  const [checkEmail, setCheckEmail] = useState(false)
  const [history, setHistory] = useState<SavedTranslation[]>(() => (typeof window === 'undefined' ? [] : readHistory()))
  const [confirmDelete, setConfirmDelete] = useState(false)

  const header = (
    <PageHeader
      eyebrow={t('Optional')}
      title={t('Your Keystone account')}
      description={t('Save your translations and medical info, and get them back on any phone or computer.')}
    />
  )

  if (!account.enabled) {
    return (
      <>
        {header}
        <p className="account-note">{t('Accounts are not available yet.')}</p>
      </>
    )
  }

  if (account.session) {
    return (
      <>
        {header}
        <section className="settings-card account-card">
          <div className="account-signed-in">
            <span className="account-avatar" aria-hidden="true">
              <Icon name="lock" size={20} />
            </span>
            <div>
              <small>{t('Signed in as')}</small>
              <strong dir="ltr">{account.session.email}</strong>
              <span className="account-status" role="status">
                {account.saving ? t('Saving…') : t('Your saved info is locked with your password.')}
              </span>
            </div>
          </div>
          <div className="account-actions">
            <button className="secondary-action" onClick={() => go('medical-info')} type="button">
              <Icon name="id-card" size={18} /> {t('My medical info')}
            </button>
            <button className="secondary-action" onClick={() => go('translate')} type="button">
              <Icon name="translate" size={18} /> {t('Translate')}
            </button>
          </div>
        </section>

        <section className="settings-card account-card">
          <h2>{t('Saved translations')}</h2>
          {history.length === 0 ? (
            <p className="account-note">
              {t('Translations you make while signed in are saved here, so you can find them again.')}
            </p>
          ) : (
            <ul className="saved-list">
              {history.map((item) => (
                <SavedItem
                  item={item}
                  key={item.at}
                  onDelete={() => {
                    forgetTranslation(item.at)
                    setHistory(readHistory())
                  }}
                />
              ))}
            </ul>
          )}
        </section>

        <section className="account-footer">
          <button
            className="secondary-action"
            disabled={busy}
            onClick={async () => {
              setBusy(true)
              await signOut()
              setBusy(false)
              setHistory([])
            }}
            type="button"
          >
            {t('Sign out')}
          </button>
          <small>{t('Signing out removes your saved info from this device. It stays safe in your account.')}</small>
          <div className="medical-delete">
            {confirmDelete ? (
              <>
                <span>{t('Delete your account and everything saved in it? This cannot be undone.')}</span>
                <button
                  className="danger-action"
                  disabled={busy}
                  onClick={async () => {
                    setBusy(true)
                    try {
                      await deleteAccount()
                      setHistory([])
                    } catch (error) {
                      setProblem(error instanceof AccountProblem ? error.code : 'failed')
                    } finally {
                      setBusy(false)
                      setConfirmDelete(false)
                    }
                  }}
                  type="button"
                >
                  {t('Yes, delete my account')}
                </button>
                <button className="text-link" onClick={() => setConfirmDelete(false)} type="button">
                  {t('Cancel')}
                </button>
              </>
            ) : (
              <button className="text-link danger-link" onClick={() => setConfirmDelete(true)} type="button">
                <Icon name="trash" size={16} /> {t('Delete my account')}
              </button>
            )}
          </div>
          {problem && problem !== 'mismatch' && (
            <p className="account-problem" role="alert">
              {t(problems[problem])}
            </p>
          )}
        </section>
      </>
    )
  }

  const submit = async () => {
    setProblem(null)
    if (mode === 'create' && password !== confirm) {
      setProblem('mismatch')
      return
    }
    setBusy(true)
    try {
      if (mode === 'create') {
        const result = await createAccount(email, password)
        if (result === 'check-email') {
          setCheckEmail(true)
          setMode('sign-in')
        }
      } else {
        await signIn(email, password)
        // Bring this device fully in line with the account's saved settings.
        window.location.reload()
      }
    } catch (error) {
      setProblem(error instanceof AccountProblem ? error.code : 'failed')
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      {header}
      <div className="privacy-note account-lock-note">
        <Icon name="lock" size={18} />
        <span>
          <strong>{t('Locked with your password.')}</strong>{' '}
          {t(
            'Your saved info is encrypted on this device before it is stored, so Keystone cannot read it. If you forget your password, no one can recover it.',
          )}
        </span>
      </div>
      <section className="settings-card account-form-card">
        <div className="account-tabs" role="tablist">
          <button
            aria-selected={mode === 'create'}
            className={mode === 'create' ? 'active' : ''}
            onClick={() => {
              setMode('create')
              setProblem(null)
            }}
            role="tab"
            type="button"
          >
            {t('Create an account')}
          </button>
          <button
            aria-selected={mode === 'sign-in'}
            className={mode === 'sign-in' ? 'active' : ''}
            onClick={() => {
              setMode('sign-in')
              setProblem(null)
            }}
            role="tab"
            type="button"
          >
            {t('Sign in')}
          </button>
        </div>
        {checkEmail && (
          <p className="account-good" role="status">
            <Icon name="check" size={16} /> {t('Check your email and tap the link to confirm your account. Then sign in here.')}
          </p>
        )}
        <form
          className="medical-form account-form"
          onSubmit={(event) => {
            event.preventDefault()
            void submit()
          }}
        >
          <label className="medical-field">
            <span>{t('Email')}</span>
            <input
              autoComplete="email"
              dir="ltr"
              inputMode="email"
              onChange={(event) => setEmail(event.target.value)}
              required
              type="email"
              value={email}
            />
          </label>
          <label className="medical-field">
            <span>
              {t('Password')}
              {mode === 'create' && <small>{t('At least 8 characters.')}</small>}
            </span>
            <input
              autoComplete={mode === 'create' ? 'new-password' : 'current-password'}
              dir="ltr"
              minLength={8}
              onChange={(event) => setPassword(event.target.value)}
              required
              type="password"
              value={password}
            />
          </label>
          {mode === 'create' && (
            <>
              <label className="medical-field">
                <span>{t('Type your password again')}</span>
                <input
                  autoComplete="new-password"
                  dir="ltr"
                  onChange={(event) => setConfirm(event.target.value)}
                  required
                  type="password"
                  value={confirm}
                />
              </label>
              <label className="consent-check">
                <input checked={understood} onChange={(event) => setUnderstood(event.target.checked)} type="checkbox" />
                <span>{t('I understand that if I forget my password, my saved info cannot be recovered.')}</span>
              </label>
            </>
          )}
          {problem && (
            <p className="account-problem" role="alert">
              {problem === 'mismatch' ? t('The two passwords do not match.') : t(problems[problem])}
            </p>
          )}
          <div className="medical-form-actions">
            <button className="primary-action" disabled={busy || (mode === 'create' && !understood)} type="submit">
              {busy ? t('Please wait…') : mode === 'create' ? t('Create my free account') : t('Sign in')}
            </button>
          </div>
        </form>
        <ul className="account-benefits">
          <li>
            <Icon name="check" size={16} /> {t('Unlimited translations')}
          </li>
          <li>
            <Icon name="check" size={16} /> {t('Find your past translations again')}
          </li>
          <li>
            <Icon name="check" size={16} /> {t('Your medical info and settings on every device')}
          </li>
        </ul>
      </section>
    </>
  )
}
