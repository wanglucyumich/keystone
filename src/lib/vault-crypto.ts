// Locks a person's saved info with their password, on their own device, before it is stored.
//
// Two different keys are made from the password, with PBKDF2 (built into every browser):
//  - a sign-in key, sent to the account server in place of the password, and
//  - an encryption key, which never leaves the device.
// So the server never sees the password, and cannot unlock what is stored.
// The catch: a forgotten password means the saved info cannot be recovered.

const ITERATIONS = 310_000
const encoder = new TextEncoder()

function toBase64(bytes: ArrayBuffer | Uint8Array) {
  const view = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes)
  let binary = ''
  view.forEach((byte) => {
    binary += String.fromCharCode(byte)
  })
  return btoa(binary)
}

function fromBase64(value: string) {
  const binary = atob(value)
  const bytes = new Uint8Array(binary.length)
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index)
  return bytes
}

async function stretch(password: string, salt: string) {
  const base = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits'])
  return crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: encoder.encode(salt), iterations: ITERATIONS },
    base,
    256,
  )
}

export type DerivedKeys = {
  /** Sent to the server instead of the password. */
  signInSecret: string
  /** Kept on this device only, to unlock saved info. Base64. */
  vaultKey: string
}

export async function deriveKeys(email: string, password: string): Promise<DerivedKeys> {
  const id = email.trim().toLowerCase()
  const [signIn, vault] = await Promise.all([
    stretch(password, `keystone-sign-in:${id}`),
    stretch(password, `keystone-vault:${id}`),
  ])
  return { signInSecret: toBase64(signIn), vaultKey: toBase64(vault) }
}

async function aesKey(vaultKey: string) {
  return crypto.subtle.importKey('raw', fromBase64(vaultKey), 'AES-GCM', false, ['encrypt', 'decrypt'])
}

/** Encrypts anything JSON can hold. The result is safe to store anywhere. */
export async function lock(value: unknown, vaultKey: string): Promise<string> {
  const iv = crypto.getRandomValues(new Uint8Array(12))
  const data = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    await aesKey(vaultKey),
    encoder.encode(JSON.stringify(value)),
  )
  return `v1.${toBase64(iv)}.${toBase64(data)}`
}

/** Opens what lock() made. Throws if the key is wrong or the data was changed. */
export async function unlock<T>(sealed: string, vaultKey: string): Promise<T> {
  const [version, iv, data] = sealed.split('.')
  if (version !== 'v1' || !iv || !data) throw new Error('unknown format')
  const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: fromBase64(iv) }, await aesKey(vaultKey), fromBase64(data))
  return JSON.parse(new TextDecoder().decode(plain)) as T
}
