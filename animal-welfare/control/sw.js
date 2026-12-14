self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function (e) {
  if (e.request.mode !== "navigate") return;
  e.respondWith(fetch(e.request).catch(function () {
    return new Response('<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><body style="margin:0;background:#0B2545;color:#F3F5F8;font-family:Calibri,Carlito,sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;text-align:center;padding:24px"><div><h2>No connection</h2><p>Open the app again when the phone is online.</p></div>', { headers: { "Content-Type": "text/html; charset=utf-8" } });
  }));
});
