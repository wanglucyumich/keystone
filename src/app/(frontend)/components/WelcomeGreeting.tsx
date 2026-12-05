'use client'

import { useEffect, useState } from 'react'
import { useI18n } from '../i18n/I18nProvider'

// "Welcome" in every language Keystone offers, shown one after another like
// Apple's "hello" screen. Screen readers hear the line once in the chosen language.
const greetings: { lang: string; text: string; dir?: 'rtl' }[] = [
  { lang: 'en', text: 'Welcome to Keystone' },
  { lang: 'es', text: 'Le damos la bienvenida a Keystone' },
  { lang: 'zh-CN', text: '欢迎使用 Keystone' },
  { lang: 'vi', text: 'Chào mừng bạn đến với Keystone' },
  { lang: 'ar', text: 'مرحبًا بك في Keystone', dir: 'rtl' },
  { lang: 'fr', text: 'Bienvenue sur Keystone' },
  { lang: 'ko', text: 'Keystone에 오신 것을 환영합니다' },
  { lang: 'fil', text: 'Maligayang pagdating sa Keystone' },
  { lang: 'ru', text: 'Добро пожаловать в Keystone' },
  { lang: 'ht', text: 'Byenveni nan Keystone' },
  { lang: 'pt', text: 'Boas-vindas ao Keystone' },
  { lang: 'hi', text: 'Keystone में आपका स्वागत है' },
  { lang: 'ur', text: 'Keystone میں خوش آمدید', dir: 'rtl' },
  { lang: 'bn', text: 'Keystone-এ স্বাগতম' },
  { lang: 'ja', text: 'Keystone へようこそ' },
]

const STEP_MS = 2200

export function WelcomeGreeting() {
  const { t } = useI18n()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  const running = !paused && !reducedMotion

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => setIndex((n) => (n + 1) % greetings.length), STEP_MS)
    return () => window.clearInterval(id)
  }, [running])

  const greeting = greetings[index]

  return (
    <div className="welcome-greeting">
      <h2 className="sr-only">{t('Welcome to Keystone')}</h2>
      <div className="welcome-greeting-stage" aria-hidden="true">
        {reducedMotion ? (
          <span className="welcome-word is-still">{t('Welcome to Keystone')}</span>
        ) : (
          <span
            className={`welcome-word${paused ? ' is-still' : ''}`}
            dir={greeting.dir}
            key={index}
            lang={greeting.lang}
          >
            {greeting.text}
          </span>
        )}
      </div>
      {!reducedMotion && (
        <button
          aria-label={paused ? t('Play animation') : t('Pause animation')}
          aria-pressed={paused}
          className="welcome-greeting-toggle"
          onClick={() => setPaused((p) => !p)}
          type="button"
        >
          <svg aria-hidden="true" height="9" viewBox="0 0 12 12" width="9">
            {paused ? (
              <path d="M3 1.5v9l7.5-4.5z" fill="currentColor" />
            ) : (
              <path d="M2.5 1.5h2.5v9H2.5zM7 1.5h2.5v9H7z" fill="currentColor" />
            )}
          </svg>
        </button>
      )}
    </div>
  )
}
