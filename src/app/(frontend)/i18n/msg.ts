/**
 * Marks an English interface string defined outside a t() call (for example in an
 * array or object) so `pnpm i18n:extract` adds it to the translation catalog.
 * Translate it later with t(value).
 */
export function msg<T extends string>(english: T): T {
  return english
}
