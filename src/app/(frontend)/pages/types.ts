import { guideIds, isGuideId, type GuideId } from './guide-ids'

export type GuidePage = `guide/${GuideId}`

export type Page =
  | 'home'
  | 'translate'
  | 'care'
  | 'coverage'
  | 'financial'
  | 'prescriptions'
  | 'settings'
  | 'privacy'
  | 'health-data'
  | 'terms'
  | 'accessibility'
  | 'language-help'
  | 'about'
  | 'medical-info'
  | 'account'
  | 'sign-in'
  | GuidePage

export const pages: Page[] = [
  'home',
  'translate',
  'care',
  'coverage',
  'financial',
  'prescriptions',
  'settings',
  'privacy',
  'health-data',
  'terms',
  'accessibility',
  'language-help',
  'about',
  'medical-info',
  'account',
  'sign-in',
  ...guideIds.map((id) => `guide/${id}` as const),
]

/** Pages anyone can open, including before finishing the welcome steps. */
export const legalPages: Page[] = ['privacy', 'health-data', 'terms', 'accessibility', 'language-help', 'about']

export function isPage(value: string): value is Page {
  return (pages as string[]).includes(value)
}

export function guidePage(id: GuideId): GuidePage {
  return `guide/${id}`
}

/** The guide shown on a page, if it is a guide page. */
export function guideIdFromPage(page: Page): GuideId | null {
  if (!page.startsWith('guide/')) return null
  const id = page.slice('guide/'.length)
  return isGuideId(id) ? id : null
}
