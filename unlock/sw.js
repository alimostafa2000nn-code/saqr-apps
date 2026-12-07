/*
  Service worker بسيط جدًا، ووظيفته الوحيدة إن المتصفح يسمح بتثبيت التطبيق.
  - مفيش cache خالص: كل طلب بيروح للشبكة ويرجع زي ما هو.
  - مفيش push، مفيش sync، مفيش أي شغل في الخلفية.
  - مفيش أي بيانات بتتخزن على الجهاز.
  لو التطبيق اشتغل واتثبّت من غير الملف ده، ينفع يتمسح من غير أي أثر.
*/
self.addEventListener('install', function () {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', function (event) {
  event.respondWith(fetch(event.request));
});
