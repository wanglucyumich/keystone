// Reads the text in a photo (a pill bottle label, discharge papers) on the person's device,
// with the open-source Tesseract OCR engine. The photo is never uploaded: only the reading
// software and its English language file are downloaded, once, and the browser keeps them.

const TESSERACT_URL = 'https://cdn.jsdelivr.net/npm/tesseract.js@7.0.0/dist/tesseract.esm.min.js'

type TesseractWorker = {
  recognize: (image: HTMLCanvasElement | Blob) => Promise<{ data: { text: string } }>
  terminate: () => Promise<unknown>
}
type TesseractModule = {
  createWorker: (
    language: string,
    oem?: number,
    options?: { logger?: (message: { status: string; progress: number }) => void },
  ) => Promise<TesseractWorker>
}

/** Photos from phone cameras are huge. A smaller copy reads just as well and much faster. */
async function shrink(file: Blob, longest = 2000): Promise<HTMLCanvasElement | Blob> {
  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' } as ImageBitmapOptions)
    const scale = Math.min(1, longest / Math.max(bitmap.width, bitmap.height))
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(bitmap.width * scale)
    canvas.height = Math.round(bitmap.height * scale)
    canvas.getContext('2d')?.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    bitmap.close?.()
    return canvas
  } catch {
    return file
  }
}

/** Joins the lines Tesseract finds into readable text: printed labels break lines mid-sentence. */
export function tidyPhotoText(raw: string) {
  return raw
    .replace(/\r/g, '')
    .split(/\n{2,}/)
    .map((block) => block.replace(/\s*\n\s*/g, ' ').replace(/\s{2,}/g, ' ').trim())
    .filter((block) => /[A-Za-z0-9]/.test(block))
    .join('\n')
}

/**
 * Returns the text found in the photo. onProgress gets 0 to 1 while reading.
 * Rejects if the software cannot load (for example, offline on first use) or it takes too long.
 */
export async function readPhoto(file: Blob, onProgress: (fraction: number) => void): Promise<string> {
  const work = (async () => {
    const loaded = (await import(/* webpackIgnore: true */ /* turbopackIgnore: true */ TESSERACT_URL)) as
      | TesseractModule
      | { default: TesseractModule }
    // The library's browser module puts its functions under "default".
    const tesseract = 'createWorker' in loaded ? loaded : loaded.default
    const worker = await tesseract.createWorker('eng', 1, {
      logger: (message) => {
        if (message.status === 'recognizing text') onProgress(message.progress)
      },
    })
    try {
      const { data } = await worker.recognize(await shrink(file))
      return tidyPhotoText(data.text)
    } finally {
      void worker.terminate()
    }
  })()
  return Promise.race([
    work,
    new Promise<string>((_, reject) => window.setTimeout(() => reject(new Error('timeout')), 120000)),
  ])
}
