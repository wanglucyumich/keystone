'use client'

import { useEffect, useState } from 'react'
import { useI18n } from '../i18n/I18nProvider'
import { msg } from '../i18n/msg'
import { Icon, type IconName } from './Icon'
import { useDialog } from './useDialog'

// CPR steps follow the 2025 American Heart Association / American Academy of Pediatrics
// guidelines and American Red Cross lay-rescuer guidance (checked December 2026):
// 100–120 pushes a minute; adults and children about 2 in (5 cm), babies about 1½ in (4 cm);
// 30 pushes then 2 breaths for children and babies; babies get two thumbs or the heel of
// one hand (the two-finger method is no longer recommended).

export type EmergencyView = 'numbers' | 'cpr'
type Age = 'adult' | 'child' | 'baby'

type CprStep = { icon: IconName; title: string; detail: string; cues?: string[]; rhythm?: boolean }

const checkAdult: CprStep = {
  icon: 'person',
  title: msg('Check for a response'),
  detail: msg('Tap their shoulders and shout. If they do not respond and are not breathing normally, start CPR now.'),
}
const callAdult: CprStep = {
  icon: 'phone',
  title: msg('Call 911'),
  detail: msg('Put the phone on speaker next to you. Ask someone to bring an AED (defibrillator) if one is nearby.'),
}
const callChild: CprStep = {
  icon: 'phone',
  title: msg('Call 911'),
  detail: msg(
    'Shout for help and call 911 on speaker. If you are alone with no phone, give 2 minutes of CPR first, then go call 911 and get an AED.',
  ),
}

const cprSteps: Record<Age, { hands: CprStep[]; breaths: CprStep[]; tail: CprStep[] }> = {
  adult: {
    hands: [
      checkAdult,
      callAdult,
      {
        icon: 'heart',
        title: msg('Place your hands'),
        detail: msg(
          'Lay the person on their back on a firm surface. Put the heel of one hand in the center of the chest and your other hand on top.',
        ),
      },
      {
        icon: 'heart',
        title: msg('Push hard and fast'),
        detail: msg('Keep your arms straight. Push down at least 2 inches, then let the chest rise all the way.'),
        cues: [msg('2 in / 5 cm deep'), msg('100–120 a minute')],
        rhythm: true,
      },
    ],
    breaths: [
      {
        icon: 'sparkle',
        title: msg('Give 2 breaths (only if trained)'),
        detail: msg(
          'After every 30 pushes: tilt the head back and lift the chin. Pinch the nose, seal your mouth over theirs, and give 2 breaths of 1 second each, just enough to make the chest rise. Then push again.',
        ),
        cues: [msg('30 pushes : 2 breaths')],
      },
    ],
    tail: [
      {
        icon: 'care',
        title: msg('Keep going'),
        detail: msg(
          'Do not stop until help takes over, the person starts breathing, or an AED tells you what to do. If you are not trained, pushing alone is enough.',
        ),
      },
    ],
  },
  child: {
    hands: [
      {
        icon: 'person',
        title: msg('Check for a response'),
        detail: msg('Tap the child and shout their name. If they do not respond and are not breathing normally, start CPR.'),
      },
      callChild,
      {
        icon: 'heart',
        title: msg('Place your hand'),
        detail: msg(
          'Lay the child on their back on a firm surface. Put the heel of one hand in the center of the chest. For a bigger child, use two hands.',
        ),
      },
      {
        icon: 'heart',
        title: msg('Give 30 pushes'),
        detail: msg('Push down about 2 inches, about one third of the chest, then let it rise all the way.'),
        cues: [msg('2 in / 5 cm deep'), msg('100–120 a minute')],
        rhythm: true,
      },
    ],
    breaths: [
      {
        icon: 'sparkle',
        title: msg('Give 2 breaths'),
        detail: msg(
          'Tilt the head back slightly and lift the chin. Pinch the nose, seal your mouth over the child’s mouth, and give 2 breaths of 1 second each. Watch the chest rise.',
        ),
        cues: [msg('30 pushes : 2 breaths')],
      },
    ],
    tail: [
      {
        icon: 'care',
        title: msg('Keep going'),
        detail: msg(
          'Repeat 30 pushes and 2 breaths until help takes over, the child starts breathing, or an AED is ready. Use child pads if the AED has them.',
        ),
      },
    ],
  },
  baby: {
    hands: [
      {
        icon: 'person',
        title: msg('Check for a response'),
        detail: msg('Tap the bottom of the baby’s foot and shout. If the baby does not respond and is not breathing normally, start CPR.'),
      },
      callChild,
      {
        icon: 'heart',
        title: msg('Place your thumbs'),
        detail: msg(
          'Lay the baby on their back on a firm, flat surface. Wrap your hands around the chest and put both thumbs in the center, just below the nipple line. If your hands do not fit around, use the heel of one hand.',
        ),
      },
      {
        icon: 'heart',
        title: msg('Give 30 pushes'),
        detail: msg('Push down about 1½ inches, about one third of the chest, then let it rise all the way.'),
        cues: [msg('1½ in / 4 cm deep'), msg('100–120 a minute')],
        rhythm: true,
      },
    ],
    breaths: [
      {
        icon: 'sparkle',
        title: msg('Give 2 gentle breaths'),
        detail: msg(
          'Tilt the head back only a little and lift the chin. Cover the baby’s mouth and nose with your mouth and give 2 small puffs of 1 second each, just enough to make the chest rise.',
        ),
        cues: [msg('30 pushes : 2 breaths')],
      },
    ],
    tail: [
      {
        icon: 'care',
        title: msg('Keep going'),
        detail: msg(
          'Repeat 30 pushes and 2 breaths until help takes over, the baby starts breathing, or an AED is ready. Use baby or child pads if the AED has them.',
        ),
      },
    ],
  },
}

const ages: { id: Age; label: string; hint: string }[] = [
  { id: 'adult', label: msg('Adult or teen'), hint: msg('Puberty and older') },
  { id: 'child', label: msg('Child'), hint: msg('1 year to puberty') },
  { id: 'baby', label: msg('Baby'), hint: msg('Under 1 year') },
]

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

export function EmergencyModal({
  onClose,
  initialView = 'numbers',
}: {
  onClose: () => void
  initialView?: EmergencyView
}) {
  const { t, language, dir } = useI18n()
  const [view, setView] = useState<EmergencyView>(initialView)
  const ref = useDialog<HTMLElement>(onClose)
  const asl = language === 'asl'

  return (
    <div className="em-overlay" dir={dir}>
      <section className="em-dialog" role="dialog" aria-modal="true" aria-labelledby="emergency-title" ref={ref}>
        <header className="em-header">
          <span className="em-header-icon" aria-hidden="true">
            <Icon name="phone" size={20} />
          </span>
          <div>
            <p>{t('Emergency help')}</p>
            <h2 id="emergency-title">{t('If someone is in immediate danger, call 911 now.')}</h2>
          </div>
          <button aria-label={t('Close emergency help')} className="em-close" onClick={onClose} type="button">
            <Icon name="close" />
          </button>
        </header>

        <div className="em-body">
          <a className="em-call" href="tel:911" data-autofocus>
            <Icon name="phone" size={20} />
            {t('Call 911')}
          </a>

          <div className="em-tabs" role="tablist" aria-label={t('Emergency help')}>
            <button
              aria-controls="emergency-panel"
              aria-selected={view === 'numbers'}
              className={view === 'numbers' ? 'active' : ''}
              id="tab-numbers"
              onClick={() => setView('numbers')}
              role="tab"
              type="button"
            >
              <Icon name="phone" size={18} />
              <span>{t('Phone numbers')}</span>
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
              <Icon name="heart" size={18} />
              <span>{t('CPR guide')}</span>
            </button>
          </div>

          <div
            aria-labelledby={view === 'numbers' ? 'tab-numbers' : 'tab-cpr'}
            className="em-panel"
            id="emergency-panel"
            role="tabpanel"
          >
            {view === 'numbers' ? (
              <NumbersPanel asl={asl} openCpr={() => setView('cpr')} />
            ) : (
              <CprGuide />
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

function NumbersPanel({ asl, openCpr }: { asl: boolean; openCpr: () => void }) {
  const { t } = useI18n()
  return (
    <div className="em-numbers">
      <p className="em-tip">
        <Icon name="globe" size={16} />
        <span>{t('Say the name of your language in English, such as “Spanish.” 911 can connect an interpreter.')}</span>
      </p>
      {asl && (
        <p className="em-tip">
          <Icon name="document" size={16} />
          <span>
            <strong>{t('Text 911 where available')}</strong>{' '}
            {t(
              'Many areas accept texts to 911. If texting is not available, you will get a message back; call 911 or use relay (711) instead.',
            )}
          </span>
        </p>
      )}
      <button className="em-cpr-shortcut" onClick={openCpr} type="button">
        <span aria-hidden="true">
          <Icon name="heart" size={20} />
        </span>
        <span>
          <strong>{t('Someone is not breathing?')}</strong>
          <small>{t('Open the step-by-step CPR guide for adults, children and babies.')}</small>
        </span>
        <Icon name="arrow" size={18} />
      </button>
      <ul className="em-number-list">
        {numbers.map(([title, description, display, phone]) => (
          <li key={phone}>
            <a href={`tel:${phone}`}>
              <span className="em-number-text">
                <strong>{t(title)}</strong>
                <small>{t(description)}</small>
              </span>
              <span className="em-number-dial">
                <b dir="ltr">{display}</b>
                <Icon name="phone" size={16} />
              </span>
            </a>
          </li>
        ))}
        {asl && (
          <li>
            <a href="tel:711">
              <span className="em-number-text">
                <strong>{t('Relay access')}</strong>
                <small>{t('Dial 711 for telecommunications relay. In an emergency, contact 911 directly.')}</small>
              </span>
              <span className="em-number-dial">
                <b dir="ltr">711</b>
                <Icon name="phone" size={16} />
              </span>
            </a>
          </li>
        )}
      </ul>
      <p className="em-footnote">
        {t('These are United States resources. Outside the U.S., call your local emergency number.')}
      </p>
    </div>
  )
}

function CprGuide() {
  const { t } = useI18n()
  const [age, setAge] = useState<Age>('adult')
  const [adultBreaths, setAdultBreaths] = useState(false)
  const [stepIndex, setStepIndex] = useState(0)
  const [metronome, setMetronome] = useState(false)
  useMetronome(metronome)

  const plan = cprSteps[age]
  const withBreaths = age !== 'adult' || adultBreaths
  const steps = [...plan.hands, ...(withBreaths ? plan.breaths : []), ...plan.tail]
  const index = Math.min(stepIndex, steps.length - 1)
  const step = steps[index]

  const chooseAge = (next: Age) => {
    setAge(next)
    setStepIndex(0)
    setMetronome(false)
  }
  const move = (next: number) => {
    setStepIndex(next)
    setMetronome(false)
  }

  return (
    <div className="em-cpr">
      <div className="em-age" role="radiogroup" aria-label={t('Who needs CPR?')}>
        {ages.map((item) => (
          <button
            aria-checked={age === item.id}
            className={age === item.id ? 'active' : ''}
            key={item.id}
            onClick={() => chooseAge(item.id)}
            role="radio"
            type="button"
          >
            <strong>{t(item.label)}</strong>
            <small>{t(item.hint)}</small>
          </button>
        ))}
      </div>

      {age === 'adult' ? (
        <label className="em-switch">
          <input
            checked={adultBreaths}
            onChange={(event) => {
              setAdultBreaths(event.target.checked)
              setStepIndex(Math.min(stepIndex, 3))
            }}
            type="checkbox"
          />
          <span aria-hidden="true" />
          <span>
            <strong>{t('Include rescue breaths')}</strong>
            <small>{t('Only if you are trained. Hands-only CPR works well for adults.')}</small>
          </span>
        </label>
      ) : (
        <p className="em-tip">
          <Icon name="sparkle" size={16} />
          <span>
            {t(
              'Children and babies need breaths as well as pushes. If you cannot give breaths, keep pushing without stopping.',
            )}
          </span>
        </p>
      )}

      <div className="em-progress" aria-hidden="true">
        {steps.map((_, i) => (
          <i className={i <= index ? 'done' : ''} key={i} />
        ))}
      </div>

      <div className="em-step" aria-live="polite">
        <div className="em-step-top">
          <span className="em-step-number">{index + 1}</span>
          <span className="em-step-count">
            {t('Step')} {index + 1} / {steps.length}
          </span>
          <span className="em-step-icon" aria-hidden="true">
            <Icon name={step.icon} size={20} />
          </span>
        </div>
        <h3>{t(step.title)}</h3>
        <p>{t(step.detail)}</p>
        {step.cues && (
          <div className="em-cues">
            {step.cues.map((cue) => (
              <span key={cue}>{t(cue)}</span>
            ))}
          </div>
        )}
        {step.rhythm && (
          <button
            aria-pressed={metronome}
            className={`em-rhythm ${metronome ? 'active' : ''}`}
            onClick={() => setMetronome(!metronome)}
            type="button"
          >
            <Icon name={metronome ? 'close' : 'play'} size={17} />
            <span>{metronome ? t('Stop the beat') : t('Play a beat to push to')}</span>
            <small dir="ltr">110 / min</small>
          </button>
        )}
      </div>

      <div className="em-controls">
        <button className="em-back" disabled={index === 0} onClick={() => move(index - 1)} type="button">
          <Icon name="arrow" size={16} />
          {t('Back')}
        </button>
        <button
          className="primary-action em-next"
          disabled={index === steps.length - 1}
          onClick={() => move(index + 1)}
          type="button"
        >
          {t('Next')}
          <Icon name="arrow" size={16} />
        </button>
      </div>

      <p className="em-footnote">
        <Icon name="care" size={14} />
        {t('The 911 dispatcher can also coach you step by step. This guide does not replace a CPR class.')}
      </p>
    </div>
  )
}
