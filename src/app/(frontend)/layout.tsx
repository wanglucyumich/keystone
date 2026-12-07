import React from 'react'
import type { Metadata, Viewport } from 'next'
import { BodyCustomCode, renderHeadCustomCode } from '@/lib/make-custom-code'
import { makeSiteSettings, sanitizeHtmlAttribute } from '@/lib/make-site-settings'
// Fonts are bundled with the app, so no visitor data goes to a font service.
// Script fonts only download when a page uses those characters.
import '@fontsource-variable/dm-sans'
import '@fontsource-variable/newsreader'
import '@fontsource-variable/noto-sans-arabic'
import '@fontsource-variable/noto-sans-devanagari'
import '@fontsource-variable/noto-sans-bengali'
import './styles.css'

const defaultTitle = 'Keystone'
const title = makeSiteSettings.title ?? defaultTitle
const description =
  makeSiteSettings.description ??
  'Understand medical instructions in your language, find affordable care, and get help paying for it.'
// Set when the site is served from a sub-folder (the GitHub Pages demo uses /keystone).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ''
const favicon = makeSiteSettings.icons?.icon ?? `${basePath}/favicon.svg`
const socialImage = makeSiteSettings.openGraph?.image

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title,
  description,
  robots: makeSiteSettings.robots?.index === false ? { follow: false, index: false } : undefined,
  icons: {
    // Browser tab: just the logo mark, no square background.
    icon: favicon
      ? [
          { url: favicon, type: 'image/svg+xml' },
          { url: `${basePath}/icons/favicon-48.png`, sizes: '48x48', type: 'image/png' },
        ]
      : undefined,
    apple: [{ url: `${basePath}/icons/apple-touch-icon.png`, sizes: '180x180' }],
  },
  // App version: the same site, installable on phones and computers (Progressive Web App).
  manifest: `${basePath}/manifest.webmanifest`,
  applicationName: 'Keystone',
  appleWebApp: { capable: true, title: 'Keystone', statusBarStyle: 'default' },
  referrer: 'no-referrer',
  formatDetection: { telephone: false },
  openGraph: {
    title,
    description,
    images: socialImage ? [socialImage] : undefined,
  },
  twitter: socialImage
    ? {
        card: 'summary_large_image',
        images: [socialImage],
      }
    : undefined,
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f7fafb',
  viewportFit: 'cover',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const language = sanitizeHtmlAttribute(makeSiteSettings.language) || 'en'
  const customScripts = makeSiteSettings.customScripts

  return (
    <html lang={language} suppressHydrationWarning>
      <head>
        {renderHeadCustomCode(customScripts?.headStart, 'head-start')}
        {renderHeadCustomCode(customScripts?.headEnd, 'head-end')}
      </head>
      <body className="min-h-screen antialiased">
        <BodyCustomCode html={customScripts?.bodyStart} />
        <div id="root">{children}</div>
        <BodyCustomCode html={customScripts?.bodyEnd} />
      </body>
    </html>
  )
}
