// =====================================================================
//  FORTSCHRITT: Sterne und Level – gemeinsam für alle Apps
//
//  Alles wird im „localStorage“ des Browsers gespeichert. Das ist ein
//  kleiner Speicher nur auf diesem Gerät – nichts geht ins Internet.
//
//  Benutzung in einer App, z. B. im Mathe-Quiz:
//    holeSterne()                  → wie viele Sterne insgesamt
//    sterneDazu(5)                 → 5 Sterne gutschreiben
//    holeLevel("mathe-quiz")       → aktuelles Level dieser App (Start: 1)
//    setzeLevel("mathe-quiz", 2)   → Level ändern
// =====================================================================

// Unter diesem Namen liegt alles im Speicher
const SPEICHER_NAME = "lernwelt-fortschritt";

// Liest den gespeicherten Stand (oder einen leeren Anfangs-Stand)
function ladeFortschritt() {
  try {
    const text = localStorage.getItem(SPEICHER_NAME);
    if (text) return JSON.parse(text);
  } catch (fehler) {
    // Falls der Speicher nicht lesbar ist: einfach neu anfangen
  }
  return { sterne: 0, level: {} };
}

// Schreibt den Stand zurück in den Speicher
function speichereFortschritt(stand) {
  try {
    localStorage.setItem(SPEICHER_NAME, JSON.stringify(stand));
  } catch (fehler) {
    // Speichern nicht möglich (z. B. privater Modus) – dann eben nicht
  }
}

// ---------- Sterne ----------
function holeSterne() {
  return ladeFortschritt().sterne;
}

function sterneDazu(anzahl) {
  const stand = ladeFortschritt();
  stand.sterne = stand.sterne + anzahl;
  speichereFortschritt(stand);
  return stand.sterne;
}

// ---------- Level (eins pro App) ----------
function holeLevel(appId) {
  return ladeFortschritt().level[appId] || 1;
}

function setzeLevel(appId, neuesLevel) {
  const stand = ladeFortschritt();
  stand.level[appId] = neuesLevel;
  speichereFortschritt(stand);
}

// Baut eine kleine Level-Anzeige aus Punkten, z. B. Level 2 von 3 → „🟢🟢⚪“
function levelPunkte(level, anzahlLevel) {
  let text = "";
  for (let i = 1; i <= anzahlLevel; i++) {
    text += (i <= level) ? "🟢" : "⚪";
  }
  return text;
}
