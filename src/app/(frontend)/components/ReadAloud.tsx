'use client'

import { useEffect, useRef, useState } from 'react'
import { getLanguage, isLanguageCode } from '@/lib/languages'
import { useI18n } from '../i18n/I18nProvider'
import { Icon } from './Icon'

// Reads text aloud with the voice already on the person's device. Free, offline and private:
// nothing is sent anywhere. The button only appears when the device has a voice for the language.

function voiceFor(bcp47: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return undefined
  const lang = bcp47.toLowerCase()
  const prefix = lang.split('-')[0]
  const voices = window.speechSynthesis.getVoices()
  const normalise = (value: string) => value.toLowerCase().replace('_', '-')
  return (
    voices.find((voice) => normalise(voice.lang) === lang) ??
    voices.find((voice) => normalise(voice.lang).startsWith(prefix))
  )
}

/** True when this device can read the language aloud. */
export function useVoiceAvailable(bcp47: string) {
  const [available, setAvailable] = useState(false)
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
    const check = () => setAvailable(Boolean(voiceFor(bcp47)))
    check()
    window.speechSynthesis.addEventListener('voiceschanged', check)
    return () => window.speechSynthesis.removeEventListener('voiceschanged', check)
  }, [bcp47])
  return available
}

/** Splits text into short pieces: some browsers stop reading long passages part-way. */
function chunks(text: string) {
  // No look-behind in this pattern: older iPhones cannot read it.
  const sentences = (text.replace(/\s+/g, ' ').match(/[^.!?。！？।؟]+[.!?。！？।؟]*/g) ?? [])
    .map((part) => part.trim())
    .filter(Boolean)
  const out: string[] = []
  for (const sentence of sentences) {
    if (sentence.length <= 220) out.push(sentence)
    else out.push(...(sentence.match(/.{1,220}(\s|$)/g) ?? [sentence]))
  }
  return out
}

/** Speaks text; resolves when finished or stopped. */
export function speak(text: string, bcp47: string, onEnd?: () => void) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
  const synth = window.speechSynthesis
  synth.cancel()
  const voice = voiceFor(bcp47)
  const parts = chunks(text)
  parts.forEach((part, index) => {
    const utterance = new SpeechSynthesisUtterance(part)
    utterance.lang = voice?.lang ?? bcp47
    if (voice) utterance.voice = voice
    utterance.rate = 0.9
    if (index === parts.length - 1 && onEnd) {
      utterance.onend = onEnd
      utterance.onerror = onEnd
    }
    synth.speak(utterance)
  })
}

export function stopSpeaking() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel()
}

/**
 * A quiet "Listen" button. getText is called when pressed, so it reads what is on screen.
 * Pressing it again stops. Leaving the page stops it too.
 */
export function ReadAloud({ getText, className = '' }: { getText: () => string; className?: string }) {
  const { t, language } = useI18n()
  const bcp47 = useLanguageTag(language)
  const available = useVoiceAvailable(bcp47)
  const [speaking, setSpeaking] = useState(false)
  const active = useRef(false)

  useEffect(
    () => () => {
      if (active.current) stopSpeaking()
    },
    [],
  )

  if (!available) return null
  return (
    <button
      aria-pressed={speaking}
      className={`read-aloud ${speaking ? 'speaking' : ''} ${className}`}
      onClick={() => {
        if (speaking) {
          active.current = false
          stopSpeaking()
          setSpeaking(false)
          return
        }
        active.current = true
        setSpeaking(true)
        speak(getText(), bcp47, () => {
          active.current = false
          setSpeaking(false)
        })
      }}
      type="button"
    >
      <Icon name={speaking ? 'close' : 'headphones'} size={17} />
      <span>{speaking ? t('Stop reading') : t('Read this page aloud')}</span>
    </button>
  )
}

/** The interface language's full tag, such as "es-US". */
export function useLanguageTag(code: string) {
  return isLanguageCode(code) ? getLanguage(code).bcp47 : 'en-US'
}
