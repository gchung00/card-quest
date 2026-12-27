// Keeps the app working offline. The page is network first, so updates arrive.
const CACHE = 'card-quest-6', PICS = 'card-pictures', PIC_HOST = 'https://images.pokemontcg.io', MAX_PICS = 240;
const FILES = ['./', 'cards.js?v=2', 'manifest.webmanifest', 'fonts/NanumSquareRoundR.woff2', 'fonts/NanumSquareRoundB.woff2', 'icons/fig-half-192.png', 'icons/fig-half-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('card-quest-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));

// Card pictures already seen are kept on the phone.
async function picture(req) {
  const c = await caches.open(PICS), hit = await c.match(req.url);
  if (hit) return hit;
  const r = await fetch(req);
  if (r.ok) {
    try {
      await c.put(req.url, r.clone());
      const keys = await c.keys();
      await Promise.all(keys.slice(0, Math.max(0, keys.length - MAX_PICS)).map(k => c.delete(k)));
    } catch { /* storage full: show the picture without keeping it */ }
  }
  return r;
}
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const from = new URL(e.request.url).origin;
  if (from === PIC_HOST) return e.respondWith(picture(e.request));
  if (from !== location.origin) return;
  const page = e.request.mode === 'navigate';
  const fromNet = () => fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(page ? './' : e.request, copy))); }
    return r;
  });
  e.respondWith(page ? fromNet().catch(() => caches.match('./')) : caches.match(e.request).then(r => r || fromNet()));
});
