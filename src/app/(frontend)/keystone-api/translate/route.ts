// Medical translation endpoint.
//
// Privacy design: the text arrives, is rewritten and translated in memory, and the
// response goes straight back. Nothing is written to a database, file, cache or log.
// Errors are reported by code only, never with the submitted text.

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

export type TranslateResponse = {
  /** Original text split into sentences. */
  original: string[]
  /** Language Google detected for the original (a Google code such as "en" or "zh-CN"). */
  detectedLanguage: string
  /** Plain-language English version. */
  plainEnglish: string[]
  /** Plain-language version in the requested language. */
  translated: string[]
  targetLanguage: WrittenLanguageCode
  /** True when every number in the plain-English version also appears in the translation. */
  numbersVerified: boolean
}

function fail(code: TranslateErrorCode, status: number, extra: Record<string, unknown> = {}) {
  return Response.json({ error: code, ...extra }, { status, headers: responseHeaders })
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return fail('forbidden', 403)
  if (!request.headers.get('content-type')?.includes('application/json')) {
    return fail('bad_request', 415)
  }

  const limit = rateLimit(clientKey(request), RATE_LIMIT, RATE_WINDOW_MS)
  if (!limit.allowed) {
    return fail('rate_limited', 429, { retryAfterSeconds: limit.retryAfterSeconds })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return fail('bad_request', 400)
  }
  if (!body || typeof body !== 'object') return fail('bad_request', 400)

  const { text, targetLanguage, consent } = body as Record<string, unknown>
  if (consent !== true) return fail('consent_required', 400)

  const normalizedText = typeof text === 'string' ? text.trim() : ''
  if (!normalizedText || normalizedText.length > MAX_CHARACTERS) return fail('bad_request', 400)
  if (!isWrittenLanguageCode(targetLanguage)) return fail('bad_request', 400)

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
      return fail('not_configured', 503)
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
    return Response.json(payload, { headers: responseHeaders })
  } catch (error) {
    if (error instanceof TranslationNotConfiguredError) return fail('not_configured', 503)
    if (error instanceof TranslationServiceError) {
      // Log the status code only. Never log the request body.
      console.error(`[keystone] translation service error ${error.status}`)
      return fail('service_error', 502)
    }
    console.error('[keystone] translation failed')
    return fail('service_error', 500)
  }
}
