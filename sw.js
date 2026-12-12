// service worker מינימלי – מאפשר התקנה כאפליקציה (אנדרואיד/Chrome)
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response('<meta charset=utf-8><p style="font:18px sans-serif;text-align:center;margin-top:40vh" dir=rtl>אין חיבור לאינטרנט</p>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
