'use client'

import { useRef, useState } from 'react'
import { downloadCalendar, yearlyCalendar } from '@/lib/calendar'
import { Icon } from '../components/Icon'
import { ExternalLink, PageHeader } from '../components/PageHeader'
import { PhoneText } from '../components/PhoneText'
import { ReadAloud } from '../components/ReadAloud'
import { useI18n } from '../i18n/I18nProvider'
import { msg } from '../i18n/msg'
import type { GuideId } from './guide-ids'
import { getGuide, guideCategories, guidesCheckedOn, guidesIn, type Guide, type GuideCategory } from './guides'
import { guidePage, type Page } from './types'

type Go = (page: Page) => void

/** A short list of "I need…" shortcuts that jump straight to the right guide. */
type Shortcut = { label: string; guide: GuideId }

const coverageShortcuts: Shortcut[] = [
  { label: msg('I have a low income'), guide: 'medicaid' },
  { label: msg('It’s for my child'), guide: 'chip' },
  { label: msg('I need to buy my own plan'), guide: 'marketplace' },
  { label: msg('I lost my insurance'), guide: 'lost-coverage' },
  { label: msg('I’m turning 65'), guide: 'medicare' },
  { label: msg('I’m a veteran'), guide: 'va-health-care' },
]

const costShortcuts: Shortcut[] = [
  { label: msg('I got a hospital bill I can’t afford'), guide: 'hospital-financial-assistance' },
  { label: msg('I don’t have insurance'), guide: 'health-centers' },
  { label: msg('My bill looks wrong'), guide: 'bill-review' },
  { label: msg('A bill went to collections'), guide: 'medical-debt' },
  { label: msg('I need mental health care'), guide: 'mental-health-care' },
  { label: msg('I need a dentist'), guide: 'dental-care' },
]

function Shortcuts({ items, go }: { items: Shortcut[]; go: Go }) {
  const { t } = useI18n()
  return (
    <section className="guide-shortcuts" aria-labelledby="shortcut-heading">
      <h2 id="shortcut-heading">{t('Where should I start?')}</h2>
      <div>
        {items.map((item) => (
          <button key={item.guide} onClick={() => go(guidePage(item.guide))} type="button">
            {t(item.label)} <Icon name="arrow" size={15} />
          </button>
        ))}
      </div>
    </section>
  )
}

export function GuideList({
  category,
  go,
  heading,
  eyebrow,
}: {
  category: GuideCategory
  go: Go
  heading: string
  eyebrow: string
}) {
  const { t } = useI18n()
  return (
    <section className="section-block" aria-labelledby={`guides-${category}`}>
      <div className="section-heading">
        <div>
          <p>{eyebrow}</p>
          <h2 id={`guides-${category}`}>{heading}</h2>
        </div>
      </div>
      <div className="guide-grid">
        {guidesIn(category).map((guide) => (
          <GuideCard guide={guide} go={go} key={guide.id} />
        ))}
      </div>
    </section>
  )
}

function GuideCard({ guide, go }: { guide: Guide; go: Go }) {
  const { t } = useI18n()
  return (
    <button className="guide-card" onClick={() => go(guidePage(guide.id))} type="button">
      <span className="guide-card-icon">
        <Icon name={guide.icon} size={22} />
      </span>
      <strong>{t(guide.title)}</strong>
      <small>{t(guide.summary)}</small>
      <span className="guide-card-cta">
        {t('See the steps')} <Icon name="arrow" size={15} />
      </span>
    </button>
  )
}

export function CoveragePage({ go }: { go: Go }) {
  const { t } = useI18n()
  return (
    <>
      <PageHeader
        eyebrow={t('Health Insurance')}
        title={t('Find health coverage that fits your life')}
        description={t(
          'Step-by-step guides for applying to Medicaid, CHIP, Medicare, Marketplace plans and more. Choose your situation to get started.',
        )}
      />
      <Shortcuts items={coverageShortcuts} go={go} />
      <GuideList
        category="coverage"
        go={go}
        eyebrow={t('Step-by-step guides')}
        heading={t('Ways to get health insurance')}
      />
      <FreeHelpBanner go={go} />
      <button className="related-link" onClick={() => go('financial')} type="button">
        <Icon name="bill" />
        <span>
          <strong>{t('Already have a bill?')}</strong>
          <small>{t('See ways to lower, check or pay for a medical bill.')}</small>
        </span>
        <Icon name="arrow" />
      </button>
    </>
  )
}

function FreeHelpBanner({ go }: { go: Go }) {
  const { t } = useI18n()
  return (
    <section className="bill-help-banner">
      <span>
        <Icon name="headphones" size={26} />
      </span>
      <div>
        <p>{t('Not sure which one fits you?')}</p>
        <h2>{t('Trained helpers will go through it with you for free, often in your language.')}</h2>
      </div>
      <button onClick={() => go(guidePage('free-enrollment-help'))} type="button">
        {t('Get free help')} <Icon name="arrow" size={17} />
      </button>
    </section>
  )
}

export function CostShortcuts({ go }: { go: Go }) {
  return <Shortcuts items={costShortcuts} go={go} />
}

/** Adds Medicare's yearly Open Enrollment dates to the person's own calendar app. */
function MedicareReminder() {
  const { t } = useI18n()
  const [added, setAdded] = useState(false)
  const description = t(
    'Compare Medicare plans for next year and switch if a different plan suits you better. Medicare.gov or 1-800-633-4227.',
  )
  return (
    <div className="guide-aside-card guide-reminder">
      <h2>{t('Never miss Open Enrollment')}</h2>
      <p>{t('Each year from October 15 to December 7 you can switch plans for the next year.')}</p>
      <button
        className="secondary-action"
        onClick={() => {
          downloadCalendar(
            yearlyCalendar(
              [
                { month: 10, day: 15, title: t('Medicare Open Enrollment starts today'), description },
                { month: 12, day: 7, title: t('Last day of Medicare Open Enrollment'), description },
              ],
              'medicare-open-enrollment',
            ),
            'medicare-open-enrollment.ics',
          )
          setAdded(true)
        }}
        type="button"
      >
        <Icon name="calendar" size={18} /> {t('Add the dates to my calendar')}
      </button>
      {added && (
        <small role="status">{t('Open the file to add it. Your calendar will remind you every year.')}</small>
      )}
    </div>
  )
}

export function GuidePage({ id, go }: { id: GuideId; go: Go }) {
  const { t } = useI18n()
  const mainRef = useRef<HTMLDivElement>(null)
  const guide = getGuide(id)
  if (!guide) return null
  const category = guideCategories[guide.category]
  const [primaryLink, ...otherLinks] = guide.links

  return (
    <article className="guide-page">
      <button className="plain-back guide-back" onClick={() => go(category.page)} type="button">
        <Icon name="arrow" size={17} /> {t(category.back)}
      </button>
      <PageHeader eyebrow={t(category.label)} title={t(guide.title)} description={t(guide.summary)} />
      <ReadAloud
        className="guide-listen"
        getText={() => `${t(guide.title)}. ${t(guide.summary)}\n${mainRef.current?.innerText ?? ''}`}
      />

      <div className="guide-layout">
        <div className="guide-main" ref={mainRef}>
          <section className="guide-section" aria-labelledby="guide-who">
            <h2 id="guide-who">{t('Who this is for')}</h2>
            <ul className="guide-who">
              {guide.forWho.map((item) => (
                <li key={item}>
                  <Icon name="check" size={15} />
                  {t(item)}
                </li>
              ))}
            </ul>
          </section>

          <section className="guide-section application-steps guide-steps" aria-labelledby="guide-steps">
            <h2 id="guide-steps">{t('Step by step')}</h2>
            <ol>
              {guide.steps.map((step) => (
                <li key={step.title}>
                  <strong>
                    <PhoneText text={t(step.title)} />
                  </strong>
                  <span>
                    <PhoneText text={t(step.detail)} />
                  </span>
                </li>
              ))}
            </ol>
          </section>

          {guide.prepare && (
            <section className="guide-section prepare-list" aria-labelledby="guide-prepare">
              <h2 id="guide-prepare">{t('What you may need')}</h2>
              <ul>
                {guide.prepare.map((item) => (
                  <li key={item}>
                    <Icon name="check" size={13} />
                    {t(item)}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {guide.goodToKnow && (
            <section className="guide-section guide-notes" aria-labelledby="guide-notes">
              <h2 id="guide-notes">{t('Good to know')}</h2>
              <ul>
                {guide.goodToKnow.map((item) => (
                  <li key={item}>
                    <Icon name="sparkle" size={15} />
                    <span>
                      <PhoneText text={t(item)} />
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <aside className="guide-aside" aria-label={t('Official websites and phone numbers')}>
          <div className="guide-aside-card">
            <h2>{t('Official websites')}</h2>
            {primaryLink && (
              <ExternalLink className="primary-action guide-primary-link" href={primaryLink.href}>
                {t(primaryLink.label)}
              </ExternalLink>
            )}
            {otherLinks.map((link) => (
              <ExternalLink className="guide-secondary-link" href={link.href} key={link.href}>
                {t(link.label)}
              </ExternalLink>
            ))}
          </div>

          {guide.contacts && guide.contacts.length > 0 && (
            <div className="guide-aside-card">
              <h2>{t('Call for help')}</h2>
              <ul className="guide-contacts">
                {guide.contacts.map((contact) => (
                  <li key={contact.tel + contact.label}>
                    <a href={`tel:${contact.tel}`}>
                      <Icon name="phone" size={17} />
                      <span>
                        <strong>{t(contact.label)}</strong>
                        <span className="guide-phone" dir="ltr" translate="no">
                          {contact.phone}
                        </span>
                        {contact.note && <small>{t(contact.note)}</small>}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {guide.id === 'medicare' && <MedicareReminder />}

          {guide.id !== 'free-enrollment-help' && guide.category === 'coverage' && (
            <button className="guide-help-link" onClick={() => go(guidePage('free-enrollment-help'))} type="button">
              <Icon name="headphones" size={18} />
              <span>{t('Get free help applying')}</span>
              <Icon name="arrow" size={16} />
            </button>
          )}

          <p className="guide-checked">
            <Icon name="document" size={14} />
            <span>
              {t(guidesCheckedOn)}{' '}
              {t('Rules and dates can change, so always confirm on the official website.')}
            </span>
          </p>
        </aside>
      </div>

      {guide.related && guide.related.length > 0 && (
        <section className="section-block guide-related" aria-labelledby="guide-related">
          <div className="section-heading">
            <div>
              <p>{t('Keep going')}</p>
              <h2 id="guide-related">{t('Related guides')}</h2>
            </div>
          </div>
          <div className="guide-grid">
            {guide.related.map((relatedId) => {
              const related = getGuide(relatedId)
              return related ? <GuideCard guide={related} go={go} key={relatedId} /> : null
            })}
          </div>
        </section>
      )}
    </article>
  )
}
