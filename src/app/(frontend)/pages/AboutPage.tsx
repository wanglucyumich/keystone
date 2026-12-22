'use client'

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { useI18n } from '../i18n/I18nProvider'
import { msg } from '../i18n/msg'
import { Icon, type IconName } from '../components/Icon'
import { guideIds } from './guide-ids'
import type { Page } from './types'
import { accountsConfig } from '@/config/accounts'

// "About Keystone": opened from the logo. A scroll-driven story page in the spirit of a
// product page: the arch builds itself as you scroll, numbers count up, cards tilt.
// Everything respects "reduce motion": the arch is shown complete and nothing moves.

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Adds the class "in" to [data-reveal] elements as they scroll into view. */
function useReveal(root: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const items = root.current?.querySelectorAll<HTMLElement>('[data-reveal]') ?? []
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('in'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            observer.unobserve(entry.target)
          }
        }),
      { threshold: 0.2 },
    )
    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [root])
}

/** 0 → 1 as the tall arch section scrolls past its sticky frame. */
function useScrollProgress(section: React.RefObject<HTMLElement | null>) {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    if (prefersReducedMotion()) {
      setProgress(1)
      return
    }
    let frame = 0
    const update = () => {
      frame = 0
      const box = section.current?.getBoundingClientRect()
      if (!box) return
      const distance = box.height - window.innerHeight
      const value = distance > 0 ? -box.top / distance : 1
      setProgress(Math.min(1, Math.max(0, value)))
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [section])
  return progress
}

// --- The arch -------------------------------------------------------------------------------

const CENTER = { x: 200, y: 236 }
const STONES = 7
const KEY = 3
// The order stones are set: from the base up both sides, keystone last.
const order = [0, 6, 1, 5, 2, 4, 3]

const stoneLabels = [
  msg('Translate'),
  msg('Find Care'),
  msg('Health Insurance'),
  'Keystone',
  msg('Paying for Care'),
  msg('Prescription savings'),
  msg('Your rights'),
]

function point(radius: number, degrees: number) {
  const radians = (degrees * Math.PI) / 180
  return `${(CENTER.x + radius * Math.cos(radians)).toFixed(1)} ${(CENTER.y - radius * Math.sin(radians)).toFixed(1)}`
}

function stonePath(index: number) {
  const span = 180 / STONES
  const gap = 0.9
  const start = 180 - index * span - gap
  const end = 180 - (index + 1) * span + gap
  const inner = index === KEY ? 100 : 108
  const outer = index === KEY ? 182 : 166
  return `M ${point(inner, start)} L ${point(outer, start)} A ${outer} ${outer} 0 0 1 ${point(outer, end)} L ${point(inner, end)} A ${inner} ${inner} 0 0 0 ${point(inner, start)} Z`
}

const ease = (value: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, value)), 3)

function Arch({ progress }: { progress: number }) {
  const { t } = useI18n()
  const placed = (index: number) => {
    const slot = order.indexOf(index)
    // Each stone gets a slice of the scroll; the keystone's slice ends at 85%.
    const from = (slot / STONES) * 0.85
    return ease((progress - from) / (0.85 / STONES))
  }
  const complete = progress >= 0.88

  return (
    <div className={`about-arch ${complete ? 'complete' : ''}`}>
      <svg viewBox="0 0 400 270" role="img" aria-label={t('The stone that holds the arch together.')}>
        <defs>
          <linearGradient id="about-key" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5b9c9b" />
            <stop offset="1" stopColor="#2e6e6d" />
          </linearGradient>
          <radialGradient id="about-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#9fd4d1" stopOpacity="0.55" />
            <stop offset="1" stopColor="#9fd4d1" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle className="about-arch-glow" cx={CENTER.x} cy={68} r={110} fill="url(#about-glow)" />
        {/* footings */}
        <rect x={20} y={236} width={104} height={26} rx={6} className="about-footing" />
        <rect x={276} y={236} width={104} height={26} rx={6} className="about-footing" />
        {Array.from({ length: STONES }, (_, index) => {
          const amount = placed(index)
          const isKey = index === KEY
          const lift = isKey ? -150 * (1 - amount) : 70 * (1 - amount)
          return (
            <g
              key={index}
              style={{ transform: `translateY(${lift.toFixed(1)}px)`, opacity: isKey ? amount : 0.15 + 0.85 * amount }}
            >
              <path d={stonePath(index)} className={isKey ? 'about-keystone' : 'about-stone'} />
              {isKey && (
                <g transform={`translate(${CENTER.x - 11} ${CENTER.y - 168})`} aria-hidden="true">
                  <circle cx={11} cy={11} r={3.4} fill="white" />
                  <path d="M17.6 2.4A10.6 10.6 0 1 0 21.8 13.3" fill="none" stroke="white" strokeWidth={2.6} strokeLinecap="round" />
                </g>
              )}
            </g>
          )
        })}
        {/* the weight the finished arch can carry */}
        <g className="about-load" aria-hidden="true">
          <path d="M200 6 L200 34" />
          <path d="M190 24 L200 36 L210 24" />
        </g>
      </svg>
      <ol className="about-arch-legend">
        {stoneLabels.map((label, index) => (
          <li className={`${placed(index) > 0.95 ? 'on' : ''} ${index === KEY ? 'key' : ''}`} key={label}>
            {index === KEY ? <span translate="no">Keystone</span> : t(label)}
          </li>
        ))}
      </ol>
    </div>
  )
}

// --- Numbers that count up ------------------------------------------------------------------

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState(0)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      setValue(to)
      return
    }
    let frame = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const tick = (now: number) => {
        const amount = ease((now - start) / 1100)
        setValue(Math.round(to * amount))
        if (amount < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    })
    observer.observe(node)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [to])
  return (
    <span ref={ref} dir="ltr">
      {value}
    </span>
  )
}

// --- Feature cards --------------------------------------------------------------------------

const features: { page: Page; icon: IconName; title: string; text: string; tone: string }[] = [
  {
    page: 'translate',
    icon: 'translate',
    title: msg('Translate'),
    text: msg('Turn medical language into clear steps in your language'),
    tone: 'teal',
  },
  { page: 'care', icon: 'care', title: msg('Find Care'), text: msg('Affordable care, closer to home'), tone: 'blue' },
  {
    page: 'coverage',
    icon: 'insurance',
    title: msg('Health Insurance'),
    text: msg('Find health coverage that fits your life'),
    tone: 'sky',
  },
  { page: 'financial', icon: 'bill', title: msg('Paying for Care'), text: msg('Ways to lower what you pay'), tone: 'warm' },
  {
    page: 'language-help',
    icon: 'globe',
    title: msg('Language help'),
    text: msg('You have the right to a free interpreter'),
    tone: 'sage',
  },
]

function tilt(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse' || prefersReducedMotion()) return
  const box = event.currentTarget.getBoundingClientRect()
  const x = (event.clientX - box.left) / box.width - 0.5
  const y = (event.clientY - box.top) / box.height - 0.5
  event.currentTarget.style.setProperty('--rx', `${(-y * 6).toFixed(2)}deg`)
  event.currentTarget.style.setProperty('--ry', `${(x * 8).toFixed(2)}deg`)
}

function untilt(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.setProperty('--rx', '0deg')
  event.currentTarget.style.setProperty('--ry', '0deg')
}

function FeatureCarousel({ go }: { go: (page: Page) => void }) {
  const { t, dir } = useI18n()
  const track = useRef<HTMLDivElement>(null)
  const move = (direction: 1 | -1) => {
    const node = track.current
    if (!node) return
    const step = node.clientWidth * 0.8 * direction * (dir === 'rtl' ? -1 : 1)
    node.scrollBy({ left: step, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }
  return (
    <div className="about-carousel">
      <div className="about-carousel-track" ref={track}>
        {features.map((feature) => (
          <button
            className={`about-feature tone-${feature.tone}`}
            key={feature.page}
            onClick={() => go(feature.page)}
            onPointerLeave={untilt}
            onPointerMove={tilt}
            type="button"
          >
            <span className="about-feature-icon" aria-hidden="true">
              <Icon name={feature.icon} size={26} />
            </span>
            <strong>{t(feature.title)}</strong>
            <span>{t(feature.text)}</span>
            <span className="about-feature-more">
              {t('Learn more')} <Icon name="arrow" size={15} />
            </span>
          </button>
        ))}
      </div>
      <div className="about-carousel-controls">
        <button aria-label={t('Back')} onClick={() => move(-1)} type="button">
          <Icon name="arrow" size={18} />
        </button>
        <button aria-label={t('Next')} onClick={() => move(1)} type="button">
          <Icon name="arrow" size={18} />
        </button>
      </div>
    </div>
  )
}

// --- The page -------------------------------------------------------------------------------

/** The founder's sign-off under the story. Hidden for now. */
const SHOW_FOUNDER_NOTE = false

export function AboutPage({ go }: { go: (page: Page) => void }) {
  const { t } = useI18n()
  const root = useRef<HTMLDivElement>(null)
  const archSection = useRef<HTMLElement>(null)
  const progress = useScrollProgress(archSection)
  useReveal(root)

  const stats: { value: number; label: string }[] = [
    { value: 15, label: msg('Languages') },
    { value: guideIds.length, label: msg('Step-by-step guides') },
    // With accounts switched on, a free account is needed after a few translations.
    accountsConfig ? { value: 0, label: msg('Cost to use Keystone') } : { value: 0, label: msg('Accounts needed') },
    { value: 0, label: msg('Ads, trackers, or data sold') },
  ]

  const beliefs: { icon: IconName; title: string; text: string }[] = [
    {
      icon: 'heart',
      title: msg('No judgment. No assumptions.'),
      text: msg('Everyone deserves clear answers, whatever their language, income, or immigration status.'),
    },
    { icon: 'lock', title: msg('Your information stays on this device'), text: msg('Nothing you translate is saved') },
    {
      icon: 'person',
      title: msg('Keystone is built to be usable by everyone'),
      text: msg('Larger text, higher contrast, and screen reader support.'),
    },
    {
      icon: 'sparkle',
      title: msg('Free to use'),
      text: accountsConfig ? msg('No ads and no cost. Accounts are free.') : msg('No sign-up, no ads, and no cost.'),
    },
  ]

  const rebuild = () => {
    const node = archSection.current
    if (!node) return
    window.scrollTo({ top: window.scrollY + node.getBoundingClientRect().top - 20, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }

  return (
    <div className="about" ref={root}>
      <section className="about-hero">
        <div className="about-hero-orbit" aria-hidden="true">
          <svg viewBox="0 0 44 44">
            <circle cx="21.5" cy="21.5" r="5.25" />
            <path d="M31.5 8.4A16.5 16.5 0 1 0 38.1 25.5" />
          </svg>
        </div>
        <p className="about-eyebrow">{t('About Keystone')}</p>
        <h1>{t('The stone that holds the arch together.')}</h1>
        <p className="about-lede">
          {t('Keystone helps people understand their care, find affordable help, and feel confident, in their own language.')}
        </p>
        <span className="about-scroll-cue" aria-hidden="true">
          {t('Scroll to explore')}
          <i />
        </span>
      </section>

      <section className="about-arch-section" ref={archSection} aria-labelledby="about-name">
        <div className="about-arch-sticky">
          <div className="about-arch-copy">
            <p className="about-eyebrow">{t('The name')}</p>
            <h2 id="about-name">
              {t('In an arch, every stone leans on the others. The keystone is the last stone set at the very top.')}
            </h2>
            <p className={progress >= 0.88 ? 'about-payoff on' : 'about-payoff'}>
              {t('Once it is in place, the whole arch can carry weight.')}
            </p>
            <p>
              {t(
                'Health care works the same way. Language, insurance, costs, medicine, and your rights all depend on each other. Keystone is the piece that helps them hold together for you.',
              )}
            </p>
            <button className="about-link" onClick={rebuild} type="button">
              <Icon name="sparkle" size={15} /> {t('Build the arch again')}
            </button>
          </div>
          <Arch progress={progress} />
        </div>
      </section>

      <section className="about-story">
        <p className="about-eyebrow" data-reveal>
          {t('Our story')}
        </p>
        <h2 data-reveal>{t('It started on the ambulance.')}</h2>
        <div className="about-story-grid">
          <p data-reveal>
            {t(
              'As an EMT, the question I was asked most often was “How much is this going to cost me?” In moments when patients should have been focused on their health, many were worried about whether they could afford the care they needed. I also cared for patients whose first language was not English and witnessed how the fear of not being understood made an already vulnerable moment even more difficult.',
            )}
          </p>
          <p data-reveal>
            {t(
              'Often, these two barriers went hand in hand. Those personal interactions became the foundation for Keystone, built on the belief that no one should have to question whether they can afford the care they need or whether their concerns will be understood. Everyone deserves access to quality, affordable healthcare in their own language.',
            )}
          </p>
        </div>
        {/* Founder sign-off, hidden for now. Set SHOW_FOUNDER_NOTE to true to bring it back. */}
        {SHOW_FOUNDER_NOTE && (
          <p className="about-story-sign" data-reveal>
            — {t("A note from Keystone's founder")}
          </p>
        )}
      </section>

      <section className="about-stats" aria-label={t('Keystone by the numbers')}>
        <h2 data-reveal>
          {t('Keystone by the numbers')}
        </h2>
        <dl>
          {stats.map((stat) => (
            <div data-reveal key={stat.label}>
              <dt>{t(stat.label)}</dt>
              <dd>
                <CountUp to={stat.value} />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="about-features">
        <h2 data-reveal>{t('What Keystone does')}</h2>
        <FeatureCarousel go={go} />
      </section>

      <section className="about-beliefs">
        <h2 data-reveal>{t('What we believe')}</h2>
        <div className="about-belief-grid">
          {beliefs.map((belief, index) => (
            <article data-reveal key={belief.title} style={{ '--delay': `${index * 90}ms` } as CSSProperties}>
              <span aria-hidden="true">
                <Icon name={belief.icon} size={22} />
              </span>
              <h3>{t(belief.title)}</h3>
              <p>{t(belief.text)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-cta" data-reveal>
        <h2>{t('Start where you are.')}</h2>
        <div>
          <button className="primary-action" onClick={() => go('home')} type="button">
            {t('Get Started')} <Icon name="arrow" size={16} />
          </button>
          <button className="secondary-action" onClick={() => go('language-help')} type="button">
            {t('Share feedback')}
          </button>
        </div>
      </section>
    </div>
  )
}
