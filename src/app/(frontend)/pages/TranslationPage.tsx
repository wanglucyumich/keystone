'use client'

import { useEffect, useRef, useState } from 'react'
import {
  getLanguage,
  isWrittenLanguageCode,
  languages,
  writtenLanguages,
  type WrittenLanguageCode,
} from '@/lib/languages'
import { findIdentifiers, removeIdentifiers, type IdentifierMatch } from '@/lib/phi-detect'
import { readStored, writeStored } from '@/lib/storage'
import type { TranslateResponse } from '@/lib/translate-types'
import { sentencesFrom, simplifyEnglish } from '@/lib/medical-translation'
import { Icon } from '../components/Icon'
import { PageHeader } from '../components/PageHeader'
import { useDialog } from '../components/useDialog'
import { useI18n } from '../i18n/I18nProvider'
import { msg } from '../i18n/msg'
import type { Page } from './types'

const CONSENT_VERSION = 'v1'
const MAX_CHARACTERS = 3000

const identifierLabels = {
  email: msg('Email address'),
  phone: msg('Phone number'),
  ssn: msg('Social Security number'),
  date: msg('Date (such as a birth date)'),
  record: msg('Record or ID number'),
  name: msg('Name'),
} as const

const errorMessages = {
  not_configured: msg(
    'Translation into this language is not available right now. Choose English for a plain-language version, or try again later.',
  ),
  rate_limited: msg('Too many requests. Please wait a few minutes and try again.'),
  consent_required: msg('Please agree to the translation notice first.'),
  forbidden: msg('Something went wrong. Please try again.'),
  bad_request: msg('Something went wrong. Please try again.'),
  service_error: msg('Something went wrong. Please try again.'),
} as const

type ErrorCode = keyof typeof errorMessages

function hasConsent() {
  return readStored('translation-consent')?.startsWith(CONSENT_VERSION) ?? false
}

function ConsentDialog({
  onAgree,
  onCancel,
  openPrivacy,
}: {
  onAgree: () => void
  onCancel: () => void
  openPrivacy: () => void
}) {
  const { t, dir } = useI18n()
  const [checked, setChecked] = useState(false)
  const ref = useDialog<HTMLDivElement>(onCancel)
  return (
    <div className="modal-overlay" dir={dir}>
      <div
        className="consent-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="consent-title"
        aria-describedby="consent-points"
        ref={ref}
      >
        <span className="consent-icon" aria-hidden="true">
          <Icon name="lock" size={22} />
        </span>
        <h2 id="consent-title">{t('Before you translate')}</h2>
        <ul id="consent-points">
          <li>{t('Keystone sends the text you enter to Google Cloud Translation to translate it.')}</li>
          <li>
            {t(
              'The text is processed in memory and is not saved by Keystone. Google does not use it to train its models.',
            )}
          </li>
          <li>
            {t('Leave out names, birth dates, addresses, phone numbers, and ID or record numbers.')}
          </li>
          <li>
            {t(
              'Machine translation can make mistakes. Always confirm medicines, doses, and timing with your doctor or pharmacist.',
            )}
          </li>
        </ul>
        <button className="text-link" onClick={openPrivacy} type="button">
          {t('Read the Privacy Policy')}
        </button>
        <label className="consent-check">
          <input
            checked={checked}
            data-autofocus
            onChange={(event) => setChecked(event.target.checked)}
            type="checkbox"
          />
          <span>{t('I understand and agree to send this text for translation.')}</span>
        </label>
        <div className="modal-actions">
          <button className="secondary-action" onClick={onCancel} type="button">
            {t('Cancel')}
          </button>
          <button className="primary-action" disabled={!checked} onClick={onAgree} type="button">
            {t('Agree and translate')}
          </button>
        </div>
      </div>
    </div>
  )
}

function useVoiceAvailable(bcp47: string) {
  const [available, setAvailable] = useState(false)
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
    const prefix = bcp47.split('-')[0].toLowerCase()
    const check = () =>
      setAvailable(
        window.speechSynthesis
          .getVoices()
          .some((voice) => voice.lang.toLowerCase().replace('_', '-').startsWith(prefix)),
      )
    check()
    window.speechSynthesis.addEventListener('voiceschanged', check)
    return () => window.speechSynthesis.removeEventListener('voiceschanged', check)
  }, [bcp47])
  return available
}

export function TranslationPage({ go }: { go: (page: Page) => void }) {
  const { t, language: interfaceLanguage } = useI18n()
  const aslMode = interfaceLanguage === 'asl'
  const [text, setText] = useState('')
  const [target, setTarget] = useState<WrittenLanguageCode>('es')
  const [result, setResult] = useState<TranslateResponse | null>(null)
  const [error, setError] = useState<ErrorCode | null>(null)
  const [loading, setLoading] = useState(false)
  const [consentOpen, setConsentOpen] = useState(false)
  const [identifiers, setIdentifiers] = useState<IdentifierMatch[]>([])
  const [identifiersReviewed, setIdentifiersReviewed] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const targetLanguage = getLanguage(target)
  const voiceAvailable = useVoiceAvailable(targetLanguage.bcp47)

  useEffect(() => {
    const saved = readStored('target-language')
    if (isWrittenLanguageCode(saved)) setTarget(saved)
    else if (isWrittenLanguageCode(interfaceLanguage) && interfaceLanguage !== 'en')
      setTarget(interfaceLanguage)
    else setTarget(aslMode ? 'en' : 'es')
  }, [interfaceLanguage, aslMode])

  const chooseTarget = (code: WrittenLanguageCode) => {
    setTarget(code)
    writeStored('target-language', code)
    setResult(null)
  }

  const send = async (body: string) => {
    setLoading(true)
    setError(null)
    setResult(null)
    try {
      // The static copy of Keystone (GitHub Pages) has no server, so plain English runs
      // in the browser and other languages are not available there.
      if (process.env.NEXT_PUBLIC_STATIC_SITE === 'true') {
        if (target !== 'en') {
          setError('not_configured')
          return
        }
        const original = sentencesFrom(body)
        const plain = original.map(simplifyEnglish)
        setResult({
          original,
          detectedLanguage: 'en',
          plainEnglish: plain,
          translated: plain,
          targetLanguage: 'en',
          numbersVerified: true,
        })
        return
      }
      const response = await fetch('/keystone-api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: body, targetLanguage: target, consent: true }),
        cache: 'no-store',
        credentials: 'same-origin',
      })
      const data = (await response.json()) as TranslateResponse | { error?: ErrorCode }
      if (!response.ok || !('translated' in data)) {
        const code = 'error' in data && data.error && data.error in errorMessages ? data.error : 'service_error'
        setError(code)
        return
      }
      setResult(data)
      requestAnimationFrame(() =>
        document.getElementById('translation-results')?.focus({ preventScroll: false }),
      )
    } catch {
      setError('service_error')
    } finally {
      setLoading(false)
    }
  }

  const submit = (options: { skipIdentifierCheck?: boolean; textOverride?: string } = {}) => {
    const body = (options.textOverride ?? text).trim()
    if (!body || loading) return
    if (!options.skipIdentifierCheck && !identifiersReviewed) {
      const found = findIdentifiers(body)
      if (found.length > 0) {
        setIdentifiers(found)
        return
      }
    }
    if (!hasConsent()) {
      setConsentOpen(true)
      return
    }
    void send(body)
  }

  const removeFound = () => {
    const cleaned = removeIdentifiers(text, identifiers)
    setText(cleaned)
    setIdentifiers([])
    setIdentifiersReviewed(true)
    submit({ skipIdentifierCheck: true, textOverride: cleaned })
  }

  const listen = () => {
    if (!result || !('speechSynthesis' in window)) return
    window.speechSynthesis.cancel()
    const message = new SpeechSynthesisUtterance(result.translated.join(' '))
    message.lang = targetLanguage.bcp47
    message.rate = 0.9
    window.speechSynthesis.speak(message)
  }

  const foundKinds = Array.from(new Set(identifiers.map((item) => item.kind)))
  const detected = result
    ? languages.find((item) => item.google && result.detectedLanguage.startsWith(item.google.split('-')[0]))
    : undefined

  return (
    <>
      <PageHeader
        eyebrow={t('Medical Translation')}
        title={t('Understand your medical instructions')}
        description={t(
          'Paste instructions from your doctor, hospital, or pharmacy. Keystone rewrites them in plain language and translates them.',
        )}
      />
      <div className="privacy-note">
        <Icon name="lock" size={18} />
        <span>
          <strong>{t('Private by design.')}</strong>{' '}
          {t(
            'Your text is translated in memory and sent straight back to you. Keystone does not save it, log it, or link it to you.',
          )}
        </span>
      </div>

      {aslMode && (
        <section className="asl-support-panel">
          <span className="asl-access-icon" aria-hidden="true">
            <Icon name="person" size={28} />
          </span>
          <div>
            <p>{t('ASL access mode')}</p>
            <h2>{t('Clear written English for interpreter review')}</h2>
            <span>
              {t(
                'ASL is a complete language with its own grammar, and no app can translate text into it accurately. Use the plain-English result with a qualified medical ASL interpreter. Hospitals must provide one for free when you ask.',
              )}
            </span>
          </div>
          <a href="tel:711">{t('Call 711 relay')}</a>
        </section>
      )}

      <section className="translation-workspace text-only">
        <div className="method-card type-method">
          <div className="method-title">
            <span aria-hidden="true">
              <Icon name="document" size={18} />
            </span>
            <div>
              <h2>{t('Type or paste')}</h2>
              <p>{t('Enter instructions exactly as they were given to you, in any language.')}</p>
            </div>
          </div>
          <label htmlFor="instruction-text">{t('Medical instructions')}</label>
          <textarea
            aria-describedby="character-count identifier-tip"
            id="instruction-text"
            maxLength={MAX_CHARACTERS}
            placeholder={t('Type or paste your medical instructions here…')}
            ref={textareaRef}
            spellCheck={false}
            autoComplete="off"
            value={text}
            onChange={(event) => {
              setText(event.target.value)
              setResult(null)
              setError(null)
              setIdentifiers([])
              setIdentifiersReviewed(false)
            }}
          />
          <small className="character-count" id="character-count">
            {text.length.toLocaleString()} / {MAX_CHARACTERS.toLocaleString()}
          </small>
        </div>
        <div className="local-processing-note" id="identifier-tip">
          <Icon name="insurance" size={22} />
          <div>
            <strong>{t('Leave out personal details')}</strong>
            <p>
              {t(
                'You only need the instructions. Keystone checks for names, phone numbers, birth dates, and record numbers before anything is sent, and offers to remove them.',
              )}
            </p>
          </div>
        </div>
      </section>

      {identifiers.length > 0 && (
        <section className="identifier-review" role="alert" aria-labelledby="identifier-title">
          <span aria-hidden="true">
            <Icon name="warning" size={22} />
          </span>
          <div>
            <h2 id="identifier-title">{t('This text may include personal details')}</h2>
            <p>{t('Keystone found information that could identify you. Remove it before sending?')}</p>
            <ul>
              {foundKinds.map((kind) => (
                <li key={kind}>{t(identifierLabels[kind])}</li>
              ))}
            </ul>
            <div className="identifier-actions">
              <button className="primary-action" onClick={removeFound} type="button">
                {t('Remove them for me')}
              </button>
              <button
                className="secondary-action"
                onClick={() => {
                  setIdentifiers([])
                  textareaRef.current?.focus()
                }}
                type="button"
              >
                {t('Edit myself')}
              </button>
              <button
                className="text-link"
                onClick={() => {
                  setIdentifiers([])
                  setIdentifiersReviewed(true)
                  submit({ skipIdentifierCheck: true })
                }}
                type="button"
              >
                {t('Send anyway')}
              </button>
            </div>
          </div>
        </section>
      )}

      <section className="translation-submit">
        <label htmlFor="output-language">{t('Translate into')}</label>
        <div className="language-select">
          <Icon name="globe" size={19} />
          <select
            id="output-language"
            value={target}
            onChange={(event) => chooseTarget(event.target.value as WrittenLanguageCode)}
          >
            {writtenLanguages.map((item) => (
              <option value={item.code} key={item.code}>
                {item.native}
                {item.native !== item.english ? ` — ${item.english}` : ''}
              </option>
            ))}
          </select>
          <Icon name="chevron" size={16} />
        </div>
        <button
          className="primary-action"
          disabled={!text.trim() || loading}
          onClick={() => submit()}
          type="button"
        >
          <Icon name="sparkle" size={18} /> {loading ? t('Translating…') : t('Simplify & Translate')}
        </button>
      </section>

      {error && (
        <p className="translation-error" role="alert">
          <Icon name="warning" size={18} /> {t(errorMessages[error])}
        </p>
      )}

      <section
        className={`results-panel ${result ? 'visible' : ''}`}
        id="translation-results"
        aria-live="polite"
        tabIndex={-1}
      >
        {result ? (
          <>
            <div className="results-heading">
              <div>
                <span>
                  <Icon name="check" size={16} />
                </span>
                <div>
                  <p>{t('Translation complete')}</p>
                  <h2>{t('Your instructions, made clearer')}</h2>
                </div>
              </div>
              <span lang={targetLanguage.bcp47}>{targetLanguage.native}</span>
            </div>

            {!result.numbersVerified && (
              <div className="numbers-warning" role="alert">
                <Icon name="warning" size={20} />
                <div>
                  <strong>{t('Check the numbers carefully')}</strong>
                  <p>
                    {t(
                      'Some numbers in the translation do not match the original. Confirm every dose, time, and number of days with your pharmacist.',
                    )}
                  </p>
                </div>
              </div>
            )}

            <div className={`result-grid ${result.targetLanguage === 'en' ? 'two' : ''}`}>
              <article>
                <p>
                  {t('Original')}
                  {detected && detected.code !== 'en' ? ` · ${detected.native}` : ''}
                </p>
                <h3>{t('What you entered')}</h3>
                <div lang={detected?.bcp47 ?? result.detectedLanguage} dir="auto">
                  {result.original.map((line, index) => (
                    <p key={`${index}-${line}`}>{line}</p>
                  ))}
                </div>
              </article>
              <article className="plain-result">
                <p>{t('Plain English')}</p>
                <h3>{t('What this means for you')}</h3>
                <ol lang="en" dir="ltr">
                  {result.plainEnglish.map((line, index) => (
                    <li key={`${index}-${line}`}>{line}</li>
                  ))}
                </ol>
              </article>
              {result.targetLanguage !== 'en' && (
                <article className="translated-result">
                  <p lang={targetLanguage.bcp47}>{targetLanguage.native}</p>
                  <h3>{t('Your translation')}</h3>
                  <ol lang={targetLanguage.bcp47} dir={targetLanguage.rtl ? 'rtl' : 'ltr'}>
                    {result.translated.map((line, index) => (
                      <li key={`${index}-${line}`}>{line}</li>
                    ))}
                  </ol>
                  {voiceAvailable ? (
                    <button onClick={listen} type="button">
                      <Icon name="headphones" size={18} /> {t('Listen')}
                    </button>
                  ) : (
                    <small className="voice-note">
                      {t('Read-aloud is not available for this language on this device.')}
                    </small>
                  )}
                  <small className="machine-note">
                    {t('Translated automatically by Google. It may contain mistakes.')}
                  </small>
                </article>
              )}
            </div>
            <div className="verification-note">
              <span>
                <Icon name="care" size={20} />
              </span>
              <div>
                <strong>{t('Please verify before you act')}</strong>
                <p>
                  {t(
                    'Ask your clinician or pharmacist to confirm that this summary matches your original instructions, especially the medicine, dose, timing, and warnings.',
                  )}
                </p>
              </div>
            </div>
            <p className="medical-disclaimer">
              {t(
                'This explanation helps you understand your instructions but does not replace advice from your healthcare professional.',
              )}
            </p>
          </>
        ) : (
          <div className="empty-result">
            <span>
              <Icon name="translate" size={27} />
            </span>
            <h2>{t('Your clear explanation will appear here')}</h2>
            <p>
              {t(
                'Paste your instructions, choose a language, then select “Simplify & Translate.”',
              )}
            </p>
          </div>
        )}
      </section>

      {consentOpen && (
        <ConsentDialog
          onAgree={() => {
            writeStored('translation-consent', `${CONSENT_VERSION} ${new Date().toISOString()}`)
            setConsentOpen(false)
            submit({ skipIdentifierCheck: true })
          }}
          onCancel={() => setConsentOpen(false)}
          openPrivacy={() => {
            setConsentOpen(false)
            go('privacy')
          }}
        />
      )}
    </>
  )
}
