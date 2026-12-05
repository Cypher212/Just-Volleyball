const CACHE_NAME = 'violet-vault-pages-v8';
const BASE_URL = new URL('./', self.location.href);
const BASE_PATH = BASE_URL.pathname;
const ASSETS = ["index.html","app.webmanifest","skin-maker-icon.svg","skin-images/asta.png","skin-images/atsumu.png","skin-images/avatar.png","skin-images/batman-beyond.png","skin-images/buzz-lightyear.png","skin-images/charizar-x.png","skin-images/chopper.png","skin-images/colossal.png","skin-images/cool-squirtle.png","skin-images/don-ramon.png","skin-images/frieren.png","skin-images/gear-5-luffy.png","skin-images/gojo.png","skin-images/greninja.png","skin-images/hatsune-miku.png","skin-images/hinata.png","skin-images/hitori-gotoh.png","skin-images/homer.png","skin-images/hornet.png","skin-images/itachi.png","skin-images/itadori-yuji.png","skin-images/johnny-joestar.png","skin-images/joker.png","skin-images/kageyama.png","skin-images/kakashi.png","skin-images/knuckles.png","skin-images/lebrooooon.png","skin-images/lee-sin.png","skin-images/lucario.png","skin-images/mahoraga.png","skin-images/megumin.png","skin-images/mewtwo.png","skin-images/michael-jackson.png","skin-images/minato.png","skin-images/nishinoya.png","skin-images/no-face.png","skin-images/omni-man.png","skin-images/penny.png","skin-images/piccolo.png","skin-images/red-pikmin.png","skin-images/reze.png","skin-images/robin.png","skin-images/seitama.png","skin-images/shrek.png","skin-images/spider-man.png","skin-images/sportacus.png","skin-images/teemo.png","skin-images/the-knight.png","skin-images/truth.png","skin-images/tungtung.png"].map(path => new URL(path, BASE_URL).toString());
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting())));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('violet-vault-pages-') && key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim())));
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin || !requestUrl.pathname.startsWith(BASE_PATH)) return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    if (response.ok) { const copy = response.clone(); caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy)); }
    return response;
  }).catch(() => caches.match(new URL('index.html', BASE_URL).toString()))));
});