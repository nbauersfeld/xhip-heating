// Nur die Seite selbst zwischenspeichern (startet auch ohne Netz und sagt dann "keine Verbindung").
// Nachrichten von ntfy nie: ein alter Stand saehe aus wie ein neuer
const SPEICHER = "heizung-2";
const SEITE = ["./", "manifest.webmanifest", "icon-192.png"];
// Neue Fassung sofort uebernehmen, nicht erst wenn die App ganz geschlossen war
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(SPEICHER).then(c => c.addAll(SEITE))); });
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("heizung-") && n !== SPEICHER).map(n => caches.delete(n))))
    .then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin || e.request.method !== "GET") return;   // ntfy: immer frisch
  // Beim Browser-Cache nachfragen lassen: GitHub erlaubt 10 min (max-age=600), so kam eine neue
  // Fassung bis zu 10 min spaeter an (07.12.: „über soll steht immer noch da“)
  e.respondWith(fetch(e.request, {cache: "no-cache"}).then(r => {
    const kopie = r.clone();
    caches.open(SPEICHER).then(c => c.put(e.request, kopie));
    return r;
  }).catch(() => caches.match(e.request)));
});
