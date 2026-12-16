import type { ReactNode } from 'react'

export type IconName =
  | 'arrow'
  | 'bill'
  | 'calendar'
  | 'camera'
  | 'care'
  | 'check'
  | 'chevron'
  | 'close'
  | 'document'
  | 'external'
  | 'globe'
  | 'headphones'
  | 'heart'
  | 'home'
  | 'insurance'
  | 'id-card'
  | 'lock'
  | 'person'
  | 'pill'
  | 'phone'
  | 'play'
  | 'printer'
  | 'scale'
  | 'settings'
  | 'share'
  | 'sparkle'
  | 'text-size'
  | 'translate'
  | 'trash'
  | 'warning'

const paths: Record<IconName, ReactNode> = {
  arrow: (
    <>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  bill: (
    <>
      <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" />
      <path d="M9 8h6M9 12h6M9 16h3" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4M8 14h2M14 14h2M8 17h2" />
    </>
  ),
  camera: (
    <>
      <path d="M4 8a2 2 0 0 1 2-2h2l1.5-2h5L16 6h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8Z" />
      <circle cx="12" cy="13" r="3.5" />
    </>
  ),
  care: (
    <>
      <path d="M12 21s7-3.3 7-9.2V5.5L12 3 5 5.5v6.3C5 17.7 12 21 12 21Z" />
      <path d="M9 12h6M12 9v6" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  chevron: <path d="m9 18 6-6-6-6" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  document: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16h14a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6M8 13h8M8 17h5" />
    </>
  ),
  external: (
    <>
      <path d="M14 4h6v6M20 4l-9 9" />
      <path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
    </>
  ),
  headphones: (
    <>
      <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
      <path d="M4 14h3v6H5a1 1 0 0 1-1-1v-5ZM20 14h-3v6h2a1 1 0 0 0 1-1v-5Z" />
    </>
  ),
  heart: (
    <path d="M20.8 4.8a5.4 5.4 0 0 0-7.7 0L12 5.9l-1.1-1.1a5.4 5.4 0 0 0-7.7 7.7l1.1 1.1L12 21l7.7-7.4 1.1-1.1a5.4 5.4 0 0 0 0-7.7Z" />
  ),
  home: (
    <>
      <path d="m3 11 9-8 9 8" />
      <path d="M5 10v11h14V10M9 21v-6h6v6" />
    </>
  ),
  insurance: (
    <>
      <path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10Z" />
      <path d="m9 12 2 2 4-5" />
    </>
  ),
  'id-card': (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M7 10h2M8 9v2M13 9h5M13 12h5M7 15h11" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="10" width="14" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </>
  ),
  person: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 21a7.5 7.5 0 0 1 15 0" />
    </>
  ),
  pill: (
    <>
      <path d="m10.5 5.5-5 5a4.2 4.2 0 0 0 6 6l5-5a4.2 4.2 0 0 0-6-6Z" />
      <path d="m8.5 13.5 6-6" />
    </>
  ),
  phone: (
    <path d="M21 16.4v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 1.1 3.7 2 2 0 0 1 3.1 1.5h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L7 9.5a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" />
  ),
  play: <path d="m9 7 8 5-8 5V7Z" />,
  scale: (
    <>
      <path d="M12 3v18M7 21h10M5 7h14" />
      <path d="m5 7-3 6a3 3 0 0 0 6 0L5 7ZM19 7l-3 6a3 3 0 0 0 6 0l-3-6Z" />
    </>
  ),
  printer: (
    <>
      <path d="M7 9V3h10v6" />
      <path d="M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2" />
      <path d="M7 14h10v7H7z" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19 12a7 7 0 0 0-.1-1l2-1.6-2-3.4-2.5 1a7 7 0 0 0-1.8-1L14.2 3h-4.4l-.4 3a7 7 0 0 0-1.8 1L5.1 6 3 9.4 5.1 11a7 7 0 0 0 0 2L3 14.6 5.1 18l2.5-1a7 7 0 0 0 1.8 1l.4 3h4.4l.4-3a7 7 0 0 0 1.8-1l2.5 1 2.1-3.4-2.1-1.6a7 7 0 0 0 .1-1Z" />
    </>
  ),
  share: (
    <>
      <path d="M12 3v12M8 7l4-4 4 4" />
      <path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" />
    </>
  ),
  sparkle: (
    <>
      <path d="M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7Z" />
      <path d="M19 16c.2 1.7.9 2.3 2.5 2.5-1.6.2-2.3.9-2.5 2.5-.2-1.6-.9-2.3-2.5-2.5 1.6-.2 2.3-.9 2.5-2.5Z" />
    </>
  ),
  'text-size': (
    <>
      <path d="m3 19 5-13 5 13M4.8 14.5h6.4" />
      <path d="m14 19 3.5-9 3.5 9M15.2 16h4.6" />
    </>
  ),
  translate: (
    <>
      <path d="M4 5h10M9 3v2M6 8c1.5 3 3.5 5 7 7M12 8c-1.5 3.5-4.5 6-8 8" />
      <path d="m15 13 3 8M21 21l-3-8M16 18h4" />
    </>
  ),
  trash: (
    <>
      <path d="M4 7h16M10 11v6M14 11v6" />
      <path d="M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13M9 7V4h6v3" />
    </>
  ),
  warning: (
    <>
      <path d="M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
      <path d="M12 9v4M12 17h.01" />
    </>
  ),
}

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg aria-hidden="true" fill="none" height={size} viewBox="0 0 24 24" width={size}>
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
        {paths[name]}
      </g>
    </svg>
  )
}

export function Brand({
  compact = false,
  tagline,
  onClick,
  label,
}: {
  compact?: boolean
  tagline?: string
  /** Makes the logo a button (it opens the About page). */
  onClick?: () => void
  label?: string
}) {
  const Tag = onClick ? 'button' : 'div'
  return (
    <Tag
      className={`brand ${compact ? 'compact' : ''} ${onClick ? 'brand-button' : ''}`}
      {...(onClick ? { onClick, type: 'button' as const, 'aria-label': label } : {})}
    >
      <svg className="logo-symbol" aria-hidden="true" viewBox="0 0 44 44">
        <circle className="logo-core" cx="21.5" cy="21.5" r="5.25" />
        <path
          className="logo-orbit"
          d="M31.5 8.4A16.5 16.5 0 1 0 38.1 25.5"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
      {compact ? (
        <span className="sr-only">Keystone</span>
      ) : (
        <div>
          <strong translate="no">Keystone</strong>
          {tagline && <small>{tagline}</small>}
        </div>
      )}
    </Tag>
  )
}
