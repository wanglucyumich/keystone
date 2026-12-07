'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { getLanguage, type LanguageCode } from '@/lib/languages'
import { catalogVersion } from './catalog.generated'

type Dictionary = Record<string, string>
type TranslatedCode = Exclude<LanguageCode, 'en' | 'asl'>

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
  const [machine, setMachine] = useState<Dictionary>({})
  const [machineStatus, setMachineStatus] = useState<MachineStatus>('idle')

  useEffect(() => {
    let cancelled = false
    setCurated({})
    setMachine({})
    if (language === 'en' || language === 'asl') {
      setMachineStatus('idle')
      return
    }

    curatedLoaders[language]()
      .then((module) => {
        if (!cancelled) setCurated(module.default)
      })
      .catch(() => undefined)

    const cached = readCache(language)
    if (cached) {
      setMachine(cached)
      setMachineStatus('ready')
      return
    }

    if (process.env.NEXT_PUBLIC_STATIC_SITE === 'true') {
      // No server on the static copy, so there are no machine translations of the interface.
      setMachineStatus('unavailable')
      return
    }
    setMachineStatus('loading')
    fetch(`/keystone-api/ui-strings?lang=${language}&v=${catalogVersion}`)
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
      .catch(() => {
        if (!cancelled) setMachineStatus('unavailable')
      })

    return () => {
      cancelled = true
    }
  }, [language])

  const t = useCallback(
    (english: string) => curated[english] ?? machine[english] ?? english,
    [curated, machine],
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
