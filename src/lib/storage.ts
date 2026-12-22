// Everything Keystone remembers lives in this browser's localStorage under the
// "keystone-" prefix. Nothing here is sent to a server.

const PREFIX = 'keystone-'

/** Every key Keystone may write, with a plain-language description for the Settings page. */
export const storedKeys = {
  language: 'Your app language',
  'target-language': 'Your preferred translation language',
  'onboarding-complete': 'Whether you finished the welcome steps',
  'onboarding-answers': 'Your answers to the three welcome questions (topics, insurance, first need)',
  priority: 'Which help to show first on your home page',
  'tour-complete': 'Whether you finished the guided tour',
  'large-text': 'Larger text setting',
  'high-contrast': 'Higher contrast setting',
  'translation-consent': 'When you agreed to the translation notice',
  'terms-accepted': 'When you accepted the Terms of Use',
  'medical-info': 'Your medical info card, if you made one',
  history: 'Translations you saved to your account',
  'free-translations': 'How many free translations you have used without an account',
  account: 'Your account sign-in on this device, and the key that unlocks your saved info',
} as const

export type StoredKey = keyof typeof storedKeys

export function readStored(key: StoredKey): string | null {
  try {
    return window.localStorage.getItem(PREFIX + key)
  } catch {
    return null
  }
}

type Listener = (key: StoredKey) => void
const listeners = new Set<Listener>()

/** Hears about every change, so a signed-in account can save it. Returns a way to stop. */
export function onStoredChange(listener: Listener) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function changed(key: StoredKey) {
  listeners.forEach((listener) => listener(key))
}

export function writeStored(key: StoredKey, value: string): void {
  try {
    window.localStorage.setItem(PREFIX + key, value)
  } catch {
    // Storage can be unavailable (private mode, blocked cookies). The app still works for this visit.
  }
  changed(key)
}

export function removeStored(key: StoredKey): void {
  try {
    window.localStorage.removeItem(PREFIX + key)
  } catch {
    // Nothing to remove.
  }
  changed(key)
}

/** Remove every Keystone entry, including cached interface translations and older key names. */
export function deleteAllKeystoneData(): void {
  try {
    const keys: string[] = []
    for (let index = 0; index < window.localStorage.length; index += 1) {
      const key = window.localStorage.key(index)
      if (key && (key.startsWith(PREFIX) || key.startsWith('anthropos-'))) keys.push(key)
    }
    keys.forEach((key) => window.localStorage.removeItem(key))
    window.sessionStorage.clear()
  } catch {
    // Nothing stored.
  }
}

/** Count the Keystone entries currently stored, for the Settings page. */
export function countStoredEntries(): number {
  try {
    let count = 0
    for (let index = 0; index < window.localStorage.length; index += 1) {
      if (window.localStorage.key(index)?.startsWith(PREFIX)) count += 1
    }
    return count
  } catch {
    return 0
  }
}
