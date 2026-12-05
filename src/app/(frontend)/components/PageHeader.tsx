'use client'

import type { ReactNode } from 'react'
import { useI18n } from '../i18n/I18nProvider'
import { Icon } from './Icon'

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description: string
}) {
  return (
    <header className="page-header">
      <p>{eyebrow}</p>
      <h1>{title}</h1>
      <span>{description}</span>
    </header>
  )
}

export function ExternalLink({
  href,
  children,
  className,
}: {
  href: string
  children: ReactNode
  className?: string
}) {
  const { t } = useI18n()
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <Icon name="external" size={16} />
      <span className="sr-only"> {t('(opens in a new tab)')}</span>
    </a>
  )
}
