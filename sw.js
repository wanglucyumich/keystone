// Keystone service worker: lets the installed app open quickly and without internet.
// Pages are fetched fresh whenever you are online, so updates show up right away.
// Translation requests and the admin area always go to the network and are never stored.

const CACHE = 'keystone-v1'
const appShell = new URL('./', self.registration.scope).href

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.add(appShell))
      .catch(() => undefined),
  )
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys()
      await Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))
      await self.clients.claim()
    })(),
  )
})

function shouldSkip(url) {
  return (
    url.origin !== self.location.origin ||
    /\/(keystone-api|api|admin)(\/|$)/.test(url.pathname) ||
    url.pathname.includes('/_next/webpack-hmr')
  )
}

async function put(request, response) {
  if (!response || !response.ok || response.type === 'opaque') return
  const cache = await caches.open(CACHE)
  await cache.put(request, response)
}

self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (shouldSkip(url)) return

  // Pages: network first, fall back to the saved copy when offline.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          event.waitUntil(put(request, response.clone()))
          return response
        })
        .catch(async () => (await caches.match(request)) || (await caches.match(appShell)) || Response.error()),
    )
    return
  }

  // Build files have unique names, so a saved copy never goes stale.
  if (url.pathname.includes('/_next/static/') || /\.(woff2?|png|svg|ico)$/.test(url.pathname)) {
    event.respondWith(
      caches.match(request).then(
        (cached) =>
          cached ||
          fetch(request).then((response) => {
            event.waitUntil(put(request, response.clone()))
            return response
          }),
      ),
    )
    return
  }

  // Everything else: use the network, and keep a copy for offline use.
  event.respondWith(
    fetch(request)
      .then((response) => {
        event.waitUntil(put(request, response.clone()))
        return response
      })
      .catch(async () => (await caches.match(request)) || Response.error()),
  )
})

// The page sends the files it already loaded so they are ready offline.
self.addEventListener('message', (event) => {
  const data = event.data
  if (!data || data.type !== 'CACHE_URLS' || !Array.isArray(data.urls)) return
  event.waitUntil(
    caches.open(CACHE).then((cache) =>
      Promise.all(
        data.urls
          .map((value) => {
            try {
              return new URL(value)
            } catch {
              return null
            }
          })
          .filter((url) => url && !shouldSkip(url))
          .map((url) => {
            url.hash = ''
            return cache.add(url.href).catch(() => undefined)
          }),
      ),
    ),
  )
})
