// Keystone translation worker.
// Runs open-source OPUS-MT translation models (University of Helsinki, CC BY 4.0) inside the
// browser with Transformers.js. The text being translated never leaves the device: only the
// library and the model files are downloaded, once, and the browser keeps them for next time.
// Running here, off the main thread, keeps the page responsive while a model works.

import { env, pipeline } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1'

env.allowLocalModels = false

const pipes = new Map()
// How far each model's download has got, so a request that arrives mid-download can show it.
const progress = new Map()

function load(model) {
  let pending = pipes.get(model)
  if (!pending) {
    const files = new Map()
    pending = pipeline('translation', model, {
      dtype: 'q8',
      progress_callback: (event) => {
        if (event.status !== 'progress' || !event.total) return
        files.set(event.file, event)
        let loaded = 0
        let total = 0
        for (const file of files.values()) {
          loaded += file.loaded
          total += file.total
        }
        const fraction = total ? loaded / total : 0
        progress.set(model, fraction)
        // Sent to every request waiting for this model, including an early "warm" download.
        self.postMessage({ type: 'progress', model, fraction })
      },
    })
    pending.then(
      () => progress.set(model, 1),
      () => {
        pipes.delete(model)
        progress.delete(model)
      },
    )
    pipes.set(model, pending)
  }
  return pending
}

self.onmessage = async ({ data }) => {
  const { id, type, model, prefix = '', lines } = data
  // Download ahead of time, while the person is still typing, so translating feels instant.
  if (type === 'warm') {
    load(model).then(
      () => self.postMessage({ type: 'warm-done', model }),
      () => undefined,
    )
    return
  }
  try {
    const pending = load(model)
    if (progress.has(model) && progress.get(model) < 1) {
      self.postMessage({ type: 'progress', model, fraction: progress.get(model) })
    }
    const translator = await pending
    self.postMessage({ id, type: 'ready' })
    const out = []
    for (const line of lines) {
      if (!line.trim()) {
        out.push(line)
        continue
      }
      const [result] = await translator(prefix + line, { max_new_tokens: 400 })
      out.push((result?.translation_text ?? '').trim())
      self.postMessage({ id, type: 'working' })
    }
    self.postMessage({ id, type: 'done', lines: out })
  } catch (error) {
    self.postMessage({ id, type: 'error', message: String(error?.message ?? error) })
  }
}
