const CACHE_NAME = 'igris-neet-v9';
const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './camstudy.js',
  './music.js',
  './guide.js',
  './guide-content-a.js',
  './guide-content-b.js',
  './ncert.js',
  './ncert-ch17.js',
  './ncert/fig17-1.jpg',
  './ncert/fig17-2.jpg',
  './ncert/fig17-3.jpg',
  './ncert/fig17-4.jpg',
  './ncert/fig17-5.jpg',
  './camstudy.css',
  './manifest.json'
];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      Promise.allSettled(CORE_ASSETS.map(url => cache.add(url)))
    )
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
      )
    ).then(() => clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;

  e.respondWith(
    fetch(e.request)
      .then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(e.request, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() =>
        caches.match(e.request).then(cached => cached || caches.match('./index.html'))
      )
  );
});

self.addEventListener('notificationclick', e => {
  // Focus timer notification stays in the bar; others close on tap
  if (e.notification.tag !== 'igris-focus-timer') e.notification.close();
  e.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
      for (const c of list) { if ('focus' in c) return c.focus(); }
      return clients.openWindow('./');
    })
  );
});
