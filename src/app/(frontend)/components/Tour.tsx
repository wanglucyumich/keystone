'use client'

import { useEffect } from 'react'
import { useI18n } from '../i18n/I18nProvider'
import { msg } from '../i18n/msg'
import type { Page } from '../pages/types'
import { Icon, type IconName } from './Icon'
import { useDialog } from './useDialog'

export const tourStops: { icon: IconName; page: Page; eyebrow: string; title: string; copy: string }[] = [
  {
    icon: 'home',
    page: 'home',
    eyebrow: msg('Your personalized home'),
    title: msg('Everything starts here'),
    copy: msg('Your home brings together your next steps and the help that matters most to you.'),
  },
  {
    icon: 'translate',
    page: 'translate',
    eyebrow: msg('Medical Translation'),
    title: msg('Understand instructions your way'),
    copy: msg(
      'Paste medical instructions to get a plain-language version and a translation. Nothing is saved.',
    ),
  },
  {
    icon: 'care',
    page: 'care',
    eyebrow: msg('Find affordable healthcare'),
    title: msg('Explore trusted options'),
    copy: msg('Find community clinics and practical coverage resources in one clear place.'),
  },
  {
    icon: 'insurance',
    page: 'financial',
    eyebrow: msg('Paying for care'),
    title: msg('Make costs easier to navigate'),
    copy: msg('Explore bill assistance, coverage guidance, and prescription savings without judgment.'),
  },
  {
    icon: 'settings',
    page: 'settings',
    eyebrow: msg('Make Keystone yours'),
    title: msg('Your preferences stay in reach'),
    copy: msg(
      'Use Settings to change language and accessibility, delete your data, or replay this walkthrough.',
    ),
  },
]

export function Tour({
  step,
  close,
  next,
  back,
}: {
  step: number
  close: () => void
  next: () => void
  back: () => void
}) {
  const { t, dir } = useI18n()
  const stop = tourStops[step]
  const ref = useDialog<HTMLDivElement>(close)

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>(`[data-tour="${stop.page}"]`))
    const target = targets.find((item) => item.offsetParent !== null)
    target?.classList.add('tour-target')
    return () => target?.classList.remove('tour-target')
  }, [stop.page])

  return (
    <div className="tour-overlay" dir={dir}>
      <div className="tour-modal" role="dialog" aria-modal="true" aria-labelledby="tour-title" ref={ref}>
        <button className="tour-close" onClick={close} aria-label={t('Skip walkthrough')} type="button">
          <Icon name="close" />
        </button>
        <div className="tour-icon" aria-hidden="true">
          <span>
            <Icon name={stop.icon} size={24} />
          </span>
        </div>
        <div className="tour-progress">
          <span>
            {t('Step')} {step + 1} {t('of')} {tourStops.length}
          </span>
          <div aria-hidden="true">
            {tourStops.map((item, index) => (
              <i className={index <= step ? 'done' : ''} key={item.page} />
            ))}
          </div>
        </div>
        <p>{t(stop.eyebrow)}</p>
        <h2 id="tour-title">{t(stop.title)}</h2>
        <span className="tour-copy">{t(stop.copy)}</span>
        <div className="tour-actions">
          {step > 0 && (
            <button onClick={back} type="button">
              {t('Back')}
            </button>
          )}
          {step < tourStops.length - 1 ? (
            <button className="primary-action" onClick={next} type="button" data-autofocus>
              {t('Next stop')} <Icon name="arrow" size={17} />
            </button>
          ) : (
            <button className="primary-action" onClick={close} type="button" data-autofocus>
              {t('Start exploring')} <Icon name="arrow" size={17} />
            </button>
          )}
        </div>
        {step < tourStops.length - 1 && (
          <button className="skip-tour" onClick={close} type="button">
            {t('Skip walkthrough')}
          </button>
        )}
      </div>
    </div>
  )
}
