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
//    rundeGespielt("lesen", 8)     → Runde fertig: Sterne + Statistik merken
//
//  Für den Eltern-Bereich:
//    holeStatistik("lesen")        → { runden, sterne, zuletzt }
//    setzeSterne(0)                → Sterne-Zahl direkt setzen
//    allesZuruecksetzen()          → kompletten Fortschritt löschen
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
  return { sterne: 0, level: {}, statistik: {} };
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

// ---------- Statistik (für den Eltern-Bereich) ----------
// Wird am Ende jeder Runde aufgerufen: Sterne gutschreiben und merken,
// wie oft und wann zuletzt gespielt wurde.
function rundeGespielt(appId, neueSterne) {
  const stand = ladeFortschritt();
  stand.sterne = stand.sterne + neueSterne;
  if (!stand.statistik) stand.statistik = {};
  const s = stand.statistik[appId] || { runden: 0, sterne: 0, zuletzt: null };
  s.runden = s.runden + 1;
  s.sterne = s.sterne + neueSterne;
  s.zuletzt = new Date().toISOString();
  stand.statistik[appId] = s;
  speichereFortschritt(stand);
}

function holeStatistik(appId) {
  const stand = ladeFortschritt();
  return (stand.statistik && stand.statistik[appId]) || { runden: 0, sterne: 0, zuletzt: null };
}

function setzeSterne(anzahl) {
  const stand = ladeFortschritt();
  stand.sterne = Math.max(0, anzahl);
  speichereFortschritt(stand);
}

function allesZuruecksetzen() {
  try {
    localStorage.removeItem(SPEICHER_NAME);
  } catch (fehler) {
    // nichts zu tun
  }
}
