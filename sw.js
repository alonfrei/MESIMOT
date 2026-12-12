// service worker מינימלי – מאפשר התקנה כאפליקציה (אנדרואיד/Chrome)
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response('<meta charset=utf-8><p style="font:18px sans-serif;text-align:center;margin-top:40vh" dir=rtl>אין חיבור לאינטרנט</p>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data.json(); } catch (_) { d = { title: 'משימות', body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'משימות', { body: d.body || '', icon: 'icon-192.png', badge: 'icon-192.png', tag: d.tag, dir: 'rtl', lang: 'he', data: { url: d.url || './' } }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(ws => {
    for (const w of ws) if ('focus' in w) return w.focus();
    return self.clients.openWindow(e.notification.data && e.notification.data.url || './');
  }));
});
