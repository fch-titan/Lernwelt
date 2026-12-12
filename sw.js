// =====================================================================
//  OFFLINE-HELFER („Service Worker“)
//
//  Ein kleines Programm, das der Browser im Hintergrund laufen lässt.
//  Es merkt sich jede Datei, die einmal geladen wurde (Seiten, Bilder,
//  Skripte). Ohne Internet liefert es dann die gemerkte Version.
//
//  Regel: „Erst Internet, sonst Gedächtnis“
//   → Mit Internet bekommt Leonie immer die neueste Version.
//   → Ohne Internet läuft alles, was sie schon einmal geöffnet hatte.
//
//  Funktioniert nur über https (z. B. GitHub Pages) oder localhost,
//  nicht beim Öffnen per Doppelklick – das ist normal.
// =====================================================================

const SPEICHER = "lernwelt-offline";

// Diese Dateien gleich beim ersten Besuch merken (das Dashboard)
const GRUNDDATEIEN = [
  "./",
  "./index.html",
  "./css/style.css",
  "./js/apps.js",
  "./js/dashboard.js",
  "./js/einstellungen.js",
  "./js/fortschritt.js",
  "./js/vorlesen.js",
  "./manifest.json",
  "./assets/icons/icon-180.png"
];

// Beim Installieren: Grunddateien in den Speicher legen
self.addEventListener("install", function (ereignis) {
  ereignis.waitUntil(
    caches.open(SPEICHER).then(function (speicher) {
      return speicher.addAll(GRUNDDATEIEN);
    })
  );
  self.skipWaiting(); // sofort aktiv werden
});

self.addEventListener("activate", function (ereignis) {
  ereignis.waitUntil(self.clients.claim());
});

// Bei jeder Anfrage: erst Internet versuchen, sonst aus dem Speicher
self.addEventListener("fetch", function (ereignis) {
  if (ereignis.request.method !== "GET") return;

  ereignis.respondWith(
    fetch(ereignis.request)
      .then(function (antwort) {
        // Frische Kopie merken für später
        const kopie = antwort.clone();
        caches.open(SPEICHER).then(function (speicher) {
          speicher.put(ereignis.request, kopie);
        });
        return antwort;
      })
      .catch(function () {
        // Kein Internet → gemerkte Version liefern
        return caches.match(ereignis.request, { ignoreSearch: true });
      })
  );
});
