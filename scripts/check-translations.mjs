// Checks that every interface string has a translation in every language.
//
//   node scripts/check-translations.mjs            report what is missing (exit 1 if anything is)
//   node scripts/check-translations.mjs --stamp    also drop unused entries and mark complete files
//   node scripts/check-translations.mjs --todo es  print the English strings still missing for one language
//
// Translations come from two places:
//   - src/app/(frontend)/i18n/locales/*.ts  hand-written safety, consent and navigation text
//   - src/app/(frontend)/i18n/full/*.json   everything else (guides, legal pages, settings…)
// A full/*.json file gets "__version" set to the catalog version only when it is complete;
// the app then skips automatic translation for that language.

import { readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
const i18n = path.join(root, 'src/app/(frontend)/i18n')
const languages = ['es', 'zh', 'vi', 'ar', 'fr', 'ko', 'tl', 'ru', 'ht', 'pt', 'hi', 'ur', 'bn', 'ja']

const unquote = (value) => value.replace(/\\(['"\\])/g, '$1')

const catalogSource = readFileSync(path.join(i18n, 'catalog.generated.ts'), 'utf8')
const catalog = JSON.parse(catalogSource.slice(catalogSource.indexOf('= [') + 2))
const version = catalogSource.match(/catalogVersion = '([^']+)'/)[1]

// English strings covered by the hand-written section files (same for every language;
// pnpm test:logic checks every locale has every entry).
const curatedSource = readFileSync(path.join(i18n, 'curated-keys.ts'), 'utf8')
const curatedBody = curatedSource.slice(curatedSource.indexOf('export const curatedKeys'), curatedSource.indexOf('export function'))
const curated = new Set(
  [...curatedBody.matchAll(/^\s*(['"])((?:\\.|(?!\1).)*)\1,?$/gm)].map((match) => unquote(match[2])),
)
const spanishSource = readFileSync(path.join(i18n, 'locales/es-interface.ts'), 'utf8')
const spanishExtra = new Set(
  [...spanishSource.matchAll(/^ {2}(['"])((?:\\.|(?!\1).)*)\1:/gm)].map((match) => unquote(match[2])),
)

const args = process.argv.slice(2)
const stamp = args.includes('--stamp')
const todoLanguage = args.includes('--todo') ? args[args.indexOf('--todo') + 1] : null

let totalMissing = 0
for (const language of languages) {
  if (todoLanguage && todoLanguage !== language) continue
  const file = path.join(i18n, `full/${language}.json`)
  const full = JSON.parse(readFileSync(file, 'utf8'))
  const covered = (english) => curated.has(english) || (language === 'es' && spanishExtra.has(english))
  const required = catalog.filter((english) => !covered(english))
  const missing = required.filter((english) => !full[english] || !String(full[english]).trim())

  if (todoLanguage === language) {
    process.stdout.write(JSON.stringify(missing, null, 1) + '\n')
    process.exit(0)
  }

  if (stamp) {
    const cleaned = {}
    for (const english of catalog) if (full[english]) cleaned[english] = full[english]
    if (missing.length === 0) cleaned.__version = version
    writeFileSync(file, JSON.stringify(cleaned, null, 1) + '\n')
  }

  totalMissing += missing.length
  console.log(`${language}: ${required.length - missing.length}/${required.length} translated${missing.length ? `, ${missing.length} missing` : ''}`)
}

if (todoLanguage) {
  console.error(`Unknown language: ${todoLanguage}`)
  process.exit(2)
}
if (totalMissing > 0) {
  console.log(`\n${totalMissing} translations missing. Run with --todo <language> to list them.`)
  process.exit(1)
}
console.log('\nEvery interface string is translated in every language.')
