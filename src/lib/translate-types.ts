import type { WrittenLanguageCode } from './languages'

/** What the translate endpoint returns. Shared by the server route and the page. */
export type TranslateResponse = {
  /** Original text split into sentences. */
  original: string[]
  /** Language Google detected for the original (a Google code such as "en" or "zh-CN"). */
  detectedLanguage: string
  /** Plain-language English version. */
  plainEnglish: string[]
  /** Plain-language version in the requested language. */
  translated: string[]
  targetLanguage: WrittenLanguageCode
  /** True when every number in the plain-English version also appears in the translation. */
  numbersVerified: boolean
  /** How the translation was made: on this device ('browser' or 'model'), by the optional
   * hosted server, or not at all ('none', when only the plain-English version is available). */
  engine?: 'server' | 'browser' | 'model' | 'none'
}
