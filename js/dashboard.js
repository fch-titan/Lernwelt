// =====================================================================
//  DASHBOARD: baut aus der Liste APPS (in apps.js) die Kacheln
// =====================================================================

// Der Bereich in index.html, in den die Kacheln kommen
const bereich = document.getElementById("kacheln");
const hinweis = document.getElementById("hinweis");

// Begrüßung mit Namen (aus einstellungen.js)
document.getElementById("begruessung").textContent = "Hallo " + KIND_NAME + "! 👋";

// Gesammelte Sterne anzeigen (aus fortschritt.js)
const sterneZaehler = document.getElementById("sterne-zaehler");
sterneZaehler.textContent = "⭐ " + holeSterne();

// ---------- Versteckter Zugang zum Eltern-Bereich ----------
// 2 Sekunden auf den Sterne-Zähler drücken → eltern.html
// (Ein kurzes Tippen macht nichts, so kommt Leonie nicht aus Versehen hin.)
let druckTimer = null;
function druckStart(ereignis) {
  ereignis.preventDefault();
  druckTimer = setTimeout(function () {
    window.location.href = "eltern.html";
  }, 2000);
}
function druckEnde() {
  clearTimeout(druckTimer);
}
sterneZaehler.addEventListener("pointerdown", druckStart);
sterneZaehler.addEventListener("pointerup", druckEnde);
sterneZaehler.addEventListener("pointerleave", druckEnde);
sterneZaehler.addEventListener("pointercancel", druckEnde);
// Auf dem iPad kein Kontextmenü bei langem Drücken
sterneZaehler.addEventListener("contextmenu", function (e) { e.preventDefault(); });

// Für jede App in der Liste eine Kachel bauen
APPS.forEach(function (app) {
  // Die Kachel ist ein Knopf (gut für Maus UND Touch)
  const kachel = document.createElement("button");
  kachel.className = "kachel";
  kachel.style.background = app.farbe;

  // Inhalt: großes Symbol + kurzes Wort
  let inhalt =
    '<span class="kachel-symbol">' + app.symbol + "</span>" +
    '<span class="kachel-name">' + app.name + "</span>";

  // Apps mit Leveln: Punkte zeigen, z. B. 🟢⚪⚪ = Level 1 von 3
  if (app.aktiv && app.levelAnzahl) {
    inhalt += '<span class="kachel-level">' +
      levelPunkte(holeLevel(app.id), app.levelAnzahl) + "</span>";
  }
  kachel.innerHTML = inhalt;

  if (app.aktiv) {
    // Fertige App: beim Tippen dorthin wechseln
    kachel.addEventListener("click", function () {
      window.location.href = app.pfad + "index.html";
    });
  } else {
    // Noch nicht fertig: blass anzeigen und „Kommt bald!“ zeigen
    kachel.classList.add("bald");
    kachel.addEventListener("click", zeigeKommtBald);
  }

  bereich.appendChild(kachel);
});

// Zeigt die Sprechblase kurz an und blendet sie wieder aus
let timer;
function zeigeKommtBald() {
  hinweis.textContent = "Kommt bald! 🌱";
  hinweis.classList.add("sichtbar");
  clearTimeout(timer);
  timer = setTimeout(function () {
    hinweis.classList.remove("sichtbar");
  }, 2000); // nach 2 Sekunden wieder weg
}

// Offline-Helfer anmelden (siehe sw.js). Klappt nur über https oder
// localhost – beim Öffnen per Doppelklick wird das still übersprungen.
if ("serviceWorker" in navigator && location.protocol !== "file:") {
  navigator.serviceWorker.register("sw.js");
}

// Wenn man mit „Zurück“ aus einer App kommt, zeigt Safari manchmal die
// alte, zwischengespeicherte Seite. Dann neu laden, damit Sterne und
// Level aktuell sind.
window.addEventListener("pageshow", function (ereignis) {
  if (ereignis.persisted) window.location.reload();
});
