// Ordensland – Service Worker (wird beim Build erzeugt)
const CACHE = "ordensland-6687eb90517f";
const FILES = ["./","assets/alegreya-sans-latin-400-normal-DtLlO8BS.woff2","assets/alegreya-sans-latin-500-normal-DS713u5J.woff2","assets/alegreya-sans-latin-700-normal-DEbcy2sF.woff2","assets/alegreya-sans-latin-ext-400-normal-D7N6b6bd.woff2","assets/alegreya-sans-latin-ext-500-normal-TH5u60nj.woff2","assets/alegreya-sans-latin-ext-700-normal-HuHd3-Mg.woff2","assets/alegreya-sc-latin-500-normal-4QwauZv7.woff2","assets/alegreya-sc-latin-700-normal-ztAmjLTs.woff2","assets/alegreya-sc-latin-ext-500-normal-BoL9217j.woff2","assets/alegreya-sc-latin-ext-700-normal-JDWM693b.woff2","assets/eisenhut-elbing-CvZ0K33V.webp","assets/eisenhut-plemieta-n63TgvSR.webp","assets/gambeson-morganbibel-B1wLgknw.webp","assets/index-C--7crsN.js","assets/index-iCwvAY1n.css","assets/kettenhaube-visby-DnicXsLv.webp","assets/schild-konrad-DOwbwCIS.webp","assets/schuh-amsterdam-BwkBVWxF.webp","assets/spiess-london-CCDODvQJ.webp","manifest.webmanifest","icons/apple-touch-icon.png","icons/favicon-32.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('ordensland-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data === 'neu') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') { e.respondWith(caches.open(CACHE).then(c => c.match('./')).then(m => m || fetch(r))); return; }
  e.respondWith(caches.open(CACHE).then(c => c.match(r, { ignoreSearch: true })).then(m => m || fetch(r)));
});
