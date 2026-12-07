'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import { useI18n } from '../i18n/I18nProvider'
import { Icon } from './Icon'

// Keystone's app version is the same website, installed to the home screen or desktop
// as a Progressive Web App. There is one codebase, so the app and the website always match.

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

let deferredPrompt: BeforeInstallPromptEvent | null = null
let installedThisSession = false
const listeners = new Set<() => void>()
const notify = () => listeners.forEach((listener) => listener())

/** Registers the service worker and listens for the browser's install offer. Call once. */
export function useServiceWorker() {
  useEffect(() => {
    const onPrompt = (event: Event) => {
      // Keep the browser's offer so Settings can show its own Install button.
      event.preventDefault()
      deferredPrompt = event as BeforeInstallPromptEvent
      notify()
    }
    const onInstalled = () => {
      deferredPrompt = null
      installedThisSession = true
      notify()
    }
    window.addEventListener('beforeinstallprompt', onPrompt)
    window.addEventListener('appinstalled', onInstalled)

    // Service workers only run on the built site, not in development or inside
    // Figma's editor preview (an iframe).
    if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator && window.self === window.top) {
      navigator.serviceWorker
        .register(`${basePath}/sw.js`, { scope: `${basePath}/` })
        .then(() => navigator.serviceWorker.ready)
        .then((registration) => {
          // Save the files this visit already loaded, so the app opens without internet next time.
          const urls = performance
            .getEntriesByType('resource')
            .map((entry) => entry.name)
            .filter((url) => url.startsWith(window.location.origin))
          registration.active?.postMessage({ type: 'CACHE_URLS', urls: [window.location.href, ...urls] })
        })
        .catch(() => undefined)
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])
}

type InstallState = { canPrompt: boolean; installed: boolean }

let cachedState: InstallState = { canPrompt: false, installed: false }
function readState(): InstallState {
  const installed =
    installedThisSession ||
    window.matchMedia('(display-mode: standalone)').matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  const canPrompt = deferredPrompt !== null
  if (cachedState.installed !== installed || cachedState.canPrompt !== canPrompt) {
    cachedState = { canPrompt, installed }
  }
  return cachedState
}
const serverState: InstallState = { canPrompt: false, installed: false }

function useInstallState() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    readState,
    () => serverState,
  )
}

type Platform = 'ios' | 'android' | 'mac-safari' | 'desktop'

function detectPlatform(): Platform {
  const ua = navigator.userAgent
  const iOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  if (iOS) return 'ios'
  if (/Android/i.test(ua)) return 'android'
  if (/^((?!chrome|chromium|edg|android).)*safari/i.test(ua)) return 'mac-safari'
  return 'desktop'
}

export function InstallAppCard() {
  const { t } = useI18n()
  const { canPrompt, installed } = useInstallState()
  const [platform, setPlatform] = useState<Platform>('desktop')
  useEffect(() => setPlatform(detectPlatform()), [])

  const install = async () => {
    const prompt = deferredPrompt
    if (!prompt) return
    deferredPrompt = null
    notify()
    await prompt.prompt()
    await prompt.userChoice.catch(() => undefined)
  }

  const steps: string[] =
    platform === 'ios'
      ? [
          t('Open Keystone in Safari.'),
          t('Tap the Share button (the square with an arrow pointing up).'),
          t('Scroll down and tap “Add to Home Screen.”'),
          t('Tap “Add.” Keystone appears on your home screen.'),
        ]
      : platform === 'android'
        ? [
            t('Open Keystone in Chrome.'),
            t('Tap the menu button (three dots) in the top corner.'),
            t('Tap “Install app” or “Add to Home screen.”'),
            t('Tap “Install.” Keystone appears with your other apps.'),
          ]
        : platform === 'mac-safari'
          ? [
              t('In Safari, open the File menu.'),
              t('Choose “Add to Dock.”'),
              t('Click “Add.” Keystone opens from your Dock like any app.'),
            ]
          : [
              t('Open Keystone in Chrome or Microsoft Edge.'),
              t('Click the install icon at the right end of the address bar, or open the browser menu.'),
              t('Choose “Install Keystone.”'),
            ]

  return (
    <section className="settings-card install-card" id="install-app" aria-labelledby="install-settings">
      <div className="settings-title">
        <span>
          <Icon name="home" />
        </span>
        <div>
          <h2 id="install-settings">{t('Get the Keystone app')}</h2>
          <p>
            {t(
              'Install Keystone on your phone or computer. It opens from your home screen like any app, and guides and emergency numbers still open without internet once you have visited them.',
            )}
          </p>
        </div>
      </div>

      {installed ? (
        <p className="install-done" role="status">
          <Icon name="check" size={17} /> {t('You are using the Keystone app.')}
        </p>
      ) : (
        <>
          {canPrompt && (
            <button className="primary-action install-button" onClick={install} type="button">
              <Icon name="arrow" size={17} /> {t('Install Keystone')}
            </button>
          )}
          <div className="install-steps">
            <h3>{canPrompt ? t('Or add it yourself') : t('How to add it')}</h3>
            <ol className="application-steps-list">
              {steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
        </>
      )}
      <p className="install-note">
        {t('The app and the website are the same Keystone. Every update reaches both at the same time.')}
      </p>
    </section>
  )
}
