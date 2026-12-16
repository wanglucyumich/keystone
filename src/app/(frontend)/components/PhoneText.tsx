import { Fragment } from 'react'

// Turns phone numbers inside a sentence into numbers you can tap to call.
// Works in every language because the numbers are written the same way.

const PHONE = /(1-\d{3}-\d{3}-\d{4}|1-\d{3}-[A-Z]{3,}(?:-[A-Z]+)?|\b(?:988|211|911|711)\b)/g

const keypad: Record<string, string> = {
  A: '2', B: '2', C: '2', D: '3', E: '3', F: '3', G: '4', H: '4', I: '4', J: '5', K: '5', L: '5',
  M: '6', N: '6', O: '6', P: '7', Q: '7', R: '7', S: '7', T: '8', U: '8', V: '8', W: '9', X: '9', Y: '9', Z: '9',
}

function dialable(number: string) {
  const digits = number.replace(/[A-Z]/g, (letter) => keypad[letter] ?? '').replace(/\D/g, '')
  if (digits.length <= 3) return digits
  return `+${digits.slice(0, 11)}`
}

export function PhoneText({ text }: { text: string }) {
  const parts = text.split(PHONE)
  if (parts.length === 1) return <>{text}</>
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <a className="phone-link" dir="ltr" href={`tel:${dialable(part)}`} key={index}>
            {part}
          </a>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </>
  )
}
