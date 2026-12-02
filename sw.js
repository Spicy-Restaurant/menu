// 📲 Service Worker: بيستقبل إشعارات حالة الطلب والصفحة مقفولة
self.addEventListener('push', function (event) {
    let data = {};
    try { data = event.data ? event.data.json() : {}; } catch (e) { data = {}; }
    const title = data.title || 'Spicy 🌶️';
    event.waitUntil(self.registration.showNotification(title, {
      body: data.body || 'حالة طلبك اتغيرت',
      icon: 'logo.png',
      badge: 'logo.png',
      vibrate: [300, 150, 300, 150, 300],
      tag: data.tag || 'spicy-order',   // نفس الـ tag بيبدل الإشعار القديم بدل ما يتكرر
      renotify: true,
      data: { url: data.url || './' }
    }));
  });
  
  // لما الزبون يدوس على الإشعار نفتح صفحة التتبع
  self.addEventListener('notificationclick', function (event) {
    event.notification.close();
    const url = new URL((event.notification.data && event.notification.data.url) || './', self.registration.scope).href;
    event.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
      for (const c of list) { if (c.url === url && 'focus' in c) return c.focus(); }
      return clients.openWindow(url);
    }));
  });
  