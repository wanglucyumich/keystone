// Server-only client for Google Cloud Translation (Basic, v2 REST API).
// Covered by the Google Cloud HIPAA BAA once the project owner accepts it.
// Never import this file from a client component: it reads the API key.

import 'server-only'

const ENDPOINT = 'https://translation.googleapis.com/language/translate/v2'
const MAX_SEGMENTS_PER_CALL = 128
const TIMEOUT_MS = 15_000

export class TranslationNotConfiguredError extends Error {
  constructor() {
    super('translation_not_configured')
  }
}

export class TranslationServiceError extends Error {
  constructor(public readonly status: number) {
    super('translation_service_error')
  }
}

export function translationConfigured(): boolean {
  return Boolean(process.env.GOOGLE_TRANSLATE_API_KEY)
}

type GoogleResponse = {
  data?: {
    translations?: Array<{ translatedText: string; detectedSourceLanguage?: string }>
  }
}

function decodeEntities(value: string): string {
  // format=text should return plain text, but decode the few entities Google can still emit.
  return value
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
}

/**
 * Translate a list of text segments. Returns translations in the same order and the
 * language Google detected for the first segment (when no source was given).
 */
export async function translateSegments(
  segments: string[],
  target: string,
  source?: string,
): Promise<{ translations: string[]; detected?: string }> {
  const key = process.env.GOOGLE_TRANSLATE_API_KEY
  if (!key) throw new TranslationNotConfiguredError()
  if (segments.length === 0) return { translations: [] }

  const translations: string[] = []
  let detected: string | undefined

  for (let start = 0; start < segments.length; start += MAX_SEGMENTS_PER_CALL) {
    const batch = segments.slice(start, start + MAX_SEGMENTS_PER_CALL)
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
    let response: Response
    try {
      response = await fetch(`${ENDPOINT}?key=${encodeURIComponent(key)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          q: batch,
          target,
          ...(source ? { source } : {}),
          format: 'text',
          model: 'nmt',
        }),
        cache: 'no-store',
        signal: controller.signal,
      })
    } catch {
      throw new TranslationServiceError(504)
    } finally {
      clearTimeout(timer)
    }

    if (!response.ok) throw new TranslationServiceError(response.status)
    const data = (await response.json()) as GoogleResponse
    const items = data.data?.translations ?? []
    if (items.length !== batch.length) throw new TranslationServiceError(502)
    detected ??= items[0]?.detectedSourceLanguage
    translations.push(...items.map((item) => decodeEntities(item.translatedText)))
  }

  return { translations, detected }
}
