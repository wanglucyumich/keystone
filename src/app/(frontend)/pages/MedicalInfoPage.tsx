'use client'

import { useEffect, useState } from 'react'
import {
  deleteMedicalInfo,
  emptyMedicalInfo,
  hasMedicalInfo,
  readMedicalInfo,
  saveMedicalInfo,
  type MedicalInfo,
} from '@/lib/medical-info'
import { Icon } from '../components/Icon'
import { MedicalCardBody, MedicalCardScreen } from '../components/MedicalCard'
import { PageHeader } from '../components/PageHeader'
import { useI18n } from '../i18n/I18nProvider'
import { msg } from '../i18n/msg'

type TextField = Exclude<keyof MedicalInfo, 'interpreter' | 'updated'>

const fields: { key: TextField; label: string; hint?: string; long?: boolean; type?: string; autoComplete?: string }[] = [
  { key: 'name', label: msg('Your name'), autoComplete: 'name' },
  { key: 'birthDate', label: msg('Date of birth'), hint: msg('Optional'), autoComplete: 'bday' },
  {
    key: 'medicines',
    label: msg('Medicines you take'),
    hint: msg('For example: Metformin 500 mg, twice a day'),
    long: true,
  },
  { key: 'allergies', label: msg('Allergies'), hint: msg('For example: Penicillin (rash)'), long: true },
  {
    key: 'conditions',
    label: msg('Health conditions'),
    hint: msg('For example: Diabetes, high blood pressure'),
    long: true,
  },
  { key: 'contactName', label: msg('Emergency contact'), hint: msg('Name and relationship') },
  { key: 'contactPhone', label: msg('Emergency contact’s phone number'), type: 'tel', autoComplete: 'tel' },
  {
    key: 'other',
    label: msg('Anything else a nurse should know'),
    hint: msg('For example: pacemaker, blood thinner, hearing aid'),
    long: true,
  },
]

export function printMedicalCard() {
  document.body.dataset.print = 'medical-card'
  const done = () => {
    delete document.body.dataset.print
    window.removeEventListener('afterprint', done)
  }
  window.addEventListener('afterprint', done)
  window.print()
}

export function MedicalInfoPage() {
  const { t, language } = useI18n()
  const [saved, setSaved] = useState<MedicalInfo | null>(null)
  const [draft, setDraft] = useState<MedicalInfo>(emptyMedicalInfo)
  const [editing, setEditing] = useState(false)
  const [showing, setShowing] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)

  useEffect(() => {
    const info = readMedicalInfo()
    if (hasMedicalInfo(info)) setSaved(info)
    else {
      setDraft({ ...emptyMedicalInfo, interpreter: language !== 'en' })
      setEditing(true)
    }
    // Only when the page opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const save = () => {
    saveMedicalInfo(draft)
    const info = readMedicalInfo()
    setSaved(hasMedicalInfo(info) ? info : null)
    setEditing(!hasMedicalInfo(info))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <PageHeader
        eyebrow={t('For emergencies')}
        title={t('My medical info')}
        description={t(
          'Save your medicines, allergies and an emergency contact on this device. In an emergency, show it to a paramedic or nurse in one tap.',
        )}
      />
      <div className="privacy-note">
        <Icon name="lock" size={18} />
        <span>
          {t('Saved only on this device. It is never sent to Keystone.')}{' '}
          {t('Anyone who has your unlocked phone can see it.')}
        </span>
      </div>

      {saved && !editing && (
        <section className="medical-saved">
          <div className="medical-actions">
            <button className="primary-action medical-show" onClick={() => setShowing(true)} type="button">
              <Icon name="id-card" size={22} /> {t('Show to a paramedic or nurse')}
            </button>
            <button className="secondary-action" onClick={printMedicalCard} type="button">
              <Icon name="printer" size={18} /> {t('Print a copy for your wallet or fridge')}
            </button>
            <button
              className="secondary-action"
              onClick={() => {
                setDraft(saved)
                setEditing(true)
              }}
              type="button"
            >
              <Icon name="document" size={18} /> {t('Edit')}
            </button>
          </div>
          <p className="medical-tip">
            <Icon name="sparkle" size={16} />
            {t('You can also open it from the red Emergency help button on every page.')}
          </p>
          <div className="medical-preview">
            <MedicalCardBody info={saved} />
          </div>
          <div className="medical-delete">
            {confirmDelete ? (
              <>
                <span>{t('Delete your medical info from this device?')}</span>
                <button
                  className="danger-action"
                  onClick={() => {
                    deleteMedicalInfo()
                    setSaved(null)
                    setDraft({ ...emptyMedicalInfo, interpreter: language !== 'en' })
                    setConfirmDelete(false)
                    setEditing(true)
                  }}
                  type="button"
                >
                  {t('Yes, delete it')}
                </button>
                <button className="text-link" onClick={() => setConfirmDelete(false)} type="button">
                  {t('Cancel')}
                </button>
              </>
            ) : (
              <button className="text-link" onClick={() => setConfirmDelete(true)} type="button">
                <Icon name="trash" size={16} /> {t('Delete my medical info')}
              </button>
            )}
          </div>
        </section>
      )}

      {editing && (
        <form
          className="medical-form settings-card"
          onSubmit={(event) => {
            event.preventDefault()
            save()
          }}
        >
          <p className="medical-form-tip">
            {t('Fill in only what you want. Write in English if you can, so responders can read it.')}
          </p>
          {fields.map((field) => (
            <label className="medical-field" key={field.key}>
              <span>
                {t(field.label)}
                {field.hint && <small>{t(field.hint)}</small>}
              </span>
              {field.long ? (
                <textarea
                  dir="auto"
                  onChange={(event) => setDraft({ ...draft, [field.key]: event.target.value })}
                  rows={3}
                  value={draft[field.key]}
                />
              ) : (
                <input
                  autoComplete={field.autoComplete ?? 'off'}
                  dir="auto"
                  onChange={(event) => setDraft({ ...draft, [field.key]: event.target.value })}
                  type={field.type ?? 'text'}
                  value={draft[field.key]}
                />
              )}
            </label>
          ))}
          <label className="consent-check medical-interpreter">
            <input
              checked={draft.interpreter}
              onChange={(event) => setDraft({ ...draft, interpreter: event.target.checked })}
              type="checkbox"
            />
            <span>{t('I need an interpreter. Show my language on the card.')}</span>
          </label>
          <div className="medical-form-actions">
            {saved && (
              <button className="secondary-action" onClick={() => setEditing(false)} type="button">
                {t('Cancel')}
              </button>
            )}
            <button className="primary-action" type="submit">
              <Icon name="check" size={18} /> {t('Save on this device')}
            </button>
          </div>
        </form>
      )}

      {/* What gets printed: only this card, in large type. */}
      {saved && (
        <div className="medical-print" aria-hidden="true">
          <MedicalCardBody info={saved} />
        </div>
      )}

      {showing && saved && <MedicalCardScreen info={saved} onClose={() => setShowing(false)} />}
    </>
  )
}
