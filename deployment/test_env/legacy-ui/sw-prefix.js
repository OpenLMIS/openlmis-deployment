// Added before the old UI's own worker: leaves the new UI and the API to the network.
self.addEventListener('fetch', function (event) {
  var path = new URL(event.request.url).pathname;
  if (path === '/v2' || path.indexOf('/v2/') === 0 || path.indexOf('/api/') === 0) {
    event.stopImmediatePropagation();
  } else if (path === '/' && event.request.mode === 'navigate') {
    event.stopImmediatePropagation();
    event.respondWith(fetch(event.request).catch(function () {
      return Response.redirect('/v2/', 302);
    }));
  }
});
// Replaces the old UI's start page that browsers saved for "/".
self.addEventListener('install', function (event) {
  event.waitUntil(fetch('/', { cache: 'reload' }).catch(function () {}));
});
