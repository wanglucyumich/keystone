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
import { numbersMatch, readableCase, sentencesFrom, simplifyEnglish } from '@/lib/medical-translation'
import { readPhoto } from '@/lib/photo-text'
import { FREE_TRANSLATIONS } from '@/config/accounts'
import { countFreeTranslation, freeTranslationsUsed, rememberTranslation, useAccount } from '@/lib/account'
import {
  builtInSupports,
  googleTranslateUrl,
  localEngineFor,
  modelAvailable,
  prepareLanguage,
  translateOnDevice,
} from '@/lib/local-translate'
import { Icon } from '../components/Icon'
import { PageHeader } from '../components/PageHeader'
import { useDialog } from '../components/useDialog'
import { useI18n, useLanguageName } from '../i18n/I18nProvider'
import { msg } from '../i18n/msg'
import type { Page } from './types'


const CONSENT_VERSION = 'v2'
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
          <li>
            {t(
              'Keystone translates your text right here on your device. It is not sent to Keystone or to any translation company.',
            )}
          </li>
          <li>
            {t(
              'The first time you translate into a language, your browser downloads the translation files it needs. After that, they are saved on your device.',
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
          <span>{t('I understand that machine translation can make mistakes.')}</span>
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

function LimitDialog({ onClose, onCreate, onSignIn }: { onClose: () => void; onCreate: () => void; onSignIn: () => void }) {
  const { t, dir } = useI18n()
  const ref = useDialog<HTMLDivElement>(onClose)
  return (
    <div className="modal-overlay" dir={dir}>
      <div aria-labelledby="limit-title" aria-modal="true" className="consent-modal" ref={ref} role="dialog">
        <span className="consent-icon" aria-hidden="true">
          <Icon name="lock" size={24} />
        </span>
        <h2 id="limit-title">{t('You have used your free translations')}</h2>
        <p>
          {t(
            'Create a free account to keep translating. Your translations are saved for you, locked with your password so no one else can read them.',
          )}
        </p>
        <div className="modal-actions">
          <button className="secondary-action" onClick={onSignIn} type="button">
            {t('Sign in')}
          </button>
          <button className="primary-action" data-autofocus onClick={onCreate} type="button">
            {t('Create a free account')}
          </button>
        </div>
        <button className="text-link" onClick={onClose} type="button">
          {t('Not now')}
        </button>
      </div>
    </div>
  )
}

export function TranslationPage({ go }: { go: (page: Page) => void }) {
  const { t, language: interfaceLanguage } = useI18n()
  const languageName = useLanguageName()
  const [text, setText] = useState('')
  const [target, setTarget] = useState<WrittenLanguageCode>('es')
  const [result, setResult] = useState<TranslateResponse | null>(null)
  const [error, setError] = useState<ErrorCode | null>(null)
  const [loading, setLoading] = useState(false)
  const [download, setDownload] = useState<number | null>(null)
  const [copied, setCopied] = useState(false)
  const [photo, setPhoto] = useState<'idle' | 'reading' | 'done' | 'failed'>('idle')
  const [photoProgress, setPhotoProgress] = useState(0)
  const [shared, setShared] = useState(false)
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
    else setTarget('es')
  }, [interfaceLanguage])

  const chooseTarget = (code: WrittenLanguageCode) => {
    setTarget(code)
    writeStored('target-language', code)
    setResult(null)
  }

  // Start fetching the chosen language's translation files as soon as the page opens or the
  // language changes, so most people never wait for them.
  useEffect(() => {
    if (target !== 'en') void prepareLanguage(target)
  }, [target])

  // Optional accounts: without one, a few free translations; signed in, they are saved.
  const account = useAccount()
  const limited = account.enabled && !account.session
  const [freeUsed, setFreeUsed] = useState(0)
  const [limitOpen, setLimitOpen] = useState(false)
  useEffect(() => setFreeUsed(freeTranslationsUsed()), [])
  const freeLeft = Math.max(0, FREE_TRANSLATIONS - freeUsed)

  const showResult = (value: TranslateResponse) => {
    setResult(value)
    if (account.session) {
      rememberTranslation({
        targetLanguage: value.targetLanguage,
        original: value.original,
        plainEnglish: value.plainEnglish,
        translated: value.translated,
      })
    } else if (limited) {
      countFreeTranslation()
      setFreeUsed(freeTranslationsUsed())
    }
    requestAnimationFrame(() =>
      document.getElementById('translation-results')?.focus({ preventScroll: false }),
    )
  }

  // Translates on this device: no server, no API key, and the text never leaves the browser.
  const translateHere = async (body: string) => {
    const original = sentencesFrom(body)
    const plainEnglish = original.map((sentence) => readableCase(simplifyEnglish(sentence)))
    const base = { original, detectedLanguage: 'en', plainEnglish, targetLanguage: target }
    if (target === 'en') {
      showResult({ ...base, translated: plainEnglish, numbersVerified: true, engine: 'browser' })
      return
    }
    let engine = await localEngineFor(target)
    let translated: string[] = []
    while (engine !== 'none') {
      try {
        translated = await translateOnDevice(engine, plainEnglish, target, (fraction) =>
          setDownload(fraction < 1 ? fraction : null),
        )
        break
      } catch {
        // If the built-in translator fails, try the open-source model; then give up gracefully.
        engine = engine === 'browser' && modelAvailable(target) ? 'model' : 'none'
      } finally {
        setDownload(null)
      }
    }
    showResult({
      ...base,
      translated,
      numbersVerified: translated.length ? numbersMatch(plainEnglish.join(' '), translated.join(' ')) : true,
      engine,
    })
  }

  const send = async (body: string) => {
    setLoading(true)
    setError(null)
    setResult(null)
    setCopied(false)
    setShared(false)
    try {
      // Everything happens on this device, for free: no server and no API key.
      await translateHere(body)
    } catch {
      setError('service_error')
    } finally {
      setLoading(false)
      setDownload(null)
    }
  }

  const fromPhoto = async (file: File | undefined) => {
    if (!file) return
    setPhoto('reading')
    setPhotoProgress(0)
    setResult(null)
    setError(null)
    try {
      const found = (await readPhoto(file, setPhotoProgress)).slice(0, MAX_CHARACTERS)
      if (!found.trim()) throw new Error('empty')
      setText(found)
      setIdentifiers([])
      setIdentifiersReviewed(false)
      setPhoto('done')
      requestAnimationFrame(() => textareaRef.current?.focus())
    } catch {
      setPhoto('failed')
    }
  }

  const resultText = () => {
    if (!result) return ''
    const list = (lines: string[]) => lines.map((line, index) => `${index + 1}. ${line}`).join('\n')
    const parts = [`${t('Plain English')}:\n${list(result.plainEnglish)}`]
    if (result.targetLanguage !== 'en' && result.translated.length)
      parts.push(`${targetLanguage.native}:\n${list(result.translated)}`)
    parts.push(t('Please confirm the medicine, dose, and timing with your pharmacist.'))
    return parts.join('\n\n')
  }

  const share = async () => {
    const body = resultText()
    try {
      if (navigator.share) {
        await navigator.share({ title: t('My medical instructions'), text: body })
        return
      }
      await navigator.clipboard.writeText(body)
      setShared(true)
    } catch {
      // The person closed the share sheet; nothing to do.
    }
  }

  const print = () => {
    document.body.dataset.print = 'results'
    const done = () => {
      delete document.body.dataset.print
      window.removeEventListener('afterprint', done)
    }
    window.addEventListener('afterprint', done)
    window.print()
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
    if (limited && freeTranslationsUsed() >= FREE_TRANSLATIONS) {
      setLimitOpen(true)
      return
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
            'Your text is translated right here on your device. It is never sent to Keystone or saved.',
          )}
        </span>
      </div>

      <section className="translation-workspace text-only">
        <div className="method-card type-method">
          <div className="method-title">
            <span aria-hidden="true">
              <Icon name="document" size={18} />
            </span>
            <div>
              <h2>{t('Type or paste')}</h2>
              <p>{t('Enter the instructions in English, exactly as they were given to you.')}</p>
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
          <div className="photo-row">
            <label className={`secondary-action photo-button ${photo === 'reading' ? 'busy' : ''}`}>
              <Icon name="camera" size={18} />
              <span>{photo === 'reading' ? t('Reading your photo…') : t('Use a photo of the label or paper')}</span>
              <input
                accept="image/*"
                disabled={photo === 'reading'}
                onChange={(event) => {
                  void fromPhoto(event.target.files?.[0])
                  event.target.value = ''
                }}
                type="file"
              />
            </label>
            {photo === 'reading' && (
              <span className="translation-download-bar photo-bar" aria-hidden="true">
                <span style={{ width: `${Math.max(4, Math.round(photoProgress * 100))}%` }} />
              </span>
            )}
            <p className="photo-note" role="status">
              {photo === 'done'
                ? t('Check that the text matches your paper and fix any mistakes before you continue.')
                : photo === 'failed'
                  ? t('Keystone could not read this photo. Try again in good light with the paper flat, or type the text.')
                  : photo === 'reading'
                    ? t('The photo stays on your device. The first time can take a minute.')
                    : ''}
            </p>
          </div>
        </div>
        <div className="local-processing-note" id="identifier-tip">
          <Icon name="insurance" size={22} />
          <div>
            <strong>{t('Leave out personal details')}</strong>
            <p>
              {t(
                'You only need the instructions. Keystone checks for names, phone numbers, birth dates, and record numbers, and offers to remove them.',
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
            <p>{t('Keystone found information that could identify you. Remove it first?')}</p>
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
                {t('Continue anyway')}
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
                {languageName(item.code) !== item.native ? ` — ${languageName(item.code)}` : ''}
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
        {limited && (
          <p className="free-left">
            {t('Free translations left without an account:')} <strong>{freeLeft}</strong>{' '}
            <button className="text-link" onClick={() => go('account')} type="button">
              {t('Create a free account')}
            </button>
          </p>
        )}
      </section>

      {download !== null && (
        <p className="translation-download" role="status">
          <span className="translation-download-bar" aria-hidden="true">
            <span style={{ width: `${Math.round(download * 100)}%` }} />
          </span>
          {t('Downloading the translation files for this language. This happens only once.')}{' '}
          <span dir="ltr">{Math.round(download * 100)}%</span>
        </p>
      )}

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
              {result.targetLanguage !== 'en' && result.engine === 'none' && (
                <article className="translated-result fallback-result">
                  <p lang={targetLanguage.bcp47}>{targetLanguage.native}</p>
                  <h3>{t('Translate the plain-English version')}</h3>
                  <p className="fallback-text">
                    {t(
                      'This browser cannot translate into this language on your device. You can copy the plain-English version and paste it into Google Translate, a free website.',
                    )}
                  </p>
                  <a
                    className="primary-action"
                    href={googleTranslateUrl(targetLanguage.google ?? targetLanguage.code)}
                    onClick={() => {
                      void navigator.clipboard
                        ?.writeText(result.plainEnglish.join('\n'))
                        .then(() => setCopied(true))
                        .catch(() => undefined)
                    }}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <Icon name="external" size={17} /> {t('Copy and open Google Translate')}
                  </a>
                  {copied && (
                    <small className="fallback-copied" role="status">
                      <Icon name="check" size={15} /> {t('Copied. Paste it into Google Translate.')}
                    </small>
                  )}
                  <small className="machine-note">
                    {t('Google will receive the text you paste. Leave out personal details.')}
                  </small>
                  {builtInSupports(result.targetLanguage) && (
                    <small className="machine-note">
                      {t('Chrome or Edge on a computer can translate into this language right on the device.')}
                    </small>
                  )}
                </article>
              )}
              {result.targetLanguage !== 'en' && result.engine !== 'none' && (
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
                    {result.engine === 'browser'
                      ? t("Translated on your device by your browser's built-in translator. It may contain mistakes.")
                      : result.engine === 'model'
                        ? t('Translated on your device by an open-source translation model. It may contain mistakes.')
                        : t('Translated automatically. It may contain mistakes.')}
                  </small>
                </article>
              )}
            </div>
            <div className="result-actions">
              <button className="secondary-action" onClick={print} type="button">
                <Icon name="printer" size={18} /> {t('Print in large type')}
              </button>
              <button className="secondary-action" onClick={() => void share()} type="button">
                <Icon name="share" size={18} /> {t('Send to family or a caregiver')}
              </button>
              {shared && (
                <small role="status">
                  <Icon name="check" size={15} /> {t('Copied. Paste it into a text or email.')}
                </small>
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

      {limitOpen && (
        <LimitDialog
          onClose={() => setLimitOpen(false)}
          onCreate={() => {
            setLimitOpen(false)
            go('account')
          }}
          onSignIn={() => {
            setLimitOpen(false)
            go('sign-in')
          }}
        />
      )}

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
