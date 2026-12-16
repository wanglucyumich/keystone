'use client'

import { getLanguage, isLanguageCode } from '@/lib/languages'
import type { MedicalInfo } from '@/lib/medical-info'
import { useI18n } from '../i18n/I18nProvider'
import { Icon } from './Icon'
import { useDialog } from './useDialog'

// The card a paramedic, nurse or doctor reads. Its labels stay in English on purpose: that is
// what responders in the United States read. The person's own words are shown as they wrote them.

function Row({ label, value, alert }: { label: string; value: string; alert?: boolean }) {
  if (!value.trim()) return null
  return (
    <div className={`medical-card-row ${alert ? 'alert' : ''}`}>
      <dt>{label}</dt>
      <dd dir="auto">{value}</dd>
    </div>
  )
}

/** The card itself, used on screen and when printing. */
export function MedicalCardBody({ info }: { info: MedicalInfo }) {
  const { language } = useI18n()
  const lang = isLanguageCode(language) ? getLanguage(language) : undefined
  const languageLine =
    lang && lang.code !== 'en'
      ? `${lang.english} (${lang.native})${info.interpreter ? ' — needs an interpreter' : ''}`
      : info.interpreter
        ? 'Needs an interpreter'
        : ''
  const updated = info.updated ? new Date(info.updated) : null
  return (
    <div className="medical-card-body" lang="en" translate="no">
      <p className="medical-card-kicker">
        <Icon name="heart" size={18} /> Medical information
      </p>
      {info.name.trim() && <h2 dir="auto">{info.name}</h2>}
      <dl>
        <Row label="Date of birth" value={info.birthDate} />
        <Row label="Language" value={languageLine} />
        <Row alert label="Allergies" value={info.allergies} />
        <Row label="Medicines" value={info.medicines} />
        <Row label="Medical conditions" value={info.conditions} />
        <Row label="Other important information" value={info.other} />
      </dl>
      {(info.contactName.trim() || info.contactPhone.trim()) && (
        <div className="medical-card-contact">
          <span>Emergency contact</span>
          <strong dir="auto">{info.contactName}</strong>
          {info.contactPhone.trim() && (
            <a dir="ltr" href={`tel:${info.contactPhone.replace(/[^\d+]/g, '')}`}>
              <Icon name="phone" size={18} /> {info.contactPhone}
            </a>
          )}
        </div>
      )}
      <p className="medical-card-foot">
        Entered by the patient on their own device
        {updated && !Number.isNaN(updated.getTime())
          ? `. Last updated ${updated.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}.`
          : '.'}
      </p>
    </div>
  )
}

/** Full screen, large print, to hand the phone to a responder. */
export function MedicalCardScreen({ info, onClose }: { info: MedicalInfo; onClose: () => void }) {
  const { t, dir } = useI18n()
  const ref = useDialog<HTMLDivElement>(onClose)
  return (
    <div className="medical-card-screen" dir={dir}>
      <div aria-label={t('My medical info')} aria-modal="true" className="medical-card-sheet" ref={ref} role="dialog">
        <button className="medical-card-close" data-autofocus onClick={onClose} type="button">
          <Icon name="close" size={20} /> {t('Close')}
        </button>
        <MedicalCardBody info={info} />
      </div>
    </div>
  )
}
