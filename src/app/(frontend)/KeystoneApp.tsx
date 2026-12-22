'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { getLanguage, isLanguageCode, languages, type LanguageCode } from '@/lib/languages'
import { deleteAllKeystoneData, readStored, writeStored } from '@/lib/storage'
import { EmergencyModal, type EmergencyView } from './components/EmergencyModal'
import { Brand, Icon, type IconName } from './components/Icon'
import { Tour, tourStops } from './components/Tour'
import { I18nProvider, useI18n } from './i18n/I18nProvider'
import { msg } from './i18n/msg'
import { AboutPage } from './pages/AboutPage'
import { HomePage } from './pages/HomePage'
import { MedicalInfoPage } from './pages/MedicalInfoPage'
import { AccountPage } from './pages/AccountPage'
import {
  AccessibilityPage,
  HealthDataPolicyPage,
  LanguageHelpPage,
  PrivacyPolicyPage,
  TermsPage,
} from './pages/LegalPages'
import { Onboarding, type OnboardingAnswers } from './pages/Onboarding'
import { CoveragePage, GuidePage } from './pages/GuidePages'
import { getGuide, guideCategories } from './pages/guides'
import { FinancialPage, FindCarePage, PrescriptionsPage } from './pages/ResourcePages'
import { SettingsPage } from './pages/SettingsPage'
import { TranslationPage } from './pages/TranslationPage'
import { guideIdFromPage, isPage, legalPages, type Page } from './pages/types'
import { useServiceWorker } from './components/InstallApp'

const navItems: { page: Page; label: string; short?: string; icon: IconName }[] = [
  { page: 'home', label: msg('Home'), icon: 'home' },
  { page: 'translate', label: msg('Translate'), icon: 'translate' },
  { page: 'care', label: msg('Find Care'), icon: 'care' },
  { page: 'coverage', label: msg('Health Insurance'), short: msg('Insurance'), icon: 'insurance' },
  { page: 'financial', label: msg('Paying for Care'), short: msg('Costs'), icon: 'bill' },
  { page: 'settings', label: msg('Settings'), icon: 'settings' },
]

/** Which navigation item to highlight. Guide pages light up their section. */
function navPageFor(page: Page): Page {
  const guideId = guideIdFromPage(page)
  if (guideId) {
    const guide = getGuide(guideId)
    return guide ? guideCategories[guide.category].page : page
  }
  return page === 'prescriptions' ? 'financial' : page
}

function pageFromHash(): Page | null {
  const value = window.location.hash.replace(/^#\/?/, '')
  return isPage(value) ? value : null
}

type Preferences = {
  largeText: boolean
  highContrast: boolean
}

export default function App() {
  useServiceWorker()
  const [hydrated, setHydrated] = useState(false)
  const [language, setLanguage] = useState<LanguageCode>('en')
  const [onboarded, setOnboarded] = useState(false)
  const [priority, setPriority] = useState<Page>('translate')
  const [page, setPage] = useState<Page>('home')
  const [preferences, setPreferences] = useState<Preferences>({ largeText: false, highContrast: false })
  // The emergency popup works everywhere, including during the welcome steps.
  // #/cpr opens it straight to the CPR guide (also an app shortcut).
  const [emergency, setEmergency] = useState<EmergencyView | null>(null)

  useEffect(() => {
    const savedLanguage = readStored('language')
    if (isLanguageCode(savedLanguage)) setLanguage(savedLanguage)
    else {
      // First visit: suggest the browser's language when Keystone supports it.
      const browser = navigator.language?.toLowerCase() ?? 'en'
      const match = languages.find(
        (item) => browser.startsWith(item.bcp47.split('-')[0].toLowerCase()),
      )
      if (match) setLanguage(match.code)
    }
    setOnboarded(readStored('onboarding-complete') === 'true')
    const savedPriority = readStored('priority')
    if (savedPriority && isPage(savedPriority)) setPriority(savedPriority)
    setPreferences({
      largeText: readStored('large-text') === 'true',
      highContrast: readStored('high-contrast') === 'true',
    })
    setPage(pageFromHash() ?? 'home')
    if (window.location.hash === '#/cpr') setEmergency('cpr')
    setHydrated(true)

    const onHashChange = () => {
      if (window.location.hash === '#/cpr') setEmergency('cpr')
      setPage(pageFromHash() ?? 'home')
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    const root = document.documentElement
    const info = getLanguage(language)
    root.lang = info.bcp47
    root.dir = info.rtl ? 'rtl' : 'ltr'
    root.classList.toggle('text-large', preferences.largeText)
    root.classList.toggle('contrast-high', preferences.highContrast)
  }, [language, preferences])

  const go = useCallback((next: Page) => {
    setPage(next)
    const hash = next === 'home' ? '' : `#/${next}`
    if (window.location.hash !== hash) {
      window.history.pushState(null, '', hash || window.location.pathname + window.location.search)
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
    requestAnimationFrame(() => document.getElementById('main-content')?.focus({ preventScroll: true }))
  }, [])

  const changeLanguage = (next: LanguageCode) => {
    setLanguage(next)
    writeStored('language', next)
  }

  const setPreference = (key: keyof Preferences, value: boolean) => {
    setPreferences((current) => ({ ...current, [key]: value }))
    writeStored(key === 'largeText' ? 'large-text' : 'high-contrast', String(value))
  }

  const deleteAll = () => {
    deleteAllKeystoneData()
    setLanguage('en')
    setOnboarded(false)
    setPriority('translate')
    setPreferences({ largeText: false, highContrast: false })
    go('home')
  }

  if (!hydrated) {
    return (
      <div className="app-loading" aria-busy="true">
        <Brand />
      </div>
    )
  }

  return (
    <I18nProvider language={language}>
      {!onboarded && !legalPages.includes(page) ? (
        <Onboarding
          largeText={preferences.largeText}
          onLargeText={(value) => setPreference('largeText', value)}
          onLanguage={changeLanguage}
          openLegal={go}
          onComplete={(nextPriority: Page, answers: OnboardingAnswers) => {
            setPriority(nextPriority)
            setOnboarded(true)
            writeStored('priority', nextPriority)
            writeStored('onboarding-answers', JSON.stringify(answers))
            writeStored('onboarding-complete', 'true')
            writeStored('terms-accepted', new Date().toISOString())
            go('home')
          }}
        />
      ) : (
        <Shell
          page={page}
          go={go}
          onboarded={onboarded}
          priority={priority}
          onLanguage={changeLanguage}
          preferences={preferences}
          setPreference={setPreference}
          onDeleteAll={deleteAll}
          openEmergency={(view: EmergencyView = 'numbers') => setEmergency(view)}
        />
      )}
      {emergency && (
        <EmergencyModal
          initialView={emergency}
          onClose={() => {
            setEmergency(null)
            if (window.location.hash === '#/cpr') window.history.replaceState(null, '', window.location.pathname)
          }}
        />
      )}
    </I18nProvider>
  )
}

function Shell({
  page,
  go,
  onboarded,
  priority,
  onLanguage,
  preferences,
  setPreference,
  onDeleteAll,
  openEmergency,
}: {
  page: Page
  go: (page: Page) => void
  onboarded: boolean
  priority: Page
  onLanguage: (language: LanguageCode) => void
  preferences: Preferences
  setPreference: (key: keyof Preferences, value: boolean) => void
  onDeleteAll: () => void
  openEmergency: (view?: EmergencyView) => void
}) {
  const { t, language, dir, machineStatus } = useI18n()
  // Long labels in some languages (Tagalog, Russian…) do not fit the top bar on smaller
  // desktop screens. When they would overflow, show icons only (names stay as tooltips
  // and for screen readers) instead of letting items slide under the emergency button.
  const navRef = useRef<HTMLElement>(null)
  const [navCompact, setNavCompact] = useState(false)
  useLayoutEffect(() => {
    const nav = navRef.current
    if (!nav) return
    const bar = nav.parentElement ?? nav
    const fits = () => nav.scrollWidth <= nav.clientWidth + 1
    const measure = () => {
      // Try full labels, then tighter spacing, then icons only.
      bar.classList.remove('nav-tight')
      nav.classList.remove('nav-compact')
      let compact = false
      if (!fits()) {
        bar.classList.add('nav-tight')
        if (!fits()) {
          nav.classList.add('nav-compact')
          compact = true
        }
      }
      setNavCompact(compact)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(bar)
    return () => observer.disconnect()
    // t changes once a language's words have loaded, so labels are measured in that language.
  }, [t])
  const activeNav = navPageFor(page)
  const [tourStep, setTourStep] = useState<number | null>(null)

  useEffect(() => {
    if (onboarded && readStored('tour-complete') !== 'true' && page === 'home') setTourStep(0)
    // Only on first arrival after the welcome steps.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onboarded])

  const closeTour = () => {
    writeStored('tour-complete', 'true')
    setTourStep(null)
    go('home')
  }
  const moveTour = (step: number) => {
    setTourStep(step)
    go(tourStops[step].page)
  }

  const textSizeButton = (
    <button
      aria-label={t('Larger text')}
      aria-pressed={preferences.largeText}
      className={`text-size-button ${preferences.largeText ? 'on' : ''}`}
      onClick={() => setPreference('largeText', !preferences.largeText)}
      title={t('Larger text')}
      type="button"
    >
      <Icon name="text-size" size={20} />
    </button>
  )

  const languageSelect = (compact: boolean, className?: string) => (
    <select
      aria-label={t('Interface language')}
      className={className}
      value={language}
      onChange={(event) => onLanguage(event.target.value as LanguageCode)}
    >
      {languages.map((item) => (
        <option value={item.code} key={item.code}>
          {compact ? item.short : item.native}
        </option>
      ))}
    </select>
  )

  // Before the welcome steps are finished, legal pages open in a simple reading view.
  if (!onboarded) {
    return (
      <div className="app standalone" dir={dir}>
        <a className="skip-link" href="#main-content">
          {t('Skip to main content')}
        </a>
        <header className="standalone-header">
          <Brand label={t('About Keystone')} onClick={() => go('about')} tagline={t('Healthcare that puts people first.')} />
          <button className="secondary-action" onClick={() => go('home')} type="button">
            <Icon name="arrow" size={16} /> {t('Back')}
          </button>
        </header>
        <main className="app-main" id="main-content" tabIndex={-1}>
          <PageContent page={page} go={go} />
        </main>
      </div>
    )
  }

  return (
    <div className={`app ${tourStep !== null ? 'tour-active' : ''}`} dir={dir}>
      <a className="skip-link" href="#main-content">
        {t('Skip to main content')}
      </a>
      <aside className="sidebar">
        <div className="sidebar-head">
          <Brand label={t('About Keystone')} onClick={() => go('about')} tagline={t('Healthcare that puts people first.')} />
        </div>
        <nav aria-label={t('Primary navigation')} className={navCompact ? 'nav-compact' : undefined} ref={navRef}>
          {navItems.map((item) => (
            <button
              aria-current={activeNav === item.page ? 'page' : undefined}
              className={activeNav === item.page ? 'active' : ''}
              title={navCompact ? t(item.label) : undefined}
              data-tour={item.page}
              onClick={() => go(item.page)}
              type="button"
              key={item.page}
            >
              <Icon name={item.icon} size={18} />
              <span>{t(item.label)}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button
            aria-label={t('Emergency help')}
            className="emergency-button"
            onClick={() => openEmergency()}
            type="button"
          >
            <Icon name="phone" size={16} />
            <span>{t('Emergency help')}</span>
          </button>
          {textSizeButton}
          <label className="sidebar-language">
            <Icon name="globe" size={17} />
            {/* The short version (ES, FR…) shows when the top bar is short of room. */}
            {languageSelect(false, 'language-full')}
            {languageSelect(true, 'language-short')}
          </label>
        </div>
      </aside>

      <header className="mobile-header">
        <Brand label={t('About Keystone')} onClick={() => go('about')} />
        <div className="mobile-header-actions">
          <button
            aria-label={t('Emergency help')}
            className="mobile-emergency-button"
            onClick={() => openEmergency()}
            type="button"
          >
            <Icon name="phone" size={17} />
            <span>911</span>
          </button>
          {textSizeButton}
          <label>
            <Icon name="globe" size={17} />
            {languageSelect(true)}
          </label>
        </div>
      </header>
      <nav className="mobile-tabs" aria-label={t('Mobile navigation')}>
        {navItems.map((item) => (
          <button
            aria-current={activeNav === item.page ? 'page' : undefined}
            className={activeNav === item.page ? 'active' : ''}
            data-tour={item.page}
            onClick={() => go(item.page)}
            type="button"
            key={item.page}
          >
            <Icon name={item.icon} size={19} />
            <span>{t(item.short ?? item.label)}</span>
          </button>
        ))}
      </nav>

      <main className="app-main" id="main-content" tabIndex={-1}>
        {machineStatus === 'unavailable' && (
          <div className="machine-banner" role="status">
            <Icon name="globe" size={16} />
            <span>{t('Some parts of Keystone are not translated into your language yet, so they appear in English.')}</span>
          </div>
        )}
        <PageContent
          page={page}
          go={go}
          priority={priority}
          onLanguage={onLanguage}
          preferences={preferences}
          setPreference={setPreference}
          startTour={() => moveTour(0)}
          onDeleteAll={onDeleteAll}
        />
        <footer className="app-footer">
          <div>
            <Brand compact />
            <span>{t('Healthcare that puts people first.')}</span>
          </div>
          <nav aria-label={t('Legal and help')}>
            <button onClick={() => go('privacy')} type="button">
              {t('Privacy Policy')}
            </button>
            <button onClick={() => go('health-data')} type="button">
              {t('Consumer Health Data Privacy Policy')}
            </button>
            <button onClick={() => go('terms')} type="button">
              {t('Terms of Use')}
            </button>
            <button onClick={() => go('accessibility')} type="button">
              {t('Accessibility')}
            </button>
            <button onClick={() => go('language-help')} type="button">
              {t('Language help')}
            </button>
            <button onClick={() => openEmergency('cpr')} type="button">
              {t('CPR guide')}
            </button>
            <button
              onClick={() => {
                go('settings')
                window.setTimeout(
                  () => document.getElementById('install-app')?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
                  350,
                )
              }}
              type="button"
            >
              {t('Get the app')}
            </button>
          </nav>
          <p>
            {t('Keystone is not a medical provider and does not give medical advice. In an emergency, call 911.')}
          </p>
        </footer>
      </main>

      {tourStep !== null && (
        <Tour
          step={tourStep}
          close={closeTour}
          back={() => moveTour(Math.max(0, tourStep - 1))}
          next={() => moveTour(Math.min(tourStops.length - 1, tourStep + 1))}
        />
      )}
    </div>
  )
}

function PageContent({
  page,
  go,
  priority = 'translate',
  onLanguage,
  preferences,
  setPreference,
  startTour,
  onDeleteAll,
}: {
  page: Page
  go: (page: Page) => void
  priority?: Page
  onLanguage?: (language: LanguageCode) => void
  preferences?: Preferences
  setPreference?: (key: keyof Preferences, value: boolean) => void
  startTour?: () => void
  onDeleteAll?: () => void
}) {
  switch (page) {
    case 'translate':
      return <TranslationPage go={go} />
    case 'care':
      return <FindCarePage go={go} />
    case 'coverage':
      return <CoveragePage go={go} />
    case 'financial':
      return <FinancialPage go={go} />
    case 'prescriptions':
      return <PrescriptionsPage go={go} />
    case 'settings':
      return (
        <SettingsPage
          onLanguage={onLanguage ?? (() => undefined)}
          largeText={preferences?.largeText ?? false}
          onLargeText={(value) => setPreference?.('largeText', value)}
          highContrast={preferences?.highContrast ?? false}
          onHighContrast={(value) => setPreference?.('highContrast', value)}
          startTour={startTour ?? (() => undefined)}
          go={go}
          onDeleteAll={onDeleteAll ?? (() => undefined)}
        />
      )
    case 'privacy':
      return <PrivacyPolicyPage go={go} />
    case 'health-data':
      return <HealthDataPolicyPage />
    case 'terms':
      return <TermsPage />
    case 'accessibility':
      return <AccessibilityPage go={go} />
    case 'language-help':
      return <LanguageHelpPage />
    case 'about':
      return <AboutPage go={go} />
    case 'medical-info':
      return <MedicalInfoPage />
    case 'account':
      return <AccountPage go={go} />
    case 'sign-in':
      return <AccountPage go={go} start="sign-in" />
    default: {
      const guideId = guideIdFromPage(page)
      if (guideId) return <GuidePage id={guideId} go={go} />
      return <HomePage go={go} priority={priority} />
    }
  }
}

