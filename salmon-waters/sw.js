// Salmon Waters moved to https://salmonwaters.ca. Browsers that kept the old offline worker from this address check
// this file for an update: this one deletes the old caches, removes itself and reloads open tabs, which then show the
// "we've moved" page (index.html or 404.html) instead of the old copy.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url);
})()));
