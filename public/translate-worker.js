// Keystone translation worker.
// Runs open-source OPUS-MT translation models (University of Helsinki, CC BY 4.0) inside the
// browser with Transformers.js. The text being translated never leaves the device: only the
// library and the model files are downloaded, once, and the browser keeps them for next time.
// Running here, off the main thread, keeps the page responsive while a model works.

import { env, pipeline } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1'

env.allowLocalModels = false

const pipes = new Map()

function load(model, report) {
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
        report(total ? loaded / total : 0)
      },
    })
    pipes.set(model, pending)
  }
  return pending
}

self.onmessage = async ({ data }) => {
  const { id, model, prefix = '', lines } = data
  try {
    const translator = await load(model, (fraction) => self.postMessage({ id, type: 'progress', fraction }))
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
    pipes.delete(model)
    self.postMessage({ id, type: 'error', message: String(error?.message ?? error) })
  }
}
