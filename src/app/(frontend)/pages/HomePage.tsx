'use client'

import { useEffect, useState } from 'react'
import { useAccount } from '@/lib/account'
import { Icon } from '../components/Icon'
import { useI18n } from '../i18n/I18nProvider'
import type { Page } from './types'

function greetingFor(hour: number) {
  if (hour < 12) return 'Good morning'
  if (hour < 18) return 'Good afternoon'
  return 'Good evening'
}

export function HomePage({ go, priority }: { go: (page: Page) => void; priority: Page }) {
  const { t } = useI18n()
  const account = useAccount()
  const [greeting, setGreeting] = useState('Welcome back')

  useEffect(() => {
    setGreeting(greetingFor(new Date().getHours()))
  }, [])

  const greetings: Record<string, string> = {
    'Welcome back': t('Welcome back'),
    'Good morning': t('Good morning'),
    'Good afternoon': t('Good afternoon'),
    'Good evening': t('Good evening'),
  }

  const primary =
    priority === 'financial'
      ? { label: t('Find help paying for care'), page: 'financial' as Page }
      : priority === 'care'
        ? { label: t('Find affordable care'), page: 'care' as Page }
        : priority === 'prescriptions'
          ? { label: t('Save on prescriptions'), page: 'prescriptions' as Page }
          : { label: t('Simplify medical instructions'), page: 'translate' as Page }

  return (
    <>
      <section className="welcome-panel">
        <div>
          <span className="welcome-pill">
            <Icon name="heart" size={14} /> {greetings[greeting]}
          </span>
          <h1>{t('Healthcare that puts people first.')}</h1>
          <p>{t('Understand your care. Find your options. Feel empowered.')}</p>
          <button className="primary-action" onClick={() => go(primary.page)} type="button">
            {primary.label} <Icon name="arrow" size={18} />
          </button>
        </div>
        <div className="people-scene" aria-hidden="true">
          <span className="scene-orbit one" />
          <span className="scene-orbit two" />
          <div className="scene-person person-a">
            <i />
            <b />
          </div>
          <div className="scene-person person-b">
            <i />
            <b />
          </div>
          <span className="scene-heart">
            <Icon name="heart" size={25} />
          </span>
        </div>
      </section>

      <section className="section-block" aria-labelledby="help-heading">
        <div className="section-heading">
          <div>
            <p>{t('Your next steps')}</p>
            <h2 id="help-heading">{t('How can we help today?')}</h2>
          </div>
          <span>{t('You’re in control. Choose what feels most useful right now.')}</span>
        </div>
        <div className="quick-grid">
          <button className="quick-card blue" onClick={() => go('translate')} type="button">
            <span>
              <Icon name="translate" size={24} />
            </span>
            <strong>{t('Understand instructions')}</strong>
            <small>{t('Turn medical language into clear steps in your language')}</small>
            <Icon name="arrow" size={18} />
          </button>
          <button className="quick-card teal" onClick={() => go('care')} type="button">
            <span>
              <Icon name="care" size={24} />
            </span>
            <strong>{t('Find affordable care')}</strong>
            <small>{t('Explore nearby clinics and community health centers')}</small>
            <Icon name="arrow" size={18} />
          </button>
          <button className="quick-card navy" onClick={() => go('financial')} type="button">
            <span>
              <Icon name="insurance" size={24} />
            </span>
            <strong>{t('Get financial help')}</strong>
            <small>{t('Learn about coverage, bills, and assistance programs')}</small>
            <Icon name="arrow" size={18} />
          </button>
        </div>
      </section>

      <section className="home-lower">
        <div className="recent-card privacy-card">
          <div className="section-heading compact">
            <div>
              <p>{t('Your privacy')}</p>
              <h2>{t('Nothing you translate is saved')}</h2>
            </div>
            <button onClick={() => go('settings')} type="button">
              {t('Manage my data')} <Icon name="arrow" size={16} />
            </button>
          </div>
          <div className="recent-item">
            <span>
              <Icon name="lock" />
            </span>
            <div>
              <strong>{t('No account needed')}</strong>
              <small>
                {t('Your settings stay in this browser. Translations are not stored anywhere.')}
              </small>
            </div>
          </div>
          {account.enabled && !account.session && (
            <div className="recent-item">
              <span>
                <Icon name="lock" />
              </span>
              <div>
                <strong>{t('Save your translations')}</strong>
                <small>{t('A free account keeps your history and medical info, locked with your password.')}</small>
              </div>
              <div className="recent-item-actions">
                <button onClick={() => go('account')} type="button">
                  {t('Create an account')}
                </button>
              </div>
            </div>
          )}
          <div className="recent-item">
            <span>
              <Icon name="id-card" />
            </span>
            <div>
              <strong>{t('My medical info for emergencies')}</strong>
              <small>
                {t('Keep your medicines, allergies and an emergency contact on this phone, ready to show a paramedic.')}
              </small>
            </div>
            <div className="recent-item-actions">
              <button onClick={() => go('medical-info')} type="button">
                {t('Open')}
              </button>
            </div>
          </div>
          <div className="recent-item">
            <span>
              <Icon name="globe" />
            </span>
            <div>
              <strong>{t('You have the right to a free interpreter')}</strong>
              <small>
                {t(
                  'Hospitals and clinics that accept Medicare or Medicaid must offer free language help. Ask for an interpreter.',
                )}
              </small>
            </div>
            <div className="recent-item-actions">
              <button onClick={() => go('language-help')} type="button">
                {t('Learn more')}
              </button>
              <button
                onClick={() => {
                  go('language-help')
                  window.setTimeout(
                    () =>
                      document
                        .getElementById('language-feedback')
                        ?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
                    350,
                  )
                }}
                type="button"
              >
                {t('Share feedback')}
              </button>
            </div>
          </div>
        </div>
        <aside className="recommend-card">
          <span>
            <Icon name="sparkle" size={20} />
          </span>
          <p>{t('Recommended for you')}</p>
          <h3>{t('Prescription costs can vary by pharmacy.')}</h3>
          <button onClick={() => go('prescriptions')} type="button">
            {t('Explore savings')} <Icon name="arrow" size={16} />
          </button>
        </aside>
      </section>
    </>
  )
}
