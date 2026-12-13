// =====================================================================
//  MATHE-QUIZ
//  Eine Runde = 10 Aufgaben. Pro Aufgabe 3 Antwort-Knöpfe.
// =====================================================================

// ---------- Die Level: was ist wie schwer? ----------
// Hier kannst du später leicht weitere Level ergänzen.
const LEVELS = {
  1: { name: "Plus und Minus bis 10", bis: 10, minus: true },
  2: { name: "Plus bis 20",           bis: 20, minus: false },
  3: { name: "Plus und Minus bis 20", bis: 20, minus: true }
};

// Unter diesem Namen speichert das zentrale Level-System (fortschritt.js)
// das Level dieser App. Muss zur „id“ in js/apps.js passen.
const APP_ID = "mathe-quiz";
const ANZAHL_LEVEL = Object.keys(LEVELS).length;

// Aktuelles Level aus dem Speicher holen (beim ersten Mal: 1)
// (Math.min sorgt dafür, dass es nie ein Level gibt, das gar nicht existiert)
let level = Math.min(holeLevel(APP_ID), ANZAHL_LEVEL);

const AUFGABEN_PRO_RUNDE = 10;

// ---------- Merker für die laufende Runde ----------
let nummer = 0;            // die wievielte Aufgabe gerade dran ist
let aktuelleAufgabe;       // { text, sprechen, ergebnis }
let ersterVersuch = true;  // noch kein Fehler bei dieser Aufgabe?
let sterne = [];           // pro Aufgabe ⭐ (sofort richtig) oder 🌱 (geübt)
let wartet = false;        // true = kurze Pause nach richtiger Antwort

// ---------- Elemente aus der HTML-Seite holen ----------
const startBildschirm = document.getElementById("start");
const quizBildschirm  = document.getElementById("quiz");
const endeBildschirm  = document.getElementById("ende");
const aufgabeFeld     = document.getElementById("aufgabe");
const antwortenFeld   = document.getElementById("antworten");
const rueckmeldung    = document.getElementById("rueckmeldung");
const balken          = document.getElementById("balken");

const levelFrage      = document.getElementById("level-frage");
const nochmalKnopf    = document.getElementById("nochmal");

zeigeLevelAnzeige();

// ---------- Knöpfe verbinden ----------
document.getElementById("los").addEventListener("click", starteRunde);
nochmalKnopf.addEventListener("click", starteRunde);
document.getElementById("schwerer").addEventListener("click", function () {
  level = level + 1;
  setzeLevel(APP_ID, level);
  zeigeLevelAnzeige();
  vorlesen("Super mutig, " + KIND_NAME + "! Jetzt wird es ein bisschen schwerer.");
  frageBeantwortet();
});
document.getElementById("bleiben").addEventListener("click", function () {
  vorlesen("Alles klar! Es bleibt so.");
  frageBeantwortet();
});
document.getElementById("nochmal-hoeren").addEventListener("click", function () {
  vorlesen(aktuelleAufgabe.sprechen);
});

// =====================================================================
//  Ablauf
// =====================================================================

function starteRunde() {
  nummer = 0;
  sterne = [];
  zeigeBildschirm(quizBildschirm);
  naechsteAufgabe();
}

function naechsteAufgabe() {
  nummer = nummer + 1;
  ersterVersuch = true;
  wartet = false;
  rueckmeldung.textContent = "";

  // Fortschrittsbalken: z. B. Aufgabe 3 von 10 → 20 % geschafft
  balken.style.width = ((nummer - 1) / AUFGABEN_PRO_RUNDE * 100) + "%";

  // Manchmal eine Textaufgabe (siehe textaufgaben.js), sonst eine normale Rechnung
  if (Math.random() < ANTEIL_TEXTAUFGABEN) {
    aktuelleAufgabe = erzeugeTextaufgabe(LEVELS[level]);
  } else {
    aktuelleAufgabe = erzeugeAufgabe(LEVELS[level]);
  }
  zeigeAufgabe(aktuelleAufgabe);
  zeigeAntwortKnoepfe(aktuelleAufgabe.ergebnis, LEVELS[level].bis);
  vorlesen(aktuelleAufgabe.sprechen);
}

// Was passiert, wenn Leonie auf eine Antwort tippt
function antwortGewaehlt(knopf, zahl) {
  if (wartet) return; // während der Lob-Pause nichts annehmen

  if (zahl === aktuelleAufgabe.ergebnis) {
    // ---- RICHTIG ----
    wartet = true;
    knopf.classList.add("richtig");
    sterne.push(ersterVersuch ? "⭐" : "🌱");
    const lob = zufallsLob(); // aus einstellungen.js, manchmal mit Namen
    rueckmeldung.textContent = lob + " 🎉";
    vorlesen(lob);
    konfetti();

    // Kurz warten, dann weiter (oder Runde fertig)
    setTimeout(function () {
      if (nummer < AUFGABEN_PRO_RUNDE) {
        naechsteAufgabe();
      } else {
        rundeFertig();
      }
    }, 1500);
  } else {
    // ---- FALSCH: freundlich bleiben, nochmal probieren ----
    ersterVersuch = false;
    knopf.classList.add("falsch");
    knopf.disabled = true; // diese Antwort ist raus
    rueckmeldung.textContent = "Versuch es nochmal! 💪";
    vorlesen("Versuch es nochmal!");
  }
}

function rundeFertig() {
  balken.style.width = "100%";
  document.getElementById("sterne").textContent = sterne.join(" ");

  // Jede sofort richtige Aufgabe (⭐) bringt einen Stern für die Sammlung
  const neueSterne = sterne.filter(function (s) { return s === "⭐"; }).length;
  sterneDazu(neueSterne);
  document.getElementById("sterne-gewonnen").textContent = "+" + neueSterne + " ⭐";

  let ansage = "Super gemacht, " + KIND_NAME + "! Du hast " + neueSterne + " Sterne gesammelt!";

  // Gibt es noch ein schwereres Level? Dann fragen – Leonie entscheidet selbst.
  if (level < ANZAHL_LEVEL) {
    levelFrage.classList.remove("versteckt");
    nochmalKnopf.classList.add("versteckt");
    ansage += " Möchtest du beim nächsten Mal schwerer spielen?";
  } else {
    levelFrage.classList.add("versteckt");
    nochmalKnopf.classList.remove("versteckt");
  }

  zeigeBildschirm(endeBildschirm);
  vorlesen(ansage);
  konfetti();
}

// Nach der Antwort auf „Schwerer?“: Frage weg, „Nochmal“-Knopf her
function frageBeantwortet() {
  levelFrage.classList.add("versteckt");
  nochmalKnopf.classList.remove("versteckt");
}

// Zeigt auf dem Startbildschirm das Level, z. B. „🟢🟢⚪ Plus bis 20“
function zeigeLevelAnzeige() {
  document.getElementById("level-anzeige").textContent =
    levelPunkte(level, ANZAHL_LEVEL) + "  " + LEVELS[level].name;
}

// =====================================================================
//  Hilfsfunktionen
// =====================================================================

// Baut eine zufällige Aufgabe passend zum Level
function erzeugeAufgabe(einstellung) {
  const max = einstellung.bis;
  // Bei Leveln mit Minus: halbe-halbe Plus oder Minus
  const istMinus = einstellung.minus && Math.random() < 0.5;

  if (istMinus) {
    const a = zufallsZahl(2, max);     // z. B. 7
    const b = zufallsZahl(1, a);       // z. B. 3  (nie mehr als a → kein Minus-Ergebnis)
    return { text: a + " − " + b + " = ?", sprechen: "Wie viel ist " + a + " minus " + b + "?", ergebnis: a - b };
  } else {
    const a = zufallsZahl(1, max - 1); // z. B. 4
    const b = zufallsZahl(1, max - a); // z. B. 5  (Summe bleibt ≤ max)
    return { text: a + " + " + b + " = ?", sprechen: "Wie viel ist " + a + " plus " + b + "?", ergebnis: a + b };
  }
}

// Zeigt die Aufgabe an: entweder „3 + 4 = ?“ oder Geschichte + Bild
function zeigeAufgabe(aufgabe) {
  aufgabeFeld.innerHTML = "";
  if (aufgabe.geschichte) {
    aufgabeFeld.classList.add("text-aufgabe");
    const text = document.createElement("p");
    text.className = "geschichte";
    text.textContent = aufgabe.geschichte;
    // Bild: zwei Gruppen in Fünferreihen, dazwischen + oder −
    const bild = document.createElement("div");
    bild.className = "geschichte-bild";
    bild.appendChild(emojiGruppe(aufgabe.bild.emoji, aufgabe.bild.a));
    const zeichen = document.createElement("span");
    zeichen.className = "bild-zeichen";
    zeichen.textContent = aufgabe.bild.zeichen;
    bild.appendChild(zeichen);
    bild.appendChild(emojiGruppe(aufgabe.bild.emoji, aufgabe.bild.b));
    aufgabeFeld.appendChild(text);
    aufgabeFeld.appendChild(bild);
  } else {
    aufgabeFeld.classList.remove("text-aufgabe");
    aufgabeFeld.textContent = aufgabe.text;
  }
}

// Baut eine Gruppe aus gleichen Emojis, immer 5 pro Reihe (leichter zu zählen)
function emojiGruppe(emoji, anzahl) {
  const gruppe = document.createElement("div");
  gruppe.className = "emoji-gruppe";
  for (let i = 0; i < anzahl; i++) {
    const teil = document.createElement("span");
    teil.textContent = emoji;
    gruppe.appendChild(teil);
  }
  return gruppe;
}

// Erzeugt 3 Knöpfe: die richtige Zahl und 2 ähnliche falsche Zahlen
function zeigeAntwortKnoepfe(richtig, max) {
  const zahlen = [richtig];
  while (zahlen.length < 3) {
    // falsche Zahl in der Nähe der richtigen (±1 bis ±3)
    const falsch = richtig + zufallsZahl(-3, 3);
    if (falsch >= 0 && falsch <= max && !zahlen.includes(falsch)) {
      zahlen.push(falsch);
    }
  }
  mischen(zahlen);

  antwortenFeld.innerHTML = "";
  zahlen.forEach(function (zahl) {
    const knopf = document.createElement("button");
    knopf.className = "antwort";
    knopf.textContent = zahl;
    knopf.addEventListener("click", function () { antwortGewaehlt(knopf, zahl); });
    antwortenFeld.appendChild(knopf);
  });
}

// Zeigt genau einen der drei Bildschirme an
function zeigeBildschirm(welcher) {
  [startBildschirm, quizBildschirm, endeBildschirm].forEach(function (b) {
    b.classList.add("versteckt");
  });
  welcher.classList.remove("versteckt");
}

// Lässt ein paar bunte Emojis von oben herunterfallen
function konfetti() {
  const teile = ["🎉", "⭐", "🎈", "✨", "🌈"];
  for (let i = 0; i < 12; i++) {
    const stueck = document.createElement("div");
    stueck.className = "konfetti";
    stueck.textContent = zufallsElement(teile);
    stueck.style.left = zufallsZahl(0, 95) + "vw";
    stueck.style.animationDelay = (Math.random() * 0.4) + "s";
    document.body.appendChild(stueck);
    // nach dem Fallen wieder entfernen
    setTimeout(function () { stueck.remove(); }, 2200);
  }
}

// Zufällige ganze Zahl von min bis max (beide eingeschlossen)
function zufallsZahl(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function zufallsElement(liste) {
  return liste[Math.floor(Math.random() * liste.length)];
}

// Bringt eine Liste in zufällige Reihenfolge
function mischen(liste) {
  for (let i = liste.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = liste[i];
    liste[i] = liste[j];
    liste[j] = tmp;
  }
}
