// Shared by the browser and the server. Contains no secrets.

export type LanguageCode =
  | 'en'
  | 'es'
  | 'zh'
  | 'vi'
  | 'ar'
  | 'fr'
  | 'ko'
  | 'tl'
  | 'ru'
  | 'ht'
  | 'pt'
  | 'hi'
  | 'ur'
  | 'bn'
  | 'ja'
  | 'asl'

/** Written languages: everything except ASL, which has no written form. */
export type WrittenLanguageCode = Exclude<LanguageCode, 'asl'>

export type Language = {
  code: LanguageCode
  /** Short label for compact menus. */
  short: string
  /** Name of the language written in that language. */
  native: string
  /** English name, shown under the native name. */
  english: string
  rtl?: boolean
  /** Code sent to Google Cloud Translation. */
  google?: string
  /** BCP 47 tag for the read-aloud voice and the HTML lang attribute. */
  bcp47: string
}

export const languages: Language[] = [
  { code: 'en', short: 'EN', native: 'English', english: 'English', google: 'en', bcp47: 'en-US' },
  { code: 'es', short: 'ES', native: 'Español', english: 'Spanish', google: 'es', bcp47: 'es-US' },
  {
    code: 'zh',
    short: '中文',
    native: '中文（简体）',
    english: 'Chinese (Simplified)',
    google: 'zh-CN',
    bcp47: 'zh-CN',
  },
  {
    code: 'vi',
    short: 'VI',
    native: 'Tiếng Việt',
    english: 'Vietnamese',
    google: 'vi',
    bcp47: 'vi-VN',
  },
  {
    code: 'ar',
    short: 'AR',
    native: 'العربية',
    english: 'Arabic',
    rtl: true,
    google: 'ar',
    bcp47: 'ar',
  },
  { code: 'fr', short: 'FR', native: 'Français', english: 'French', google: 'fr', bcp47: 'fr-FR' },
  { code: 'ko', short: 'KO', native: '한국어', english: 'Korean', google: 'ko', bcp47: 'ko-KR' },
  {
    code: 'tl',
    short: 'FIL',
    native: 'Filipino (Tagalog)',
    english: 'Tagalog',
    google: 'tl',
    bcp47: 'fil-PH',
  },
  { code: 'ru', short: 'RU', native: 'Русский', english: 'Russian', google: 'ru', bcp47: 'ru-RU' },
  {
    code: 'ht',
    short: 'HT',
    native: 'Kreyòl Ayisyen',
    english: 'Haitian Creole',
    google: 'ht',
    bcp47: 'ht-HT',
  },
  {
    code: 'pt',
    short: 'PT',
    native: 'Português',
    english: 'Portuguese',
    google: 'pt',
    bcp47: 'pt-BR',
  },
  { code: 'hi', short: 'HI', native: 'हिन्दी', english: 'Hindi', google: 'hi', bcp47: 'hi-IN' },
  {
    code: 'ur',
    short: 'UR',
    native: 'اردو',
    english: 'Urdu',
    rtl: true,
    google: 'ur',
    bcp47: 'ur-PK',
  },
  { code: 'bn', short: 'BN', native: 'বাংলা', english: 'Bengali', google: 'bn', bcp47: 'bn-BD' },
  { code: 'ja', short: 'JA', native: '日本語', english: 'Japanese', google: 'ja', bcp47: 'ja-JP' },
  // ASL access mode is paused while its layout is redesigned. To bring it back, add:
  // { code: 'asl', short: 'ASL', native: 'American Sign Language',
  //   english: 'English interface with ASL access support', bcp47: 'en-US' },
]

export const writtenLanguages = languages.filter(
  (language): language is Language & { code: WrittenLanguageCode; google: string } =>
    language.code !== 'asl' && Boolean(language.google),
)

export const languageCodes = languages.map((language) => language.code)

export function isLanguageCode(value: unknown): value is LanguageCode {
  return typeof value === 'string' && (languageCodes as string[]).includes(value)
}

export function isWrittenLanguageCode(value: unknown): value is WrittenLanguageCode {
  return isLanguageCode(value) && value !== 'asl'
}

export function getLanguage(code: LanguageCode): Language {
  return languages.find((language) => language.code === code) ?? languages[0]
}
