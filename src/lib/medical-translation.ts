// Plain-language rewriting for English medical instructions, plus safety checks.
// Runs on the server, in memory only. Nothing here logs or stores text.

const plainLanguageReplacements: Array<[RegExp, string]> = [
  [/\b(?:keep|remain) NPO\b/gi, 'do not eat or drink'],
  [/\bbilateral edema\b/gi, 'swelling caused by fluid buildup on both sides'],
  [/\bunilateral edema\b/gi, 'swelling caused by fluid buildup on one side'],
  [/\bpatient experienced syncope\b/gi, 'the patient fainted (passed out)'],
  [/\bpatient is afebrile\b/gi, 'the patient does not have a fever'],
  [/\bpts?\b\.?(?=\s)/gi, 'the patient'],
  [/\bis afebrile\b/gi, 'does not have a fever'],
  [/\bis febrile\b/gi, 'has a fever'],
  [/\bx\s?(\d+)\s?(days?|weeks?|months?|doses?)\b/gi, 'for $1 $2'],
  [/\bhrs?\b/gi, 'hours'],
  [/\bwks?\b/gi, 'weeks'],
  [/\bNPO\b/g, 'do not eat or drink'],
  [/\bSOB\b/g, 'shortness of breath'],
  [/\bLOC\b/g, 'loss of consciousness'],
  [/\bWNL\b/g, 'within the expected range'],
  [/\bSTAT\b/g, 'immediately'],
  [/\bIV\b/g, 'through a vein'],
  [/\bIM\b/g, 'into a muscle'],
  [/\bSQ\b/g, 'under the skin'],
  [/\bsubq\b/gi, 'under the skin'],
  [/\bp\.?o\.?\b/g, 'by mouth'],
  [/\bPO\b/g, 'by mouth'],
  [/\bprn\b/gi, 'as needed'],
  [/\bb\.?i\.?d\.?\b/gi, 'twice a day'],
  [/\bt\.?i\.?d\.?\b/gi, 'three times a day'],
  [/\bq\.?i\.?d\.?\b/gi, 'four times a day'],
  [/\bq\.?d\.?\b/gi, 'once a day'],
  [/\bqhs\b/gi, 'at bedtime'],
  [/\bq(\d+)h\b/gi, 'every $1 hours'],
  [/\bac\b/g, 'before meals'],
  [/\bpc\b/g, 'after meals'],
  [/\btabs\b/gi, 'tablets'],
  [/\btab\b/gi, 'tablet'],
  [/\bcaps\b/gi, 'capsules'],
  [/\bsyncope\b/gi, 'fainting (passing out)'],
  [/\bpresyncope\b/gi, 'feeling like you may faint'],
  [/\bdyspnea\b/gi, 'shortness of breath'],
  [/\bedema\b/gi, 'swelling caused by fluid buildup'],
  [/\berythema\b/gi, 'skin redness'],
  [/\becchymosis\b/gi, 'bruising'],
  [/\bparesthesia\b/gi, 'tingling or a pins-and-needles feeling'],
  [/\bvertigo\b/gi, 'a spinning sensation'],
  [/\bmalaise\b/gi, 'an overall feeling of being unwell'],
  [/\bmyalgia\b/gi, 'muscle pain'],
  [/\barthralgia\b/gi, 'joint pain'],
  [/\bpalpitations\b/gi, 'a feeling that the heart is pounding, fluttering, or racing'],
  [/\bdysuria\b/gi, 'pain or burning when urinating'],
  [/\bhematuria\b/gi, 'blood in the urine'],
  [/\bmelena\b/gi, 'black, tar-like stool that may contain digested blood'],
  [/\bhematemesis\b/gi, 'vomiting blood'],
  [/\bhypertension\b/gi, 'high blood pressure'],
  [/\bhypotension\b/gi, 'low blood pressure'],
  [/\btachycardia\b/gi, 'a faster-than-expected heart rate'],
  [/\bbradycardia\b/gi, 'a slower-than-expected heart rate'],
  [/\bhyperglycemia\b/gi, 'high blood sugar'],
  [/\bhypoglycemia\b/gi, 'low blood sugar'],
  [/\bafebrile\b/gi, 'does not have a fever'],
  [/\bfebrile\b/gi, 'having a fever'],
  [/\bemesis\b/gi, 'vomiting'],
  [/\bidiopathic\b/gi, 'with no known cause'],
  [/\bbilateral\b/gi, 'on both sides'],
  [/\bunilateral\b/gi, 'on one side'],
  [/\bproximal\b/gi, 'closer to the center of the body'],
  [/\bdistal\b/gi, 'farther from the center of the body'],
  [/\bacute\b/gi, 'sudden or short-term'],
  [/\bchronic\b/gi, 'ongoing or long-term'],
  [/\banticoagulant\b/gi, 'medicine that reduces blood clotting (a blood thinner)'],
  [/\bdiuretic\b/gi, 'medicine that helps the body remove extra salt and water (a water pill)'],
  [/\banalgesic\b/gi, 'pain-relieving medicine'],
  [/\bantipyretic\b/gi, 'fever-reducing medicine'],
  [/\bcontraindicated\b/gi, 'not recommended because it may be unsafe'],
  [/\badverse reaction\b/gi, 'an unwanted or harmful reaction'],
  [/\badminister\b/gi, 'take'],
  [/\bprior to\b/gi, 'before'],
  [/\bsubsequent to\b/gi, 'after'],
  [/\bdiscontinue\b/gi, 'stop'],
  [/\bcommence\b/gi, 'start'],
  [/\butilize\b/gi, 'use'],
  [/\borally\b/gi, 'by mouth'],
  [/\bambulate\b/gi, 'walk'],
  [/\bnotify\b/gi, 'tell or contact'],
]

/** Split pasted text into sentences or lines, dropping empty ones. */
export function sentencesFrom(text: string): string[] {
  // Mark each sentence break, then split. (No look-behind: older iPhones cannot read it.)
  return text
    .replace(/\r/g, '')
    .replace(/([.!?])\s+(?=[A-Z0-9"“(])/g, '$1\n')
    .split(/\n+/)
    .map((sentence) => sentence.trim())
    .filter(Boolean)
}

/** Rewrite common medical shorthand and jargon in English into plain words. */
// Words that stay in capitals when ALL-CAPS text is turned into normal sentences.
const keepUpper = new Set(['I', 'AED', 'CPR', 'ER', 'ICU', 'IV', 'HIV', 'COVID', 'MRI', 'CT', 'EKG', 'ECG', 'OTC', 'ADHD', 'COPD', 'UTI'])

/**
 * Pharmacy labels are often printed in capitals. Free translation models misread them
 * ("TWICE DAILY" came out as "of the week"), and capitals are harder to read, so a sentence
 * that is mostly capitals is turned into normal sentence case.
 */
export function readableCase(sentence: string): string {
  const letters = sentence.replace(/[^A-Za-z]/g, '')
  if (letters.length < 4) return sentence
  const capitals = letters.replace(/[^A-Z]/g, '').length
  if (capitals / letters.length < 0.6) return sentence
  return sentence
    .toLowerCase()
    .replace(/\b[a-z]+\b/g, (word) => (keepUpper.has(word.toUpperCase()) ? word.toUpperCase() : word))
    .replace(/(\d)\s?([fc])\b/g, (_, digit: string, unit: string) => `${digit} ${unit.toUpperCase()}`)
    .replace(/\bml\b/g, 'mL')
    .replace(/(^\s*|[.!?]\s+)([a-z])/g, (_, before: string, letter: string) => before + letter.toUpperCase())
}

export function simplifyEnglish(sentence: string): string {
  let value = sentence
  for (const [pattern, replacement] of plainLanguageReplacements) {
    value = value.replace(pattern, replacement)
  }
  return value.charAt(0).toUpperCase() + value.slice(1)
}

const digitSets: Array<[RegExp, number]> = [
  [/[٠-٩]/g, 0x0660], // Arabic-Indic
  [/[۰-۹]/g, 0x06f0], // Extended Arabic-Indic (Urdu)
  [/[०-९]/g, 0x0966], // Devanagari
  [/[০-৯]/g, 0x09e6], // Bengali
  [/[０-９]/g, 0xff10], // Full-width
]

/** Normalise every script's digits to 0–9 so numbers can be compared across languages. */
export function normaliseDigits(text: string): string {
  let value = text
  for (const [pattern, zero] of digitSets) {
    value = value.replace(pattern, (digit) => String(digit.charCodeAt(0) - zero))
  }
  return value
}

/** Numbers that appear in a text, such as doses, times and days, in order of size. */
export function numbersIn(text: string): string[] {
  const matches = normaliseDigits(text).match(/\d+(?:[.,]\d+)?/g) ?? []
  return matches.map((value) => value.replace(',', '.')).sort()
}

/**
 * True when every number in the source appears the same number of times in the
 * translation. A mismatch usually means a dose, time or duration needs a careful check.
 */
export function numbersMatch(source: string, translation: string): boolean {
  const a = numbersIn(source)
  const b = numbersIn(translation)
  return a.length === b.length && a.every((value, index) => value === b[index])
}
