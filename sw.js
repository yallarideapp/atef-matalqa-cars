// The helper behind the showroom when it is an app on a phone. Everything is asked from the network, so a new car or price is seen at
// once. Without a connection it answers with one page that says so, and shows no price. It never touches /api/ or the admin panel.
const KEPT = 'atef-matalqa-1';
const HOME = new URL('./', self.location).href;
const OFFLINE = `${HOME}offline.html`;
self.addEventListener('install', (event) => event.waitUntil(caches.open(KEPT).then((box) => box.addAll([new Request(OFFLINE, { cache: 'reload' }), `${HOME}assets/icon-192.png`])).then(() => self.skipWaiting())));
// Other sites may live on the same address (a public preview does), so only its own box is removed.
self.addEventListener('activate', (event) => event.waitUntil(caches.keys().then((names) => Promise.all(names.filter((name) => name.startsWith('atef-matalqa-') && name !== KEPT).map((name) => caches.delete(name)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (event) => {
  const { request } = event; const address = request.url;
  if (request.method !== 'GET' || !address.startsWith(HOME) || /^(api|admin)(\/|\?|$)/.test(address.slice(HOME.length))) return;
  if (request.mode === 'navigate') event.respondWith(fetch(request).catch(() => caches.match(OFFLINE)));
  else if (address === `${HOME}assets/icon-192.png`) event.respondWith(fetch(request).catch(() => caches.match(address)));
});
