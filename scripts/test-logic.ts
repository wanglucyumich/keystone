// Checks that run without a browser or network:
//   pnpm test:logic
// 1. Every hand-written locale has a translation for every curated string, in order.
// 2. Every curated English string is still used by the app (no stale keys).
// 3. Plain-language rewriting, number checks and personal-detail detection behave.

import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { curatedKeys, type CuratedLocale } from '../src/app/(frontend)/i18n/curated-keys.ts'
import { numbersMatch, readableCase, sentencesFrom, simplifyEnglish } from '../src/lib/medical-translation.ts'
import { findIdentifiers, removeIdentifiers } from '../src/lib/phi-detect.ts'
import { deriveKeys, lock, unlock } from '../src/lib/vault-crypto.ts'

const codes = ['es', 'zh', 'vi', 'ar', 'fr', 'ko', 'tl', 'ru', 'ht', 'pt', 'hi', 'ur', 'bn', 'ja']
let failures = 0
const check = (name: string, fn: () => void) => {
  try {
    fn()
    console.log(`  ok  ${name}`)
  } catch (error) {
    failures += 1
    console.error(`  FAIL ${name}\n       ${(error as Error).message}`)
  }
}

console.log('Locales')
for (const code of codes) {
  const source = readFileSync(`src/app/(frontend)/i18n/locales/${code}.ts`, 'utf8')
  const body = source.slice(source.indexOf('{', source.indexOf('const locale')), source.lastIndexOf('export default'))
  const locale = new Function(`return ${body.trim().replace(/;$/, '')}`)() as CuratedLocale
  check(`${code}: section sizes match English`, () => {
    for (const section of Object.keys(curatedKeys) as (keyof typeof curatedKeys)[]) {
      assert.equal(locale[section]?.length, curatedKeys[section].length, `${section} length`)
    }
  })
  check(`${code}: no empty or untranslated safety entries`, () => {
    curatedKeys.emergency.forEach((english, index) => {
      const value = locale.emergency[index]
      assert.ok(value && value.trim(), `empty emergency entry ${index}`)
      if (code !== 'en' && !/911|AED|·|\d/.test(english)) {
        assert.notEqual(value, english, `emergency entry ${index} is still English`)
      }
    })
  })
}

console.log('Catalog')
const catalogSource = readFileSync('src/app/(frontend)/i18n/catalog.generated.ts', 'utf8')
const catalog: string[] = JSON.parse(catalogSource.slice(catalogSource.indexOf('= [') + 2))
check('every curated string is used by the app', () => {
  const unused = Object.values(curatedKeys)
    .flat()
    .filter((english) => !catalog.includes(english))
  assert.deepEqual(unused, [])
})

console.log('Plain language')
check('expands sig codes', () => {
  assert.equal(simplifyEnglish('Take 1 tab PO BID prn pain.'), 'Take 1 tablet by mouth twice a day as needed pain.')
})
check('handles patient shorthand and durations', () => {
  assert.equal(simplifyEnglish('Pt is afebrile.'), 'The patient does not have a fever.')
  assert.equal(simplifyEnglish('Take 1 tab PO BID x 7 days.'), 'Take 1 tablet by mouth twice a day for 7 days.')
})
check('expands jargon', () => {
  assert.match(simplifyEnglish('Patient experienced syncope and bilateral edema.'), /fainted .* on both sides/)
})
check('splits sentences and lines', () => {
  assert.deepEqual(sentencesFrom('Take one tablet. Call if fever.\nNo driving'), [
    'Take one tablet.',
    'Call if fever.',
    'No driving',
  ])
})
check('number check passes for matching numbers in other scripts', () => {
  assert.ok(numbersMatch('Take 2 tablets for 7 days', 'خذ ٢ أقراص لمدة ٧ أيام'))
  assert.ok(numbersMatch('Take 500 mg every 6 hours', 'हर ६ घंटे में ५०० mg लें'))
})
check('number check fails when a dose changes', () => {
  assert.equal(numbersMatch('Take 2 tablets for 7 days', 'Tome 3 tabletas durante 7 días'), false)
})

console.log('Personal details')
check('finds phone, email, date and record numbers', () => {
  const text = 'Patient: Maria Lopez, DOB 03/14/1980, MRN 4482913, call 734-555-0199 or maria@example.com.'
  const kinds = findIdentifiers(text).map((item) => item.kind)
  for (const kind of ['name', 'date', 'record', 'phone', 'email']) assert.ok(kinds.includes(kind as never), kind)
})
check('removes found details', () => {
  const text = 'Call 734-555-0199 if the fever returns.'
  assert.equal(removeIdentifiers(text, findIdentifiers(text)), 'Call [removed] if the fever returns.')
})
check('does not flag doses or clinicians', () => {
  assert.deepEqual(findIdentifiers('Take 500 mg twice a day for 10 days. Dr. Smith will follow up.'), [])
})

check('pharmacy labels in capitals become normal sentences', () => {
  assert.equal(
    readableCase('TAKE 1 TABLET BY MOUTH TWICE DAILY WITH FOOD FOR 10 DAYS.'),
    'Take 1 tablet by mouth twice daily with food for 10 days.',
  )
  assert.equal(readableCase('CALL YOUR DOCTOR IF FEVER IS OVER 101F. USE AN AED.'), 'Call your doctor if fever is over 101 F. Use an AED.')
  assert.equal(readableCase('Take 5 ML twice a day'), 'Take 5 ML twice a day')
  assert.equal(readableCase('SHAKE WELL. 5 ML'), 'Shake well. 5 mL')
  assert.equal(readableCase('Do not drive.'), 'Do not drive.')
})

check('sentences split without look-behind', () => {
  assert.deepEqual(sentencesFrom('Take 1 pill. Do not drive! Call 911?\nRest.'), ['Take 1 pill.', 'Do not drive!', 'Call 911?', 'Rest.'])
})



// Account encryption: the server gets a different secret than the key that locks the data,
// and data locked with one password cannot be opened with another.
const keysA = await deriveKeys('Maria@Example.com ', 'correct horse')
const keysA2 = await deriveKeys('maria@example.com', 'correct horse')
const keysB = await deriveKeys('maria@example.com', 'wrong horse')
const sealed = await lock({ medicines: 'Metformin 500 mg' }, keysA.vaultKey)
check('account keys are stable and separate', () => {
  assert.equal(keysA.vaultKey, keysA2.vaultKey)
  assert.equal(keysA.signInSecret, keysA2.signInSecret)
  assert.notEqual(keysA.vaultKey, keysA.signInSecret)
  assert.notEqual(keysA.vaultKey, keysB.vaultKey)
  assert.ok(!sealed.includes('Metformin'))
})
const opened = await unlock<{ medicines: string }>(sealed, keysA.vaultKey)
check('locked info opens with the right password', () => assert.equal(opened.medicines, 'Metformin 500 mg'))
let wrongKeyFailed = false
try {
  await unlock(sealed, keysB.vaultKey)
} catch {
  wrongKeyFailed = true
}
check('locked info does not open with another password', () => assert.ok(wrongKeyFailed))

if (failures) {
  console.error(`\n${failures} check(s) failed`)
  process.exit(1)
}
console.log('\nAll checks passed')
