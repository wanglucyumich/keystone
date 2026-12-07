'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { getLanguage, type LanguageCode } from '@/lib/languages'
import { catalogVersion } from './catalog.generated'

type Dictionary = Record<string, string>
type TranslatedCode = Exclude<LanguageCode, 'en' | 'asl'>

// Full translations of every other interface string (guides, legal pages, settings…).
// Written ahead of time so every page works in every language without a server.
// Run `pnpm i18n:check` to list anything still missing after text changes.
// Each file has a __version that matches the catalog only when it is complete.
const fullLoaders: Record<TranslatedCode, () => Promise<{ default: Dictionary }>> = {
  es: () => import('./full/es.json'),
  zh: () => import('./full/zh.json'),
  vi: () => import('./full/vi.json'),
  ar: () => import('./full/ar.json'),
  fr: () => import('./full/fr.json'),
  ko: () => import('./full/ko.json'),
  tl: () => import('./full/tl.json'),
  ru: () => import('./full/ru.json'),
  ht: () => import('./full/ht.json'),
  pt: () => import('./full/pt.json'),
  hi: () => import('./full/hi.json'),
  ur: () => import('./full/ur.json'),
  bn: () => import('./full/bn.json'),
  ja: () => import('./full/ja.json'),
}

// Hand-written translations (safety, consent, navigation and onboarding text).
// Each language loads only when chosen.
const curatedLoaders: Record<TranslatedCode, () => Promise<{ default: Dictionary }>> = {
  es: () => import('./locales/es'),
  zh: () => import('./locales/zh'),
  vi: () => import('./locales/vi'),
  ar: () => import('./locales/ar'),
  fr: () => import('./locales/fr'),
  ko: () => import('./locales/ko'),
  tl: () => import('./locales/tl'),
  ru: () => import('./locales/ru'),
  ht: () => import('./locales/ht'),
  pt: () => import('./locales/pt'),
  hi: () => import('./locales/hi'),
  ur: () => import('./locales/ur'),
  bn: () => import('./locales/bn'),
  ja: () => import('./locales/ja'),
}

export type MachineStatus = 'idle' | 'loading' | 'ready' | 'unavailable'

type I18nValue = {
  language: LanguageCode
  /** Translate one interface string. Unknown strings fall back to English. */
  t: (english: string) => string
  dir: 'ltr' | 'rtl'
  /** Status of the automatic (Google) translation of the rest of the interface. */
  machineStatus: MachineStatus
}

const I18nContext = createContext<I18nValue>({
  language: 'en',
  t: (english) => english,
  dir: 'ltr',
  machineStatus: 'idle',
})

const cacheKey = (language: LanguageCode) => `keystone-ui-cache-${language}-${catalogVersion}`

function readCache(language: LanguageCode): Dictionary | null {
  try {
    const value = window.localStorage.getItem(cacheKey(language))
    return value ? (JSON.parse(value) as Dictionary) : null
  } catch {
    return null
  }
}

function writeCache(language: LanguageCode, strings: Dictionary) {
  try {
    // Drop caches from older catalog versions or other languages to keep storage small.
    for (let index = window.localStorage.length - 1; index >= 0; index -= 1) {
      const key = window.localStorage.key(index)
      if (key?.startsWith('keystone-ui-cache-')) window.localStorage.removeItem(key)
    }
    window.localStorage.setItem(cacheKey(language), JSON.stringify(strings))
  } catch {
    // Storage full or blocked: the strings still work for this visit.
  }
}

export function I18nProvider({
  language,
  children,
}: {
  language: LanguageCode
  children: ReactNode
}) {
  const [curated, setCurated] = useState<Dictionary>({})
  const [full, setFull] = useState<Dictionary>({})
  const [machine, setMachine] = useState<Dictionary>({})
  const [machineStatus, setMachineStatus] = useState<MachineStatus>('idle')

  useEffect(() => {
    let cancelled = false
    setCurated({})
    setFull({})
    setMachine({})
    if (language === 'en' || language === 'asl') {
      setMachineStatus('idle')
      return
    }
    setMachineStatus('loading')

    Promise.all([curatedLoaders[language](), fullLoaders[language]()])
      .then(([curatedModule, fullModule]) => {
        if (cancelled) return
        const curatedStrings = curatedModule.default
        const fullStrings = fullModule.default
        setCurated(curatedStrings)
        setFull(fullStrings)
        // scripts/check-translations.mjs stamps __version once every string is translated.
        if (fullStrings.__version === catalogVersion) {
          setMachineStatus('idle')
          return
        }
        // Something new has not been translated yet: fill the gap automatically when possible.
        const cached = readCache(language)
        if (cached) {
          setMachine(cached)
          setMachineStatus('ready')
          return
        }
        if (process.env.NEXT_PUBLIC_STATIC_SITE === 'true') {
          setMachineStatus('unavailable')
          return
        }
        return fetch(`/keystone-api/ui-strings?lang=${language}&v=${catalogVersion}`)
          .then((response) => (response.ok ? response.json() : Promise.reject(response.status)))
          .then((data: { strings?: Dictionary; available?: boolean }) => {
            if (cancelled) return
            if (data.available && data.strings) {
              setMachine(data.strings)
              writeCache(language, data.strings)
              setMachineStatus('ready')
            } else {
              setMachineStatus('unavailable')
            }
          })
      })
      .catch(() => {
        if (!cancelled) setMachineStatus('unavailable')
      })

    return () => {
      cancelled = true
    }
  }, [language])

  const t = useCallback(
    (english: string) => curated[english] || full[english] || machine[english] || english,
    [curated, full, machine],
  )

  const value = useMemo<I18nValue>(
    () => ({
      language,
      t,
      dir: getLanguage(language).rtl ? 'rtl' : 'ltr',
      machineStatus,
    }),
    [language, t, machineStatus],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  return useContext(I18nContext)
}

/** A language's name in the interface language, e.g. "vietnamita" when the interface is Spanish. */
export function useLanguageName() {
  const { language } = useI18n()
  return useMemo(() => {
    const ui = getLanguage(language).bcp47
    let names: Intl.DisplayNames | null = null
    try {
      names = new Intl.DisplayNames([ui], { type: 'language' })
    } catch {
      names = null
    }
    return (code: LanguageCode) => {
      const info = getLanguage(code)
      const tag = code === 'zh' ? 'zh-Hans' : code === 'tl' ? 'fil' : code
      const name = names?.of(tag)
      return name && name !== tag ? name : info.english
    }
  }, [language])
}

/** Formats a date in the interface language. */
export function useFormatDate() {
  const { language } = useI18n()
  return useCallback(
    (value: string) => {
      const date = new Date(value)
      if (Number.isNaN(date.getTime())) return value
      return new Intl.DateTimeFormat(getLanguage(language).bcp47, { dateStyle: 'long' }).format(date)
    },
    [language],
  )
}
