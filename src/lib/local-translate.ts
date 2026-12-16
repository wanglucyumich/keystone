// Free, private translation that runs on the person's own device. No API key, no cost,
// and the text is never sent anywhere.
//
// 1. Chrome and Edge on a computer have a translator built in (the Translator API). It is the
//    best option where it exists: the browser downloads a small language pack once.
// 2. Everywhere else (phones, Safari, Firefox) Keystone runs an open-source OPUS-MT model in a
//    background worker (public/translate-worker.js). The model is downloaded once, then cached.
// 3. For languages neither can handle in this browser, the page offers the plain-English
//    version and a button that copies it and opens Google Translate, at the person's choice.

import type { WrittenLanguageCode } from './languages'

export type LocalEngine = 'browser' | 'model' | 'none'

/** Languages Chrome's built-in translator supports, as its language codes. */
const builtInCodes: Partial<Record<WrittenLanguageCode, string>> = {
  es: 'es',
  zh: 'zh',
  vi: 'vi',
  ar: 'ar',
  fr: 'fr',
  ko: 'ko',
  ru: 'ru',
  pt: 'pt',
  hi: 'hi',
  bn: 'bn',
  ja: 'ja',
}

/**
 * Open-source models that run in any modern browser, including on phones.
 * Only languages whose model was accurate on dosing instructions in testing (December 2026).
 * The free models for Chinese, Vietnamese, Arabic, Russian and Hindi changed doses or meaning
 * ("twice daily" became "once", "tablet" became "board"), so those use the browser's own
 * translator where it exists, and otherwise the plain-English text plus Google Translate.
 */
const models: Partial<Record<WrittenLanguageCode, { id: string; prefix?: string }>> = {
  es: { id: 'Xenova/opus-mt-en-es' },
  fr: { id: 'Xenova/opus-mt-en-fr' },
  // One model covers several Romance languages; the token picks Brazilian Portuguese.
  pt: { id: 'Xenova/opus-mt-en-ROMANCE', prefix: '>>pt_BR<< ' },
}

/** True when Chrome or Edge on a computer could translate into this language on the device. */
export function builtInSupports(target: WrittenLanguageCode) {
  return target in builtInCodes
}

type TranslatorInstance = {
  translate: (text: string) => Promise<string>
  destroy?: () => void
}
type TranslatorOptions = { sourceLanguage: string; targetLanguage: string }
type TranslatorStatic = {
  availability: (options: TranslatorOptions) => Promise<string>
  create: (
    options: TranslatorOptions & {
      monitor?: (monitor: EventTarget) => void
    },
  ) => Promise<TranslatorInstance>
}

/** Rejects if the promise has not settled in time, so a stalled download never freezes the page. */
function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('timeout')), ms)
    promise.then(
      (value) => {
        clearTimeout(timer)
        resolve(value)
      },
      (error) => {
        clearTimeout(timer)
        reject(error)
      },
    )
  })
}

/** Like withTimeout, but the clock restarts whenever there is progress (for long downloads). */
function untilIdle<T>(start: (touch: () => void) => Promise<T>, idleMs: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    let timer = setTimeout(() => reject(new Error('timeout')), idleMs)
    const touch = () => {
      clearTimeout(timer)
      timer = setTimeout(() => reject(new Error('timeout')), idleMs)
    }
    start(touch).then(
      (value) => {
        clearTimeout(timer)
        resolve(value)
      },
      (error) => {
        clearTimeout(timer)
        reject(error)
      },
    )
  })
}

function builtInTranslator(): TranslatorStatic | undefined {
  if (typeof self === 'undefined') return undefined
  return (self as unknown as { Translator?: TranslatorStatic }).Translator
}

function modelsWork() {
  return typeof Worker !== 'undefined' && typeof WebAssembly !== 'undefined'
}

/** True when an open-source model for the language can run in this browser. */
export function modelAvailable(target: WrittenLanguageCode) {
  return Boolean(models[target]) && modelsWork()
}

/** Which on-device option this browser can use for the language. */
export async function localEngineFor(target: WrittenLanguageCode): Promise<LocalEngine> {
  const api = builtInTranslator()
  const code = builtInCodes[target]
  if (api && code) {
    try {
      const status = await withTimeout(api.availability({ sourceLanguage: 'en', targetLanguage: code }), 4000)
      if (status !== 'unavailable') return 'browser'
    } catch {
      // Fall through to the next option.
    }
  }
  if (modelAvailable(target)) return 'model'
  return 'none'
}

/** Reports download progress from 0 to 1 while language files are first fetched. */
export type ProgressListener = (fraction: number) => void

async function translateBuiltIn(lines: string[], target: WrittenLanguageCode, onProgress: ProgressListener) {
  const api = builtInTranslator()
  const code = builtInCodes[target]
  if (!api || !code) throw new Error('unavailable')
  // The language pack may need downloading. Give up if it stalls, so the next option can run.
  const translator = await untilIdle(
    (touch) =>
      api.create({
        sourceLanguage: 'en',
        targetLanguage: code,
        monitor(monitor) {
          monitor.addEventListener('downloadprogress', (event) => {
            touch()
            const loaded = (event as Event & { loaded?: number }).loaded
            if (typeof loaded === 'number') onProgress(loaded)
          })
        },
      }),
    20000,
  )
  try {
    const out: string[] = []
    for (const line of lines) out.push(line.trim() ? await withTimeout(translator.translate(line), 30000) : line)
    return out
  } finally {
    translator.destroy?.()
  }
}

let worker: Worker | undefined
let nextId = 0

function getWorker() {
  if (!worker) {
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ''
    worker = new Worker(`${basePath}/translate-worker.js`, { type: 'module', name: 'keystone-translate' })
  }
  return worker
}

function translateWithModel(lines: string[], target: WrittenLanguageCode, onProgress: ProgressListener) {
  const model = models[target]
  if (!model) return Promise.reject(new Error('unavailable'))
  const id = ++nextId
  const w = getWorker()
  return new Promise<string[]>((resolve, reject) => {
    // Every message from the worker shows it is still making progress. If it goes quiet
    // (a stalled download, or a phone that ran out of memory), stop waiting.
    let idle = setTimeout(() => fail(), 60000)
    const touch = () => {
      clearTimeout(idle)
      idle = setTimeout(() => fail(), 60000)
    }
    const cleanup = () => {
      clearTimeout(idle)
      w.removeEventListener('message', listen)
      w.removeEventListener('error', fail)
    }
    const listen = (event: MessageEvent) => {
      const data = event.data as
        | { id?: number; type: 'progress'; model: string; fraction: number }
        | { id: number; type: 'ready' | 'working' }
        | { id: number; type: 'done'; lines: string[] }
        | { id: number; type: 'error'; message: string }
      // Download progress is shared by everything waiting for that model.
      if (data.type === 'progress') {
        if (data.model !== model.id) return
        touch()
        onProgress(data.fraction)
        return
      }
      if (data.id !== id) return
      touch()
      if (data.type === 'ready') onProgress(1)
      else if (data.type === 'done') {
        cleanup()
        resolve(data.lines)
      } else if (data.type === 'error') {
        cleanup()
        reject(new Error(data.message))
      }
    }
    const fail = () => {
      cleanup()
      // A worker that failed to start (for example, offline on first use) is rebuilt next time.
      worker?.terminate()
      worker = undefined
      reject(new Error('worker_failed'))
    }
    w.addEventListener('message', listen)
    w.addEventListener('error', fail)
    w.postMessage({ id, model: model.id, prefix: model.prefix ?? '', lines })
  })
}

/** True when the person has asked their browser to save data, or the connection is very slow. */
function savingData() {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } })
    .connection
  return Boolean(connection?.saveData) || /(^|-)2g$/.test(connection?.effectiveType ?? '')
}

const warmed = new Set<string>()

/**
 * Starts downloading a language's translation files in the background, so they are ready
 * by the time the person presses the button. Skipped when the browser has its own
 * translator for the language, or when the person is saving data.
 */
export async function prepareLanguage(target: WrittenLanguageCode) {
  const model = models[target]
  if (!model || warmed.has(model.id) || savingData()) return
  if ((await localEngineFor(target)) !== 'model') return
  warmed.add(model.id)
  try {
    getWorker().postMessage({ type: 'warm', model: model.id })
  } catch {
    warmed.delete(model.id)
  }
}

/** Translates English lines on this device. Throws if the engine cannot run. */
export function translateOnDevice(
  engine: Exclude<LocalEngine, 'none'>,
  lines: string[],
  target: WrittenLanguageCode,
  onProgress: ProgressListener,
) {
  return engine === 'browser'
    ? translateBuiltIn(lines, target, onProgress)
    : translateWithModel(lines, target, onProgress)
}

/** Google Translate's website, set to translate English into the language. The text itself
 * is never put in the address: the person pastes it after Keystone copies it. */
export function googleTranslateUrl(googleCode: string) {
  return `https://translate.google.com/?sl=en&tl=${encodeURIComponent(googleCode)}&op=translate`
}
