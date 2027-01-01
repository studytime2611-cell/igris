const CACHE_NAME = 'igris-neet-v44';
const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './pyq.js',
  './backup.js',
  './upgrade.js',
  './habits.js',
  './habits.css',
  './habits-bg.jpg',
  './cal-bg.jpg',
  './bg-focus.jpg',
  './bg-practice.jpg',
  './bg-subject.jpg',
  './camstudy.js',
  './music.js',
  './guide.js',
  './guide-content-a.js',
  './guide-content-b.js',
  './ncert.js',
  './ncert-img-2.js',
  './ncert-ch2.js',
  './ncert-img-6.js',
  './ncert-img-c11-5.js',
  './ncert-ch6.js',
  './ncert-c11-ch5.js',
  './ncert-ch17.js',
  './ncert-img-17.js',
  './ncert-img-15.js',
  './ncert-ch15.js',
  './ncert-ch10.js',
  './ncert-img-10.js',
  './ncert-ch4.js',
  './ncert-img-4.js',
  './ncert-ch5.js',
  './ncert-img-5.js',
  './ncert-ch8.js',
  './ncert-img-8.js',
  './ncert-ch5-phy.js',
  './ncert-img-5-phy.js',
  './journal.js',
  './journal.css',
  './camstudy.css',
  './manifest.json',
  './theme-dark.css',
  './theme-dark.js',
  './lectures.js',
  './lectures.json'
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
  // page itself: network first, so a new upload shows up; cache only when offline/slow
  if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request.url, { cache: 'no-cache', signal: AbortSignal.timeout(5000) }).then(res => {
        if (!res.ok) throw new Error(res.status);
        const copy = res.clone();
        caches.open(CACHE_NAME).then(c => c.put(e.request, copy)).catch(() => {});
        return res;
      }).catch(async () => (await caches.match(e.request, { ignoreSearch: true })) || caches.match('./index.html'))
    );
    return;
  }
  e.respondWith(
    caches.match(e.request).then(cached => {
      if (cached) return cached;
      return fetch(e.request).then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(e.request, copy)).catch(() => {});
        }
        return res;
      }).catch(async () => {
        // offline: same file with another ?v=, and index.html only for page loads
        const hit = await caches.match(e.request, { ignoreSearch: true });
        if (hit) return hit;
        return e.request.mode === 'navigate' ? caches.match('./index.html') : Response.error();
      });
    })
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
