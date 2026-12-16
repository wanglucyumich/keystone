// Builds a calendar file (.ics) that phones and computers can add to their calendar app.
// Made on the device; nothing is sent anywhere.

export type YearlyEvent = {
  /** Month (1-12) and day of the all-day event. */
  month: number
  day: number
  title: string
  description: string
}

const pad = (value: number) => String(value).padStart(2, '0')

/** Escapes text for an .ics file and folds long lines, as the format requires. */
function text(value: string) {
  return value.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n')
}

function fold(line: string) {
  // Lines may be at most 75 bytes; continuation lines start with a space.
  const bytes = new TextEncoder().encode(line)
  if (bytes.length <= 75) return line
  const out: string[] = []
  let current = ''
  let size = 0
  for (const char of line) {
    const charSize = new TextEncoder().encode(char).length
    if (size + charSize > (out.length ? 74 : 75)) {
      out.push(current)
      current = ''
      size = 0
    }
    current += char
    size += charSize
  }
  out.push(current)
  return out.join('\r\n ')
}

/** The next date on or after today for a month and day. */
function nextOccurrence(month: number, day: number, today = new Date()) {
  const thisYear = new Date(today.getFullYear(), month - 1, day)
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate())
  return thisYear >= start ? thisYear : new Date(today.getFullYear() + 1, month - 1, day)
}

const stamp = (date: Date) =>
  `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}T${pad(date.getUTCHours())}${pad(date.getUTCMinutes())}${pad(date.getUTCSeconds())}Z`

const day = (date: Date) => `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}`

/** An .ics file with all-day events that repeat every year, each with a reminder the day before at 9 a.m. */
export function yearlyCalendar(events: YearlyEvent[], idPrefix: string) {
  const now = new Date()
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Keystone//Reminders//EN', 'CALSCALE:GREGORIAN']
  events.forEach((event, index) => {
    const start = nextOccurrence(event.month, event.day, now)
    const end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 1)
    lines.push(
      'BEGIN:VEVENT',
      `UID:${idPrefix}-${index}-${day(start)}@keystone`,
      `DTSTAMP:${stamp(now)}`,
      `DTSTART;VALUE=DATE:${day(start)}`,
      `DTEND;VALUE=DATE:${day(end)}`,
      'RRULE:FREQ=YEARLY',
      `SUMMARY:${text(event.title)}`,
      `DESCRIPTION:${text(event.description)}`,
      'TRANSP:TRANSPARENT',
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      `DESCRIPTION:${text(event.title)}`,
      'TRIGGER:-PT15H',
      'END:VALARM',
      'END:VEVENT',
    )
  })
  lines.push('END:VCALENDAR')
  return lines.map(fold).join('\r\n') + '\r\n'
}

/** Hands the file to the device: on phones this offers to add it to the calendar. */
export function downloadCalendar(content: string, fileName: string) {
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 60000)
}
