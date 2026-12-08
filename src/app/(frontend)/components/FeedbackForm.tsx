'use client'

import { useId, useState } from 'react'
import { languages } from '@/lib/languages'
import { findIdentifiers } from '@/lib/phi-detect'
import { operator } from '@/config/operator'
import { feedbackForm } from '@/config/feedback'
import { useI18n, useLanguageName } from '../i18n/I18nProvider'
import { msg } from '../i18n/msg'
import { Icon } from './Icon'

// Feedback about language access. Keystone has no database of its own. When a Google Form
// is set up (src/config/feedback.ts), the message is sent straight to the operator's form.
// Otherwise it opens in the person's email app, or they can copy it.

const feedbackFormUrl = process.env.NEXT_PUBLIC_FEEDBACK_FORM_URL || ''
const maxLength = 1500

const topics = [
  msg('I was not offered a free interpreter'),
  msg('The interpreter or translated papers were hard to understand'),
  msg('A problem with a translation in Keystone'),
  msg('An idea to make Keystone better'),
  msg('Something else'),
]

export function FeedbackForm() {
  const { t } = useI18n()
  const languageName = useLanguageName()
  const id = useId()
  const [topic, setTopic] = useState('')
  const [language, setLanguage] = useState('')
  const [message, setMessage] = useState('')
  const [reply, setReply] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'delivered' | 'failed' | 'sent' | 'copied' | 'missing'>('idle')

  const hasPersonalDetails = findIdentifiers(message).some((match) => match.kind !== 'email')
  const languageEnglishName = languages.find((item) => item.code === language)?.english ?? ''

  const compose = () =>
    [
      `Topic: ${topic || 'Not chosen'}`,
      `Language: ${languageEnglishName || 'Not chosen'}`,
      '',
      message.trim(),
      '',
      reply.trim() ? `Reply to: ${reply.trim()}` : 'No reply needed.',
      '',
      '— Sent from the Keystone feedback form',
    ].join('\n')

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!message.trim()) {
      setStatus('missing')
      return
    }
    if (feedbackForm) {
      void deliver(feedbackForm)
      return
    }
    if (!operator.contactEmail) {
      void copy()
      return
    }
    const subject = encodeURIComponent(`Keystone feedback: ${topic || 'General'}`)
    const body = encodeURIComponent(compose())
    window.location.href = `mailto:${operator.contactEmail}?subject=${subject}&body=${body}`
    setStatus('sent')
  }

  const deliver = async (form: NonNullable<typeof feedbackForm>) => {
    setStatus('sending')
    const body = new URLSearchParams({
      [form.topic]: topic || 'Not chosen',
      [form.language]: languageEnglishName || 'Not chosen',
      [form.message]: message.trim(),
      [form.reply]: reply.trim(),
    })
    try {
      // Google Forms does not allow reading the reply from another site, so a request that
      // completes without a network error is treated as delivered.
      await fetch(form.action, { method: 'POST', mode: 'no-cors', body })
      setStatus('delivered')
      setTopic('')
      setLanguage('')
      setMessage('')
      setReply('')
    } catch {
      setStatus('failed')
    }
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(compose())
      setStatus('copied')
    } catch {
      setStatus('idle')
    }
  }

  return (
    <form className="feedback-form" onSubmit={submit} noValidate>
      <fieldset>
        <legend>{t('What is your feedback about?')}</legend>
        <div className="feedback-topics">
          {topics.map((item) => (
            <label className={topic === item ? 'active' : ''} key={item}>
              <input
                checked={topic === item}
                name={`${id}-topic`}
                onChange={() => setTopic(item)}
                type="radio"
                value={item}
              />
              <span>{t(item)}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="feedback-field">
        <span>{t('Which language? (optional)')}</span>
        <select value={language} onChange={(event) => setLanguage(event.target.value)}>
          <option value="">{t('Choose a language')}</option>
          {languages.map((item) => (
            <option key={item.code} value={item.code}>
              {languageName(item.code) === item.native ? item.native : `${item.native} — ${languageName(item.code)}`}
            </option>
          ))}
        </select>
      </label>

      <label className="feedback-field">
        <span>{t('Tell us what happened')}</span>
        <textarea
          aria-describedby={`${id}-privacy`}
          aria-invalid={status === 'missing'}
          maxLength={maxLength}
          onChange={(event) => {
            setMessage(event.target.value)
            if (status === 'missing') setStatus('idle')
          }}
          placeholder={t('For example: the clinic asked my son to interpret for me.')}
          rows={5}
          value={message}
        />
        <small className="feedback-count" dir="ltr">
          {message.length} / {maxLength}
        </small>
      </label>
      {status === 'missing' && (
        <p className="feedback-error" role="alert">
          {t('Please write a few words before sending.')}
        </p>
      )}
      <p className="feedback-privacy" id={`${id}-privacy`}>
        <Icon name="lock" size={15} />
        <span>
          {t(
            'Please do not include medical details, full names, birth dates or record numbers. Keystone does not save this form.',
          )}
        </span>
      </p>
      {hasPersonalDetails && (
        <p className="feedback-warning" role="status">
          <Icon name="warning" size={15} />
          {t('This looks like it may include personal details. Please remove them before sending.')}
        </p>
      )}

      <label className="feedback-field">
        <span>{t('How can we reply? (optional)')}</span>
        <input
          autoComplete="email"
          inputMode="email"
          onChange={(event) => setReply(event.target.value)}
          placeholder={t('Email address')}
          type="email"
          value={reply}
        />
      </label>

      <div className="feedback-actions">
        <button className="primary-action" disabled={status === 'sending'} type="submit">
          <Icon name="arrow" size={16} />
          {feedbackForm ? t('Send feedback') : operator.contactEmail ? t('Send by email') : t('Copy my message')}
        </button>
        {!feedbackForm && operator.contactEmail && (
          <button className="secondary-action" onClick={() => void copy()} type="button">
            {t('Copy instead')}
          </button>
        )}
        {feedbackFormUrl && (
          <a className="secondary-action" href={feedbackFormUrl} rel="noopener noreferrer" target="_blank">
            {t('Use the online form')} <Icon name="external" size={15} />
          </a>
        )}
      </div>

      {status === 'delivered' && (
        <p className="feedback-done" role="status">
          <Icon name="check" size={16} />
          {t('Thank you. Your feedback was sent.')}
        </p>
      )}
      {status === 'failed' && (
        <p className="feedback-error" role="alert">
          {t('We could not send your feedback. Check your internet connection and try again.')}
        </p>
      )}
      {status === 'sent' && (
        <p className="feedback-done" role="status">
          <Icon name="check" size={16} />
          {t('Your email app should open with your message. Press send there to share it with us.')}
        </p>
      )}
      {status === 'copied' && (
        <p className="feedback-done" role="status">
          <Icon name="check" size={16} />
          {operator.contactEmail
            ? t('Copied. Paste it into an email to us.')
            : t('Copied. Our feedback email will be listed on this page soon.')}
        </p>
      )}
    </form>
  )
}
