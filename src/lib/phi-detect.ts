// Runs in the browser before any text leaves the device. Finds details that
// could identify a person so they can be removed first (HIPAA "minimum necessary").
// It is a safety net, not a guarantee: it cannot recognise every name.

export type IdentifierKind = 'email' | 'phone' | 'ssn' | 'date' | 'record' | 'name'

export type IdentifierMatch = { kind: IdentifierKind; start: number; end: number }

const patterns: Array<[IdentifierKind, RegExp]> = [
  ['email', /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g],
  ['ssn', /\b\d{3}[-\s]\d{2}[-\s]\d{4}\b/g],
  [
    'phone',
    /(?:\+?1[\s.-]?)?(?:\(\d{3}\)|\b\d{3})[\s.-]?\d{3}[\s.-]?\d{4}\b/g,
  ],
  [
    'date',
    /\b(?:\d{1,2}[/-]\d{1,2}[/-](?:19|20)\d{2}|(?:19|20)\d{2}-\d{2}-\d{2}|(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)[a-z]*\.?\s+\d{1,2},?\s+(?:19|20)\d{2})\b/gi,
  ],
  [
    'record',
    /\b(?:MRN|medical record(?: number| no\.?| #)?|member id|policy(?: number| no\.?| #)?|account(?: number| no\.?| #)?|patient id|DOB|date of birth)\s*[:#]?\s*[A-Z0-9-]{3,}\b/gi,
  ],
  ['record', /\b[A-Z]{0,3}\d{7,}\b/g],
  [
    'name',
    /\b(?:[Pp]atient(?: [Nn]ame)?|[Nn]ame|[Nn]ombre|[Pp]aciente|Mr\.|Mrs\.|Ms\.|Dr\.)\s*[:-]?\s+([A-Z][a-zà-ÿ'-]+(?:\s+[A-Z][a-zà-ÿ'-]+){0,2})/g,
  ],
]

export function findIdentifiers(text: string): IdentifierMatch[] {
  const matches: IdentifierMatch[] = []
  for (const [kind, pattern] of patterns) {
    pattern.lastIndex = 0
    for (const match of text.matchAll(pattern)) {
      if (match.index === undefined) continue
      let start = match.index
      let end = start + match[0].length
      // For names, only remove the name itself, not the "Patient:" label before it.
      if (kind === 'name' && match[1]) {
        start = start + match[0].lastIndexOf(match[1])
        end = start + match[1].length
        // "Dr. Smith" is a clinician, not the patient; keep it.
        if (/^Dr\./.test(match[0])) continue
      }
      if (matches.some((item) => start < item.end && end > item.start)) continue
      matches.push({ kind, start, end })
    }
  }
  return matches.sort((a, b) => a.start - b.start)
}

export function removeIdentifiers(text: string, matches: IdentifierMatch[]): string {
  let result = text
  for (const match of [...matches].sort((a, b) => b.start - a.start)) {
    result = `${result.slice(0, match.start)}[removed]${result.slice(match.end)}`
  }
  return result
}
