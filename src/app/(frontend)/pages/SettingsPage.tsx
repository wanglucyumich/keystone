'use client'

import { useEffect, useState } from 'react'
import { isWrittenLanguageCode, languages, writtenLanguages, type LanguageCode } from '@/lib/languages'
import { countStoredEntries, readStored, storedKeys, writeStored } from '@/lib/storage'
import { useAccount } from '@/lib/account'
import { InstallAppCard } from '../components/InstallApp'
import { Icon } from '../components/Icon'
import { PageHeader } from '../components/PageHeader'
import { useI18n } from '../i18n/I18nProvider'
import { msg } from '../i18n/msg'
import type { Page } from './types'

const storedDescriptions = Object.values(storedKeys).map((value) => msg(value))

function Toggle({
  label,
  description,
  checked,
  onChange,
}: {
  label: string
  description: string
  checked: boolean
  onChange: (value: boolean) => void
}) {
  return (
    <button
      aria-checked={checked}
      className="toggle-row"
      onClick={() => onChange(!checked)}
      role="switch"
      type="button"
    >
      <span>
        <strong>{label}</strong>
        <small>{description}</small>
      </span>
      <i className={checked ? 'on' : ''} aria-hidden="true">
        <b />
      </i>
    </button>
  )
}

export function SettingsPage({
  onLanguage,
  largeText,
  onLargeText,
  highContrast,
  onHighContrast,
  startTour,
  go,
  onDeleteAll,
}: {
  onLanguage: (language: LanguageCode) => void
  largeText: boolean
  onLargeText: (value: boolean) => void
  highContrast: boolean
  onHighContrast: (value: boolean) => void
  startTour: () => void
  go: (page: Page) => void
  onDeleteAll: () => void
}) {
  const { t, language } = useI18n()
  const [target, setTarget] = useState('es')
  const [confirming, setConfirming] = useState(false)
  const [entries, setEntries] = useState(0)
  const account = useAccount()

  useEffect(() => {
    const saved = readStored('target-language')
    if (isWrittenLanguageCode(saved)) setTarget(saved)
    setEntries(countStoredEntries())
  }, [largeText, highContrast, language])

  return (
    <>
      <PageHeader
        eyebrow={t('Settings')}
        title={t('Make Keystone work for you')}
        description={t(
          'Manage your language, accessibility, and the information saved on this device.',
        )}
      />
      <div className="settings-layout">
        {account.enabled && (
          <section className="settings-card account-summary" aria-labelledby="account-settings">
            <div className="settings-title">
              <span>
                <Icon name="lock" />
              </span>
              <div>
                <h2 id="account-settings">{t('Your Keystone account')}</h2>
                <p>
                  {account.session ? (
                    <>
                      {t('Signed in as')} <bdi>{account.session.email}</bdi>
                    </>
                  ) : (
                    t('Optional. Save your translations and medical info, locked with your password.')
                  )}
                </p>
              </div>
            </div>
            <div className="account-actions">
              {account.session ? (
                <button className="secondary-action" onClick={() => go('account')} type="button">
                  {t('Manage my account')}
                </button>
              ) : (
                <>
                  <button className="primary-action" onClick={() => go('account')} type="button">
                    {t('Create an account')}
                  </button>
                  <button className="secondary-action" onClick={() => go('sign-in')} type="button">
                    {t('Sign in')}
                  </button>
                </>
              )}
            </div>
          </section>
        )}
        <section className="settings-card" aria-labelledby="language-settings">
          <div className="settings-title">
            <span>
              <Icon name="globe" />
            </span>
            <div>
              <h2 id="language-settings">{t('Language preferences')}</h2>
              <p>{t('Choose the language you’re most comfortable with')}</p>
            </div>
          </div>
          <label className="setting-field">
            {t('App language')}
            <select
              value={language}
              onChange={(event) => onLanguage(event.target.value as LanguageCode)}
            >
              {languages.map((item) => (
                <option value={item.code} key={item.code}>
                  {item.native}
                </option>
              ))}
            </select>
          </label>
          <label className="setting-field">
            {t('Medical translation language')}
            <select
              value={target}
              onChange={(event) => {
                setTarget(event.target.value)
                writeStored('target-language', event.target.value)
              }}
            >
              {writtenLanguages.map((item) => (
                <option value={item.code} key={item.code}>
                  {item.native}
                </option>
              ))}
            </select>
          </label>
        </section>

        <InstallAppCard />

        <section className="settings-card" aria-labelledby="accessibility-settings">
          <div className="settings-title">
            <span>
              <Icon name="settings" />
            </span>
            <div>
              <h2 id="accessibility-settings">{t('Accessibility')}</h2>
              <p>{t('Adjust how Keystone looks and feels')}</p>
            </div>
          </div>
          <Toggle
            label={t('Larger text')}
            description={t('Increase text size across the app')}
            checked={largeText}
            onChange={onLargeText}
          />
          <Toggle
            label={t('Higher contrast')}
            description={t('Make text and controls more distinct')}
            checked={highContrast}
            onChange={onHighContrast}
          />
          <button className="text-link" onClick={() => go('accessibility')} type="button">
            {t('Read the Accessibility Statement')}
          </button>
        </section>

        <section className="settings-card data-card" aria-labelledby="data-settings">
          <div className="settings-title">
            <span>
              <Icon name="lock" />
            </span>
            <div>
              <h2 id="data-settings">{t('Your data on this device')}</h2>
              <p>{t('Keystone has no accounts. This is everything it can remember about you.')}</p>
            </div>
          </div>
          <ul className="stored-list">
            {storedDescriptions.map((description) => (
              <li key={description}>
                <Icon name="check" size={13} />
                {t(description)}
              </li>
            ))}
          </ul>
          <p className="stored-count">
            {t('Items saved in this browser right now:')} <strong>{entries}</strong>
          </p>
          {confirming ? (
            <div className="delete-confirm" role="alert">
              <p>
                {t(
                  'Delete everything Keystone saved in this browser? You will see the welcome steps again. This cannot be undone.',
                )}
              </p>
              <div>
                <button className="secondary-action" onClick={() => setConfirming(false)} type="button">
                  {t('Cancel')}
                </button>
                <button className="danger-action" onClick={onDeleteAll} type="button">
                  <Icon name="trash" size={17} /> {t('Delete my data')}
                </button>
              </div>
            </div>
          ) : (
            <button className="danger-action" onClick={() => setConfirming(true)} type="button">
              <Icon name="trash" size={17} /> {t('Delete my data')}
            </button>
          )}
        </section>

        <section className="settings-card tour-setting" aria-labelledby="tour-settings">
          <div className="settings-title">
            <span>
              <Icon name="sparkle" />
            </span>
            <div>
              <h2 id="tour-settings">{t('Take a Tour')}</h2>
              <p>{t('Replay the short guided walkthrough anytime')}</p>
            </div>
          </div>
          <button className="secondary-action" onClick={startTour} type="button">
            <Icon name="play" size={17} /> {t('Start walkthrough')}
          </button>
        </section>

        <section className="settings-card legal-card" aria-labelledby="legal-settings">
          <div className="settings-title">
            <span>
              <Icon name="scale" />
            </span>
            <div>
              <h2 id="legal-settings">{t('Privacy and legal')}</h2>
              <p>{t('How Keystone handles your information, and your rights')}</p>
            </div>
          </div>
          <div className="legal-link-list">
            <button onClick={() => go('privacy')} type="button">
              {t('Privacy Policy')} <Icon name="arrow" size={16} />
            </button>
            <button onClick={() => go('health-data')} type="button">
              {t('Consumer Health Data Privacy Policy')} <Icon name="arrow" size={16} />
            </button>
            <button onClick={() => go('terms')} type="button">
              {t('Terms of Use')} <Icon name="arrow" size={16} />
            </button>
            <button onClick={() => go('language-help')} type="button">
              {t('Nondiscrimination and language help')} <Icon name="arrow" size={16} />
            </button>
          </div>
        </section>
      </div>
    </>
  )
}
