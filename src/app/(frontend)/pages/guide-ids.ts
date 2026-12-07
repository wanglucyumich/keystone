/** Every step-by-step guide has its own page at #/guide/<id>. */
export const guideIds = [
  // Health insurance
  'medicaid',
  'chip',
  'marketplace',
  'lost-coverage',
  'medicare',
  'medicare-savings',
  'emergency-medicaid',
  'va-health-care',
  'free-enrollment-help',
  // Paying for care
  'hospital-financial-assistance',
  'health-centers',
  'free-clinics',
  'good-faith-estimate',
  'surprise-bills',
  'bill-review',
  'medical-debt',
  'mental-health-care',
  'dental-care',
  // Medicines
  'extra-help',
  'patient-assistance',
  'pharmacy-savings',
] as const

export type GuideId = (typeof guideIds)[number]

export function isGuideId(value: string): value is GuideId {
  return (guideIds as readonly string[]).includes(value)
}
