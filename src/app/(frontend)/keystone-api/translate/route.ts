// Medical translation endpoint.
//
// Privacy design: the text arrives, is rewritten and translated in memory, and the
// response goes straight back. Nothing is written to a database, file, cache or log.
// Errors are reported by code only, never with the submitted text.

import type { TranslateResponse } from '@/lib/translate-types'
import {
  translateSegments,
  translationConfigured,
  TranslationNotConfiguredError,
  TranslationServiceError,
} from '@/lib/google-translate'
import { getLanguage, isWrittenLanguageCode, type WrittenLanguageCode } from '@/lib/languages'
import { numbersMatch, sentencesFrom, simplifyEnglish } from '@/lib/medical-translation'
import { clientKey, isSameOrigin, rateLimit } from '@/lib/rate-limit'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

const MAX_CHARACTERS = 3000
const RATE_LIMIT = 20
const RATE_WINDOW_MS = 10 * 60 * 1000

const responseHeaders = {
  'Cache-Control': 'private, no-store, max-age=0',
  'Content-Security-Policy': "default-src 'none'",
  'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff',
}

export type TranslateErrorCode =
  | 'bad_request'
  | 'consent_required'
  | 'forbidden'
  | 'rate_limited'
  | 'not_configured'
  | 'service_error'

export type { TranslateResponse } from '@/lib/translate-types'

// Other sites allowed to call this endpoint, such as the GitHub Pages copy of Keystone.
// Set TRANSLATE_ALLOWED_ORIGINS to a comma-separated list, e.g. https://name.github.io
const allowedOrigins = (process.env.TRANSLATE_ALLOWED_ORIGINS || '')
  .split(',')
  .map((value) => value.trim().replace(/\/$/, ''))
  .filter(Boolean)

function corsHeaders(request: Request): Record<string, string> {
  const origin = request.headers.get('origin')
  if (!origin || !allowedOrigins.includes(origin)) return {}
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '600',
    Vary: 'Origin',
  }
}

function fail(code: TranslateErrorCode, status: number, extra: Record<string, unknown> = {}, cors: Record<string, string> = {}) {
  return Response.json({ error: code, ...extra }, { status, headers: { ...responseHeaders, ...cors } })
}

export async function OPTIONS(request: Request) {
  const cors = corsHeaders(request)
  return new Response(null, { status: Object.keys(cors).length ? 204 : 403, headers: cors })
}

export async function POST(request: Request) {
  const cors = corsHeaders(request)
  const allowed = isSameOrigin(request) || Object.keys(cors).length > 0
  if (!allowed) return fail('forbidden', 403)
  if (!request.headers.get('content-type')?.includes('application/json')) {
    return fail('bad_request', 415, {}, cors)
  }

  const limit = rateLimit(clientKey(request), RATE_LIMIT, RATE_WINDOW_MS)
  if (!limit.allowed) {
    return fail('rate_limited', 429, { retryAfterSeconds: limit.retryAfterSeconds }, cors)
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return fail('bad_request', 400, {}, cors)
  }
  if (!body || typeof body !== 'object') return fail('bad_request', 400, {}, cors)

  const { text, targetLanguage, consent } = body as Record<string, unknown>
  if (consent !== true) return fail('consent_required', 400, {}, cors)

  const normalizedText = typeof text === 'string' ? text.trim() : ''
  if (!normalizedText || normalizedText.length > MAX_CHARACTERS) return fail('bad_request', 400, {}, cors)
  if (!isWrittenLanguageCode(targetLanguage)) return fail('bad_request', 400, {}, cors)

  const original = sentencesFrom(normalizedText).slice(0, 120)
  const target = getLanguage(targetLanguage).google!

  try {
    let detectedLanguage = 'en'
    let english = original

    if (translationConfigured()) {
      // Step 1: bring the original into English (Google detects the source language).
      const toEnglish = await translateSegments(original, 'en')
      detectedLanguage = toEnglish.detected ?? 'en'
      if (!detectedLanguage.startsWith('en')) english = toEnglish.translations
    } else if (targetLanguage !== 'en') {
      // Without a translation service only the English plain-language rewrite can run.
      return fail('not_configured', 503, {}, cors)
    }

    // Step 2: rewrite medical shorthand and jargon in plain English.
    const plainEnglish = english.map(simplifyEnglish)

    // Step 3: translate the plain-language version into the requested language.
    let translated = plainEnglish
    if (targetLanguage !== 'en') {
      translated = (await translateSegments(plainEnglish, target, 'en')).translations
    }

    const payload: TranslateResponse = {
      original,
      detectedLanguage,
      plainEnglish,
      translated,
      targetLanguage,
      numbersVerified: numbersMatch(plainEnglish.join(' '), translated.join(' ')),
    }
    return Response.json(payload, { headers: { ...responseHeaders, ...cors } })
  } catch (error) {
    if (error instanceof TranslationNotConfiguredError) return fail('not_configured', 503, {}, cors)
    if (error instanceof TranslationServiceError) {
      // Log the status code only. Never log the request body.
      console.error(`[keystone] translation service error ${error.status}`)
      return fail('service_error', 502, {}, cors)
    }
    console.error('[keystone] translation failed')
    return fail('service_error', 500, {}, cors)
  }
}
