'use client'

import { useEffect, useRef, useState } from 'react'
import { useI18n } from '../i18n/I18nProvider'
import { msg } from '../i18n/msg'
import { CprArt, type ArtKind } from './CprArt'
import { Icon, type IconName } from './Icon'
import { speak, stopSpeaking, useLanguageTag, useVoiceAvailable } from './ReadAloud'
import { hasMedicalInfo, readMedicalInfo, type MedicalInfo } from '@/lib/medical-info'
import { MedicalCardScreen } from './MedicalCard'
import { useDialog } from './useDialog'

// CPR and choking steps follow the 2025 American Heart Association / American Academy of
// Pediatrics guidelines and American Red Cross lay-rescuer guidance (checked December 2026):
// - 100–120 pushes a minute, full recoil, as few pauses as possible, switch every 2 minutes.
// - Adults: at least 2 in (5 cm), not more than 2.4 in (6 cm). Children: about 2 in (5 cm).
//   Babies: about 1½ in (4 cm). Children and babies: at least one third of the chest depth.
// - 30 pushes : 2 breaths. Hands-only CPR is fine for untrained rescuers of adults; children
//   and babies should get breaths when the rescuer is willing and able.
// - Babies: two thumbs (hands around the chest) or the heel of one hand; no two-finger method.
// - Choking: alternate 5 back blows and 5 abdominal thrusts (adults and children) or
//   5 back blows and 5 chest thrusts with the heel of one hand (babies).

export type EmergencyView = 'numbers' | 'cpr' | 'choking'
type Age = 'adult' | 'child' | 'baby'

type GuideStep = {
  art?: ArtKind
  icon: IconName
  title: string
  detail: string
  /** Captions for the numbered markers in the drawing. */
  legend?: string[]
  rhythm?: boolean
  breathsOnly?: boolean
}

// The three numbers that matter most, shown above the steps. Numbers only, so they read
// the same in every language.
const keyNumbers: Record<Age, { label: string; value: string; sub: string }[]> = {
  adult: [
    { label: msg('How deep'), value: '5–6 cm', sub: '2–2.4 in' },
    { label: msg('How fast'), value: '100–120', sub: '/ min' },
    { label: msg('Breaths'), value: '30 : 2', sub: '' },
  ],
  child: [
    { label: msg('How deep'), value: '5 cm', sub: '2 in' },
    { label: msg('How fast'), value: '100–120', sub: '/ min' },
    { label: msg('Breaths'), value: '30 : 2', sub: '' },
  ],
  baby: [
    { label: msg('How deep'), value: '4 cm', sub: '1½ in' },
    { label: msg('How fast'), value: '100–120', sub: '/ min' },
    { label: msg('Breaths'), value: '30 : 2', sub: '' },
  ],
}

const checkLegend = [msg('Tap both shoulders firmly'), msg('Watch the chest for breathing')]
const callLegend = [msg('911 on speaker'), msg('AED (defibrillator)')]
const postureLegend = [msg('Your shoulders right above your hands'), msg('Arms straight, elbows locked')]
const handsLegend = [msg('Center of the chest, lower half of the breastbone'), msg('Nipple line')]
const breathLegend = [msg('Seal your mouth over theirs'), msg('Pinch the nose closed'), msg('Watch the chest rise')]
const recoveryLegend = [
  msg('Head tilted back so fluid can drain'),
  msg('Top knee bent to stop rolling'),
  msg('Hand under the cheek'),
]
const switchLegend = [msg('Switch every 2 minutes')]
const backPadLegend = [msg('Center of the chest'), msg('Center of the back')]

const cprSteps: Record<Age, GuideStep[]> = {
  adult: [
    {
      art: 'check',
      icon: 'person',
      title: msg('Check the person'),
      detail: msg(
        'Make sure the area is safe. Tap their shoulders and shout “Are you OK?” Look at the chest for no more than 10 seconds. Gasping is not normal breathing.',
      ),
      legend: checkLegend,
    },
    {
      art: 'call',
      icon: 'phone',
      title: msg('Call 911 and get an AED'),
      detail: msg(
        'Call 911 on speaker so your hands are free. Send someone for an AED (defibrillator). If you are alone, call first, then start CPR.',
      ),
      legend: callLegend,
    },
    {
      art: 'position',
      icon: 'person',
      title: msg('Get into position'),
      detail: msg(
        'Lay them on their back on a firm, flat surface. Kneel beside their chest. Move clothing out of the way if you can do it quickly.',
      ),
      legend: postureLegend,
    },
    {
      art: 'hands',
      icon: 'heart',
      title: msg('Place your hands'),
      detail: msg(
        'Put the heel of one hand on the center of the chest, on the lower half of the breastbone. Put your other hand on top and lace your fingers. Keep your fingers off the ribs.',
      ),
      legend: handsLegend,
    },
    {
      art: 'depth',
      icon: 'heart',
      title: msg('Push hard and fast'),
      detail: msg(
        'Push straight down at least 2 inches (5 cm), but not more than 2.4 inches (6 cm). Let the chest come all the way back up after every push. Count out loud.',
      ),
      legend: [msg('Push straight down with your body weight')],
      rhythm: true,
    },
    {
      art: 'airway',
      icon: 'person',
      title: msg('Open the airway'),
      detail: msg(
        'After 30 pushes, put one hand on the forehead and tilt the head back. Lift the chin with two fingers of your other hand.',
      ),
      legend: [msg('Hand on the forehead, tilt the head back'), msg('Two fingers lift the chin')],
      breathsOnly: true,
    },
    {
      art: 'breaths',
      icon: 'sparkle',
      title: msg('Give 2 breaths'),
      detail: msg(
        'Pinch the nose, seal your mouth over theirs, and blow for 1 second, just enough to see the chest rise. Give a second breath, then go straight back to pushing. If the chest does not rise, tilt the head again.',
      ),
      legend: breathLegend,
      breathsOnly: true,
    },
    {
      art: 'aed',
      icon: 'care',
      title: msg('Use the AED as soon as it arrives'),
      detail: msg(
        'Turn it on and follow its voice. Bare and dry the chest. Stick one pad below the right collarbone and the other on the left side below the armpit. Do not touch the person while it checks or shocks. Then start pushing again right away.',
      ),
      legend: [msg('Below the right collarbone'), msg('Left side, below the armpit')],
    },
    {
      art: 'continue',
      icon: 'care',
      title: msg('Keep going'),
      detail: msg(
        'If someone can help, switch every 2 minutes so the pushes stay strong, and keep pauses short. Do not stop until help takes over, the person moves or breathes normally, or you are too exhausted to go on.',
      ),
      legend: switchLegend,
    },
    {
      art: 'recovery',
      icon: 'person',
      title: msg('If they start breathing normally'),
      detail: msg(
        'Roll them onto their side. Bend the top knee, put the top hand under the cheek, and tilt the head back so fluid can drain. Stay with them and watch their breathing until help arrives.',
      ),
      legend: recoveryLegend,
    },
  ],
  child: [
    {
      art: 'check',
      icon: 'person',
      title: msg('Check the child'),
      detail: msg(
        'Make sure the area is safe. Tap the child and shout their name. Look at the chest for no more than 10 seconds. Gasping is not normal breathing.',
      ),
      legend: checkLegend,
    },
    {
      art: 'call',
      icon: 'phone',
      title: msg('Call 911 and get an AED'),
      detail: msg(
        'Shout for help and call 911 on speaker. Send someone for an AED. If you are alone with no phone, give 2 minutes of CPR first, then call 911 and get the AED.',
      ),
      legend: callLegend,
    },
    {
      art: 'position',
      icon: 'person',
      title: msg('Get into position'),
      detail: msg('Lay the child on their back on a firm, flat surface and kneel beside their chest.'),
      legend: postureLegend,
    },
    {
      art: 'hands',
      icon: 'heart',
      title: msg('Place your hand'),
      detail: msg(
        'Put the heel of one hand on the center of the chest, on the lower half of the breastbone. For a bigger child, put your other hand on top.',
      ),
      legend: handsLegend,
    },
    {
      art: 'depth',
      icon: 'heart',
      title: msg('Give 30 pushes'),
      detail: msg(
        'Push straight down about 2 inches (5 cm), about one third of the depth of the chest. Let the chest come all the way back up after every push.',
      ),
      legend: [msg('Push straight down with your body weight')],
      rhythm: true,
    },
    {
      art: 'airway',
      icon: 'person',
      title: msg('Open the airway'),
      detail: msg('Tilt the head back slightly, just past level, and lift the chin with two fingers.'),
      legend: [msg('Hand on the forehead, tilt the head back slightly'), msg('Two fingers lift the chin')],
    },
    {
      art: 'breaths',
      icon: 'sparkle',
      title: msg('Give 2 breaths'),
      detail: msg(
        'Pinch the nose, seal your mouth over the child’s mouth, and give 2 breaths of 1 second each. Watch the chest rise. Then go straight back to 30 pushes.',
      ),
      legend: breathLegend,
    },
    {
      art: 'aed',
      icon: 'care',
      title: msg('Use the AED as soon as it arrives'),
      detail: msg(
        'Turn it on and follow its voice. Use child pads if it has them; adult pads are OK if not. Put one pad in the center of the chest and one in the center of the back. Do not touch the child while it checks or shocks.',
      ),
      legend: backPadLegend,
    },
    {
      art: 'continue',
      icon: 'care',
      title: msg('Keep going'),
      detail: msg(
        'Repeat 30 pushes and 2 breaths. If someone can help, switch every 2 minutes. Do not stop until help takes over or the child moves or breathes normally.',
      ),
      legend: switchLegend,
    },
    {
      art: 'recovery',
      icon: 'person',
      title: msg('If they start breathing normally'),
      detail: msg(
        'Roll the child onto their side with the top knee bent and the head tilted back. Stay with them and watch their breathing until help arrives.',
      ),
      legend: recoveryLegend,
    },
  ],
  baby: [
    {
      art: 'check',
      icon: 'person',
      title: msg('Check the baby'),
      detail: msg(
        'Make sure the area is safe. Tap the bottom of the baby’s foot and shout. Look at the chest for no more than 10 seconds. Gasping is not normal breathing.',
      ),
      legend: [msg('Tap the bottom of the foot'), msg('Watch the chest for breathing')],
    },
    {
      art: 'call',
      icon: 'phone',
      title: msg('Call 911 and get an AED'),
      detail: msg(
        'Shout for help and call 911 on speaker. If you are alone with no phone, give 2 minutes of CPR first, then carry the baby with you to call 911.',
      ),
      legend: callLegend,
    },
    {
      art: 'position',
      icon: 'person',
      title: msg('Get into position'),
      detail: msg('Lay the baby on their back on a firm, flat surface, such as a table or the floor.'),
      legend: [msg('Your hands right above the chest'), msg('Push straight down')],
    },
    {
      art: 'hands',
      icon: 'heart',
      title: msg('Place your thumbs'),
      detail: msg(
        'Wrap both hands around the chest and put both thumbs side by side in the center of the chest, just below the nipple line. If your hands cannot reach around, use the heel of one hand. Do not use two fingers.',
      ),
      legend: [msg('Thumbs side by side, just below the nipple line'), msg('Fingers wrap around the back')],
    },
    {
      art: 'depth',
      icon: 'heart',
      title: msg('Give 30 pushes'),
      detail: msg(
        'Push straight down about 1½ inches (4 cm), about one third of the depth of the chest. Let the chest come all the way back up after every push.',
      ),
      legend: [msg('Push straight down'), msg('Chest goes down 1½ in (4 cm)')],
      rhythm: true,
    },
    {
      art: 'airway',
      icon: 'person',
      title: msg('Open the airway'),
      detail: msg(
        'Keep the head level, with the nose pointing up, and gently lift the chin. Tilting a baby’s head too far back can block the airway.',
      ),
      legend: [msg('Hand on the forehead, head stays level'), msg('One or two fingers lift the chin')],
    },
    {
      art: 'breaths',
      icon: 'sparkle',
      title: msg('Give 2 gentle breaths'),
      detail: msg(
        'Cover the baby’s mouth and nose with your mouth. Give 2 small puffs of 1 second each, just enough to make the chest rise. Then go straight back to 30 pushes.',
      ),
      legend: [msg('Cover the mouth and nose'), msg('Watch the chest rise')],
    },
    {
      art: 'aed',
      icon: 'care',
      title: msg('Use the AED as soon as it arrives'),
      detail: msg(
        'Turn it on and follow its voice. Use baby or child pads if it has them; adult pads are OK if not. Put one pad in the center of the chest and one in the center of the back.',
      ),
      legend: backPadLegend,
    },
    {
      art: 'continue',
      icon: 'care',
      title: msg('Keep going'),
      detail: msg(
        'Repeat 30 pushes and 2 breaths. If someone can help, switch every 2 minutes. Do not stop until help takes over or the baby moves or breathes normally.',
      ),
      legend: switchLegend,
    },
    {
      icon: 'person',
      title: msg('If the baby starts breathing normally'),
      detail: msg(
        'Hold the baby in your arms, face down along your forearm with the head a little lower than the body, or on their side. Keep watching their breathing until help arrives.',
      ),
    },
  ],
}

type ChokeAge = 'older' | 'baby'

const chokingSteps: Record<ChokeAge, GuideStep[]> = {
  older: [
    {
      icon: 'warning',
      title: msg('Is it severe?'),
      detail: msg(
        'If they can cough or speak, let them keep coughing. If they cannot breathe, cough or speak, or they are holding their throat, act now and have someone call 911.',
      ),
    },
    {
      art: 'back-blows',
      icon: 'person',
      title: msg('Give 5 back blows'),
      detail: msg(
        'Stand behind and to the side of them. Lean them forward and give 5 firm blows between the shoulder blades with the heel of your hand.',
      ),
      legend: [msg('Heel of the hand, between the shoulder blades')],
    },
    {
      art: 'abdominal-thrusts',
      icon: 'person',
      title: msg('Give 5 abdominal thrusts'),
      detail: msg(
        'Stand behind them and wrap your arms around their waist. Put your fist, thumb side in, just above the belly button and well below the breastbone. Grab your fist with your other hand and pull in and up sharply 5 times.',
      ),
      legend: [msg('Fist just above the belly button'), msg('Belly button')],
    },
    {
      icon: 'care',
      title: msg('Keep alternating'),
      detail: msg(
        'Repeat 5 back blows and 5 abdominal thrusts until the object comes out. If the person is pregnant or too large to reach around, push on the center of the chest instead.',
      ),
    },
    {
      icon: 'heart',
      title: msg('If they become unresponsive'),
      detail: msg(
        'Lower them to the floor, make sure 911 has been called, and start CPR. Before each set of breaths, look in the mouth and remove the object only if you can see it. Never sweep blindly with your fingers.',
      ),
    },
  ],
  baby: [
    {
      icon: 'warning',
      title: msg('Is it severe?'),
      detail: msg(
        'If the baby can cough or cry, let them keep coughing. If the baby cannot breathe, cough or cry, act now and have someone call 911.',
      ),
    },
    {
      art: 'infant-back-blows',
      icon: 'person',
      title: msg('Give 5 back blows'),
      detail: msg(
        'Sit or kneel. Lay the baby face down along your forearm with the head lower than the chest, holding the jaw (not the throat). Give 5 firm blows between the shoulder blades with the heel of your other hand.',
      ),
      legend: [
        msg('Head lower than the chest, jaw supported'),
        msg('Heel of the hand, between the shoulder blades'),
      ],
    },
    {
      art: 'infant-chest-thrusts',
      icon: 'heart',
      title: msg('Give 5 chest thrusts'),
      detail: msg(
        'Turn the baby face up on your other forearm, head lower than the chest. Put the heel of one hand in the center of the chest, just below the nipple line, and give 5 quick pushes about 1½ inches (4 cm) deep.',
      ),
      legend: [msg('Heel of one hand, just below the nipple line')],
    },
    {
      icon: 'care',
      title: msg('Keep alternating'),
      detail: msg(
        'Repeat 5 back blows and 5 chest thrusts until the object comes out or the baby becomes unresponsive.',
      ),
    },
    {
      icon: 'heart',
      title: msg('If the baby becomes unresponsive'),
      detail: msg(
        'Make sure 911 has been called and start baby CPR. Before each set of breaths, look in the mouth and remove the object only if you can see it. Never sweep blindly with your fingers.',
      ),
    },
  ],
}

const ages: { id: Age; label: string; hint: string }[] = [
  { id: 'adult', label: msg('Adult or teen'), hint: msg('Puberty and older') },
  { id: 'child', label: msg('Child'), hint: msg('1 year to puberty') },
  { id: 'baby', label: msg('Baby'), hint: msg('Under 1 year') },
]

const chokeAges: { id: ChokeAge; label: string; hint: string }[] = [
  { id: 'older', label: msg('Adult or child'), hint: msg('1 year and older') },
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

const tabs: { id: EmergencyView; label: string; icon: IconName }[] = [
  { id: 'numbers', label: msg('Phone numbers'), icon: 'phone' },
  { id: 'cpr', label: msg('CPR guide'), icon: 'heart' },
  { id: 'choking', label: msg('Choking'), icon: 'warning' },
]

export function EmergencyModal({
  onClose,
  initialView = 'numbers',
}: {
  onClose: () => void
  initialView?: EmergencyView
}) {
  const { t, dir } = useI18n()
  const [view, setView] = useState<EmergencyView>(initialView)
  const ref = useDialog<HTMLElement>(onClose)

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

          <div className="em-tabs count-3" role="tablist" aria-label={t('Emergency help')}>
            {tabs.map((tab) => (
              <button
                aria-controls="emergency-panel"
                aria-selected={view === tab.id}
                className={view === tab.id ? 'active' : ''}
                id={`tab-${tab.id}`}
                key={tab.id}
                onClick={() => setView(tab.id)}
                role="tab"
                type="button"
              >
                <Icon name={tab.icon} size={18} />
                <span>{t(tab.label)}</span>
              </button>
            ))}
          </div>

          <div aria-labelledby={`tab-${view}`} className="em-panel" id="emergency-panel" role="tabpanel">
            {view === 'numbers' && <NumbersPanel openCpr={() => setView('cpr')} />}
            {view === 'cpr' && <CprGuide />}
            {view === 'choking' && <ChokingGuide />}
          </div>
        </div>
      </section>
    </div>
  )
}

function NumbersPanel({ openCpr }: { openCpr: () => void }) {
  const { t } = useI18n()
  const [info, setInfo] = useState<MedicalInfo | null>(null)
  const [showInfo, setShowInfo] = useState(false)
  useEffect(() => {
    const saved = readMedicalInfo()
    if (hasMedicalInfo(saved)) setInfo(saved)
  }, [])
  return (
    <div className="em-numbers">
      {info && (
        <button className="em-cpr-shortcut em-medical-shortcut" onClick={() => setShowInfo(true)} type="button">
          <span aria-hidden="true">
            <Icon name="id-card" size={20} />
          </span>
          <span>
            <strong>{t('Show my medical info')}</strong>
            <small>{t('Your medicines, allergies and emergency contact, in large print for a paramedic.')}</small>
          </span>
          <Icon name="arrow" size={18} />
        </button>
      )}
      {info && showInfo && <MedicalCardScreen info={info} onClose={() => setShowInfo(false)} />}
      <p className="em-tip">
        <Icon name="globe" size={16} />
        <span>{t('Say the name of your language in English, such as “Spanish.” 911 can connect an interpreter.')}</span>
      </p>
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
      </ul>
      <p className="em-footnote">
        {t('These are United States resources. Outside the U.S., call your local emergency number.')}
      </p>
    </div>
  )
}

function AgePicker<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: { id: T; label: string; hint: string }[]
  value: T
  onChange: (value: T) => void
  label: string
}) {
  const { t } = useI18n()
  return (
    <div className={`em-age count-${options.length}`} role="radiogroup" aria-label={label}>
      {options.map((item) => (
        <button
          aria-checked={value === item.id}
          className={value === item.id ? 'active' : ''}
          key={item.id}
          onClick={() => onChange(item.id)}
          role="radio"
          type="button"
        >
          <strong>{t(item.label)}</strong>
          <small>{t(item.hint)}</small>
        </button>
      ))}
    </div>
  )
}

function StepPager({
  steps,
  index,
  onMove,
  artAge,
}: {
  steps: GuideStep[]
  index: number
  onMove: (index: number) => void
  artAge: Age
}) {
  const { t, language } = useI18n()
  const [metronome, setMetronome] = useState(false)
  useMetronome(metronome)
  const step = steps[index]
  // Optional: read each step aloud as the person moves through them, so their hands stay free.
  const tag = useLanguageTag(language)
  const canSpeak = useVoiceAvailable(tag)
  const [readSteps, setReadSteps] = useState(false)
  const spoken = `${t(step.title)}. ${(step.legend ?? []).map((item) => t(item)).join('. ')} ${t(step.detail)}`
  // iPhones only allow speech that starts from a tap, so the first step is read in the tap
  // itself; later steps are read as the person moves through them.
  const lastSpoken = useRef('')
  useEffect(() => {
    if (readSteps && lastSpoken.current !== spoken) {
      lastSpoken.current = spoken
      speak(spoken, tag)
    }
  }, [readSteps, spoken, tag])
  useEffect(() => () => stopSpeaking(), [])
  const move = (next: number) => {
    setMetronome(false)
    onMove(next)
  }

  return (
    <>
      <div className="em-progress" aria-hidden="true">
        {steps.map((_, i) => (
          <i className={i <= index ? 'done' : ''} key={i} />
        ))}
      </div>

      <div className="em-step" aria-live="polite">
        <div className="em-step-top">
          <span className="em-step-count">
            {t('Step')} {index + 1} / {steps.length}
          </span>
          {canSpeak && (
            <button
              aria-pressed={readSteps}
              className={`read-aloud small ${readSteps ? 'speaking' : ''}`}
              onClick={() => {
                if (readSteps) {
                  stopSpeaking()
                  lastSpoken.current = ''
                } else {
                  lastSpoken.current = spoken
                  speak(spoken, tag)
                }
                setReadSteps(!readSteps)
              }}
              type="button"
            >
              <Icon name={readSteps ? 'close' : 'headphones'} size={15} />
              <span>{readSteps ? t('Stop reading') : t('Read steps aloud')}</span>
            </button>
          )}
        </div>
        <h3>{t(step.title)}</h3>
        {step.art && (
          <figure className="em-figure">
            <CprArt kind={step.art} age={artAge} label={t(step.title)} />
            {step.legend && (
              <figcaption>
                <ol>
                  {step.legend.map((item) => (
                    <li key={item}>{t(item)}</li>
                  ))}
                </ol>
              </figcaption>
            )}
          </figure>
        )}
        <p>{t(step.detail)}</p>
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
    </>
  )
}

function CprGuide() {
  const { t } = useI18n()
  const [age, setAge] = useState<Age>('adult')
  const [adultBreaths, setAdultBreaths] = useState(false)
  const [stepIndex, setStepIndex] = useState(0)

  const steps = cprSteps[age].filter((step) => !(age === 'adult' && step.breathsOnly && !adultBreaths))
  const index = Math.min(stepIndex, steps.length - 1)

  return (
    <div className="em-cpr">
      <AgePicker
        label={t('Who needs CPR?')}
        onChange={(next) => {
          setAge(next)
          setStepIndex(0)
        }}
        options={ages}
        value={age}
      />

      <dl className="em-key">
        {keyNumbers[age].map((fact) => (
          <div key={fact.label}>
            <dt>{t(fact.label)}</dt>
            <dd dir="ltr">
              {fact.value}
              {fact.sub && <small>{fact.sub}</small>}
            </dd>
          </div>
        ))}
      </dl>

      {age === 'adult' ? (
        <label className="em-switch">
          <input
            checked={adultBreaths}
            onChange={(event) => {
              setAdultBreaths(event.target.checked)
              setStepIndex(0)
            }}
            type="checkbox"
          />
          <span aria-hidden="true" />
          <span>
            <strong>{t('Include rescue breaths')}</strong>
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

      <StepPager artAge={age} index={index} onMove={setStepIndex} steps={steps} />

      <p className="em-footnote">
        <Icon name="care" size={14} />
        {t('The 911 dispatcher can also coach you step by step. This guide does not replace a CPR class.')}
      </p>
    </div>
  )
}

function ChokingGuide() {
  const { t } = useI18n()
  const [age, setAge] = useState<ChokeAge>('older')
  const [stepIndex, setStepIndex] = useState(0)
  const steps = chokingSteps[age]

  return (
    <div className="em-cpr">
      <AgePicker
        label={t('Who is choking?')}
        onChange={(next) => {
          setAge(next)
          setStepIndex(0)
        }}
        options={chokeAges}
        value={age}
      />
      <StepPager
        artAge={age === 'baby' ? 'baby' : 'adult'}
        index={Math.min(stepIndex, steps.length - 1)}
        onMove={setStepIndex}
        steps={steps}
      />
      <p className="em-footnote">
        <Icon name="care" size={14} />
        {t('After choking, the person should be checked by a doctor, even if they seem fine.')}
      </p>
    </div>
  )
}
