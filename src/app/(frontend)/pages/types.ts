export type Page =
  | 'home'
  | 'translate'
  | 'care'
  | 'financial'
  | 'prescriptions'
  | 'settings'
  | 'privacy'
  | 'health-data'
  | 'terms'
  | 'accessibility'
  | 'language-help'

export const pages: Page[] = [
  'home',
  'translate',
  'care',
  'financial',
  'prescriptions',
  'settings',
  'privacy',
  'health-data',
  'terms',
  'accessibility',
  'language-help',
]

/** Pages anyone can open, including before finishing the welcome steps. */
export const legalPages: Page[] = ['privacy', 'health-data', 'terms', 'accessibility', 'language-help']

export function isPage(value: string): value is Page {
  return (pages as string[]).includes(value)
}
