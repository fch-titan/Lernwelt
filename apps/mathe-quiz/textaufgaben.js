// =====================================================================
//  TEXTAUFGABEN für das Mathe-Quiz
//
//  Kleine Rechengeschichten, die vorgelesen werden. Dazu gibt es ein
//  Bild aus Emojis, damit Leonie die Geschichte auch „sehen“ kann.
//
//  Neue Geschichten ergänzen: einfach unten bei PLUS_GESCHICHTEN oder
//  MINUS_GESCHICHTEN eine weitere Zeile im gleichen Muster hinzufügen.
//  Zahlen sind immer mindestens 2 – so stimmt die Grammatik
//  („2 Äpfel“ statt „1 Äpfel“).
// =====================================================================

// Wie oft eine Textaufgabe statt einer normalen Rechnung kommt (0.3 = 30 %)
const ANTEIL_TEXTAUFGABEN = 0.3;

// ---------- Personen ----------
// (KIND_NAME kommt aus js/einstellungen.js)
const PERSONEN = [KIND_NAME, "Mia", "Ben", "Tom", "Lina"];
const GEBER    = ["Mama", "Papa", "Oma", "Opa"];

// ---------- Dinge (bild = Emoji, name = Mehrzahl) ----------
const ESSEN = [
  { bild: "🍎", name: "Äpfel" },
  { bild: "🍓", name: "Erdbeeren" },
  { bild: "🍪", name: "Kekse" },
  { bild: "🍬", name: "Bonbons" },
  { bild: "🍌", name: "Bananen" },
  { bild: "🧁", name: "Muffins" }
];
const SACHEN = ESSEN.concat([
  { bild: "🎈", name: "Luftballons" },
  { bild: "✏️", name: "Stifte" },
  { bild: "🌸", name: "Blumen" },
  { bild: "⚽", name: "Bälle" }
]);
const TIERE = [
  { bild: "🐰", name: "Hasen",  weg: "hoppeln weg" },
  { bild: "🦆", name: "Enten",  weg: "watscheln weg" },
  { bild: "🐑", name: "Schafe", weg: "laufen weg" },
  { bild: "🐦", name: "Vögel",  weg: "fliegen weg" },
  { bild: "🐞", name: "Marienkäfer", weg: "krabbeln weg" }
];

// ---------- Die Geschichten ----------
// Jede Geschichte bekommt zwei Zahlen (a und b) und gibt den Text zurück.
const PLUS_GESCHICHTEN = [
  function (a, b) {
    const wer = zufallsElement(PERSONEN), von = zufallsElement(GEBER), ding = zufallsElement(SACHEN);
    return { ding: ding, text: wer + " hat " + a + " " + ding.name + ". " + von + " schenkt " + wer +
      " noch " + b + " " + ding.name + ". Wie viele " + ding.name + " hat " + wer + " jetzt?" };
  },
  function (a, b) {
    const tier = zufallsElement(TIERE);
    return { ding: tier, text: "Auf der Wiese sind " + a + " " + tier.name + ". Dann kommen " + b +
      " " + tier.name + " dazu. Wie viele " + tier.name + " sind es jetzt?" };
  },
  function (a, b) {
    const wer = zufallsElement(GEBER), ding = zufallsElement(ESSEN);
    return { ding: ding, text: "Im Korb liegen " + a + " " + ding.name + ". " + wer + " legt " + b +
      " " + ding.name + " dazu. Wie viele " + ding.name + " liegen jetzt im Korb?" };
  }
];

const MINUS_GESCHICHTEN = [
  function (a, b) {
    const wer = zufallsElement(PERSONEN), ding = zufallsElement(SACHEN);
    let freund = zufallsElement(PERSONEN);
    while (freund === wer) freund = zufallsElement(PERSONEN);
    return { ding: ding, text: wer + " hat " + a + " " + ding.name + ". " + wer + " gibt " + freund +
      " " + b + " " + ding.name + " ab. Wie viele " + ding.name + " hat " + wer + " noch?" };
  },
  function (a, b) {
    const tier = zufallsElement(TIERE);
    return { ding: tier, text: "Auf der Wiese sind " + a + " " + tier.name + ". " + b + " " +
      tier.name + " " + tier.weg + ". Wie viele " + tier.name + " sind noch da?" };
  },
  function (a, b) {
    const wer = zufallsElement(PERSONEN), ding = zufallsElement(ESSEN);
    return { ding: ding, text: "Auf dem Tisch liegen " + a + " " + ding.name + ". " + wer + " isst " +
      b + " " + ding.name + ". Wie viele " + ding.name + " liegen noch da?" };
  }
];

// ---------- Eine Textaufgabe bauen ----------
// Gibt das gleiche Format zurück wie eine normale Aufgabe, plus Bild.
function erzeugeTextaufgabe(einstellung) {
  const max = einstellung.bis;
  const istMinus = einstellung.minus && Math.random() < 0.5;
  let a, b, ergebnis, geschichte, zeichen;

  if (istMinus) {
    a = zufallsZahl(3, max);        // mindestens 3, damit b ≥ 2 und noch etwas übrig bleibt
    b = zufallsZahl(2, a - 1);
    ergebnis = a - b;
    zeichen = "−";
    geschichte = zufallsElement(MINUS_GESCHICHTEN)(a, b);
  } else {
    a = zufallsZahl(2, max - 2);
    b = zufallsZahl(2, max - a);
    ergebnis = a + b;
    zeichen = "+";
    geschichte = zufallsElement(PLUS_GESCHICHTEN)(a, b);
  }

  return {
    geschichte: geschichte.text, // wird angezeigt …
    anweisung: geschichte.text,  // … UND vorgelesen
    // Für das Bild: z. B. 3 🍎 + 2 🍎 (mathe-quiz.js zeichnet daraus Fünferreihen)
    bild: { emoji: geschichte.ding.bild, a: a, zeichen: zeichen, b: b },
    antworten: zahlAntworten(ergebnis, max)
  };
}
