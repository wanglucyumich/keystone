'use client'

import { useEffect, useState } from 'react'
import { useI18n } from '../i18n/I18nProvider'
import { msg } from '../i18n/msg'
import { Icon } from './Icon'
import { useDialog } from './useDialog'

const cprSteps = [
  [
    msg('Check for a response'),
    msg('Tap their shoulders and shout. If they do not respond and are not breathing normally, act now.'),
  ],
  [msg('Call 911'), msg('Put your phone on speaker. Ask someone else to get an AED if one is nearby.')],
  [
    msg('Place your hands'),
    msg(
      'Lay the person on their back. Put the heel of one hand in the center of the chest and your other hand on top.',
    ),
  ],
  [
    msg('Push hard and fast'),
    msg(
      'Keep your arms straight. Push at least 2 inches (5 cm) deep, 100 to 120 times each minute, and let the chest rise fully.',
    ),
  ],
  [
    msg('Keep going'),
    msg('Do not stop until help arrives, the person starts breathing, or an AED tells you what to do.'),
  ],
] as const

const numbers = [
  [msg('Immediate emergency'), msg('Police, fire, or ambulance'), '911', '911'],
  [msg('Mental health crisis'), msg('Suicide & Crisis Lifeline (call or text)'), '988', '988'],
  [msg('Poison Control'), msg('Help with poison or overdose'), '1-800-222-1222', '18002221222'],
  [msg('Domestic violence'), msg('National Domestic Violence Hotline'), '1-800-799-7233', '18007997233'],
  [msg('Help for a child'), msg('Childhelp hotline'), '1-800-422-4453', '18004224453'],
] as const

/** Plays a short click at 110 beats per minute to pace chest compressions. */
function useMetronome(active: boolean) {
  useEffect(() => {
    if (!active || typeof window === 'undefined') return
    const AudioContextClass =
      window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AudioContextClass) return
    const context = new AudioContextClass()
    const beat = () => {
      const oscillator = context.createOscillator()
      const gain = context.createGain()
      oscillator.frequency.value = 880
      gain.gain.setValueAtTime(0.25, context.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.08)
      oscillator.connect(gain).connect(context.destination)
      oscillator.start()
      oscillator.stop(context.currentTime + 0.09)
    }
    beat()
    const timer = window.setInterval(beat, 60_000 / 110)
    return () => {
      window.clearInterval(timer)
      void context.close()
    }
  }, [active])
}

export function EmergencyModal({ onClose }: { onClose: () => void }) {
  const { t, language, dir } = useI18n()
  const [view, setView] = useState<'numbers' | 'cpr'>('numbers')
  const [cprStep, setCprStep] = useState(0)
  const [metronome, setMetronome] = useState(false)
  const ref = useDialog<HTMLElement>(onClose)
  const asl = language === 'asl'
  useMetronome(metronome)
  const currentStep = cprSteps[cprStep]

  return (
    <div className="emergency-overlay" dir={dir}>
      <section
        className="emergency-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="emergency-title"
        ref={ref}
      >
        <header>
          <div>
            <span>
              <Icon name="phone" size={20} />
            </span>
            <div>
              <p>{t('Emergency help')}</p>
              <h2 id="emergency-title">{t('If someone is in immediate danger, call 911 now.')}</h2>
            </div>
          </div>
          <button aria-label={t('Close emergency help')} onClick={onClose} type="button">
            <Icon name="close" />
          </button>
        </header>
        <a className="call-911" href="tel:911" data-autofocus>
          <Icon name="phone" size={20} />
          {t('Call 911')}
        </a>
        <p className="interpreter-tip">
          <Icon name="globe" size={16} />
          {t('Say the name of your language in English, such as “Spanish.” 911 can connect an interpreter.')}
        </p>
        {asl && (
          <div className="emergency-asl">
            <span className="asl-access-icon" aria-hidden="true">
              <Icon name="document" size={24} />
            </span>
            <div>
              <strong>{t('Text 911 where available')}</strong>
              <small>
                {t(
                  'Many areas accept texts to 911. If texting is not available, you will get a message back; call 911 or use relay (711) instead.',
                )}
              </small>
            </div>
          </div>
        )}
        <div className="emergency-tabs" role="tablist" aria-label={t('Emergency help')}>
          <button
            aria-controls="emergency-panel"
            aria-selected={view === 'numbers'}
            className={view === 'numbers' ? 'active' : ''}
            id="tab-numbers"
            onClick={() => setView('numbers')}
            role="tab"
            type="button"
          >
            <Icon name="phone" size={17} />
            {t('Important numbers')}
          </button>
          <button
            aria-controls="emergency-panel"
            aria-selected={view === 'cpr'}
            className={view === 'cpr' ? 'active' : ''}
            id="tab-cpr"
            onClick={() => setView('cpr')}
            role="tab"
            type="button"
          >
            <Icon name="heart" size={17} />
            {t('CPR guide')}
          </button>
        </div>
        <div
          aria-labelledby={view === 'numbers' ? 'tab-numbers' : 'tab-cpr'}
          id="emergency-panel"
          role="tabpanel"
        >
          {view === 'numbers' ? (
            <div className="emergency-numbers">
              <p>
                {t('These are United States resources. Outside the U.S., call your local emergency number.')}
              </p>
              <div>
                {numbers.map(([title, description, display, phone]) => (
                  <a href={`tel:${phone}`} key={phone}>
                    <span>
                      <strong>{t(title)}</strong>
                      <small>{t(description)}</small>
                    </span>
                    <b dir="ltr">{display}</b>
                    <Icon name="phone" size={17} />
                  </a>
                ))}
                {asl && (
                  <a href="tel:711">
                    <span>
                      <strong>{t('Relay access')}</strong>
                      <small>
                        {t('Dial 711 for telecommunications relay. In an emergency, contact 911 directly.')}
                      </small>
                    </span>
                    <b dir="ltr">711</b>
                    <Icon name="phone" size={17} />
                  </a>
                )}
              </div>
            </div>
          ) : (
            <div className="cpr-guide">
              <div className="cpr-heading">
                <div>
                  <p>{t('Hands-only CPR for an adult or teen')}</p>
                  <span>
                    {t('Step')} {cprStep + 1} / {cprSteps.length}
                  </span>
                </div>
                <div className="cpr-progress" aria-hidden="true">
                  {cprSteps.map((_, index) => (
                    <i className={index <= cprStep ? 'done' : ''} key={index} />
                  ))}
                </div>
              </div>
              <div className={`cpr-visual step-${cprStep} ${metronome ? 'beating' : ''}`} aria-hidden="true">
                <div className="body-shape">
                  <span className="head-shape" />
                  <span className="shoulder-line" />
                  <span className="chest-target">
                    <Icon name={cprStep === 1 ? 'phone' : cprStep >= 2 ? 'heart' : 'person'} size={25} />
                  </span>
                  {cprStep >= 2 && (
                    <>
                      <i className="hand one" />
                      <i className="hand two" />
                    </>
                  )}
                </div>
                {cprStep === 0 && (
                  <div className="visual-label shoulder-label">
                    <b>1</b>
                    {t('Tap the shoulders')}
                  </div>
                )}
                {cprStep === 1 && (
                  <div className="visual-label phone-label">
                    <Icon name="phone" size={15} />
                    {t('Speakerphone · 911')}
                  </div>
                )}
                {cprStep === 2 && (
                  <>
                    <div className="visual-label chest-label">{t('Center of the chest')}</div>
                    <div className="visual-label hand-label">{t('Heel of the hand')}</div>
                  </>
                )}
                {cprStep === 3 && (
                  <div className="compression-cues">
                    <span>
                      <b>↓</b>
                      {t('Push 2 in / 5 cm')}
                    </span>
                    <span>
                      <Icon name="heart" size={15} />
                      {t('100–120 per minute')}
                    </span>
                  </div>
                )}
                {cprStep === 4 && (
                  <div className="continue-cues">
                    <strong>{t('Keep going')}</strong>
                    <span>
                      <Icon name="care" size={16} />
                      {t('Follow the AED prompts')}
                    </span>
                  </div>
                )}
              </div>
              <div className="cpr-instruction" aria-live="polite">
                <span>{cprStep + 1}</span>
                <div>
                  <h3>{t(currentStep[0])}</h3>
                  <p>{t(currentStep[1])}</p>
                </div>
              </div>
              {cprStep === 3 && (
                <button
                  aria-pressed={metronome}
                  className={`rhythm-button ${metronome ? 'active' : ''}`}
                  onClick={() => setMetronome(!metronome)}
                  type="button"
                >
                  <Icon name={metronome ? 'close' : 'play'} size={17} />
                  {metronome ? t('Stop rhythm') : t('Start rhythm')}
                  <small dir="ltr">110 / min</small>
                </button>
              )}
              <div className="cpr-controls">
                <button
                  disabled={cprStep === 0}
                  onClick={() => {
                    setCprStep(cprStep - 1)
                    setMetronome(false)
                  }}
                  type="button"
                >
                  {t('Back')}
                </button>
                <button
                  className="primary-action"
                  disabled={cprStep === cprSteps.length - 1}
                  onClick={() => {
                    setCprStep(cprStep + 1)
                    setMetronome(false)
                  }}
                  type="button"
                >
                  {t('Next')}
                  <Icon name="arrow" size={16} />
                </button>
              </div>
              <p className="cpr-note">
                <Icon name="care" size={15} />
                {t('This guide is educational. A 911 dispatcher can coach you in real time.')}
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
