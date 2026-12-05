// Automatic translation of Keystone's own interface text.
//
// Only the fixed list of sentences written into the app (the catalog) is ever sent
// to Google. The client cannot send its own text here, so no patient information
// can pass through this route. Results are cached in memory and by the browser.

import { translateSegments, translationConfigured } from '@/lib/google-translate'
import { getLanguage, isWrittenLanguageCode, type WrittenLanguageCode } from '@/lib/languages'
import { clientKey, rateLimit } from '@/lib/rate-limit'
import { catalogVersion, uiCatalog } from '../../i18n/catalog.generated'
import { curatedDictionaries } from '../../i18n/locales'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

type Dictionary = Record<string, string>

const memoryCache = new Map<WrittenLanguageCode, Promise<Dictionary>>()

async function buildDictionary(language: WrittenLanguageCode): Promise<Dictionary> {
  const curated = curatedDictionaries[language as Exclude<WrittenLanguageCode, 'en'>] ?? {}
  const missing = uiCatalog.filter((english) => !(english in curated))
  if (missing.length === 0) return {}
  const { translations } = await translateSegments(missing, getLanguage(language).google!, 'en')
  return Object.fromEntries(missing.map((english, index) => [english, translations[index]]))
}

export async function GET(request: Request) {
  const url = new URL(request.url)
  const language = url.searchParams.get('lang')
  if (!isWrittenLanguageCode(language) || language === 'en') {
    return Response.json({ available: false, strings: {} }, { status: 400 })
  }

  if (!translationConfigured()) {
    return Response.json(
      { available: false, strings: {} },
      { headers: { 'Cache-Control': 'public, max-age=300' } },
    )
  }

  const limit = rateLimit(`ui:${clientKey(request)}`, 30, 10 * 60 * 1000)
  if (!limit.allowed) {
    return Response.json({ available: false, strings: {} }, { status: 429 })
  }

  let pending = memoryCache.get(language)
  if (!pending) {
    pending = buildDictionary(language)
    memoryCache.set(language, pending)
    pending.catch(() => memoryCache.delete(language))
  }

  try {
    const strings = await pending
    return Response.json(
      { available: true, version: catalogVersion, strings },
      {
        headers: {
          // Interface text is public, so shared caches may keep it for a week.
          'Cache-Control': 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400',
        },
      },
    )
  } catch {
    console.error('[keystone] interface translation unavailable')
    return Response.json({ available: false, strings: {} }, { status: 502 })
  }
}
