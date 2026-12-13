// =====================================================================
//  LISTE ALLER APPS
//  Hier trägst du jede App ein. Das Dashboard baut daraus die Kacheln.
//
//  Felder pro App:
//    name   – kurzes Wort unter dem Symbol (für Leonie)
//    symbol – ein Emoji als Bild
//    farbe  – Hintergrundfarbe der Kachel
//    pfad   – Ordner der App (mit index.html darin)
//    aktiv  – true = App ist fertig und lässt sich öffnen
//             false = Kachel zeigt „Kommt bald“
//    id          – (nur für Apps mit Leveln) kurzer Name zum Speichern des Levels
//    levelAnzahl – (nur für Apps mit Leveln) wie viele Level es gibt
//
//  Hinweis: Das ist eine .js-Datei statt apps.json, damit das
//  Dashboard auch per Doppelklick auf index.html funktioniert
//  (Browser blockieren das Laden von .json-Dateien ohne Server).
// =====================================================================

const APPS = [
  {
    name: "Rechnen",
    symbol: "🧮",
    farbe: "#7cc6fe",
    pfad: "apps/mathe-quiz/",
    aktiv: true,
    id: "mathe-quiz",
    levelAnzahl: 3
  },
  {
    name: "Lesen",
    symbol: "📖",
    farbe: "#ffd966",
    pfad: "apps/lesen/",
    aktiv: true,
    id: "lesen",
    levelAnzahl: 3
  },
  {
    name: "Buchstaben",
    symbol: "🔤",
    farbe: "#ffb4a2",
    pfad: "apps/buchstaben/",
    aktiv: false
  },
  {
    name: "Zahlen",
    symbol: "🔢",
    farbe: "#b5e48c",
    pfad: "apps/zahlen/",
    aktiv: false
  }
];
