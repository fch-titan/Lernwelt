// =====================================================================
//  LESEN-APP
//  Eine Runde = 10 Aufgaben. Je nach Level:
//   Level 1: Silbe hören → die richtige geschriebene Silbe antippen
//   Level 2: kurzes Wort lesen → das passende Bild antippen
//   Level 3: langes Wort lesen → das passende Bild antippen
// =====================================================================

const LEVELS = {
  1: { name: "Silben finden",  art: "silbe" },
  2: { name: "Kurze Wörter",   art: "wort", woerter: KURZE_WOERTER },
  3: { name: "Lange Wörter",   art: "wort", woerter: LANGE_WOERTER }
};

// Muss zur „id“ in js/apps.js passen (darunter wird das Level gespeichert)
const APP_ID = "lesen";
const ANZAHL_LEVEL = Object.keys(LEVELS).length;
let level = Math.min(holeLevel(APP_ID), ANZAHL_LEVEL);

const AUFGABEN_PRO_RUNDE = 10;

// ---------- Merker für die laufende Runde ----------
let nummer = 0;
let aktuelleAufgabe;       // siehe erzeugeAufgabe()
let ersterVersuch = true;
let sterne = [];           // pro Aufgabe ⭐ (sofort richtig) oder 🌱 (geübt)
let wartet = false;
let zuletzt = [];          // die letzten Wörter/Silben, damit nichts gleich wiederkommt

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
  vorlesen(aktuelleAufgabe.anweisung);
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
  balken.style.width = ((nummer - 1) / AUFGABEN_PRO_RUNDE * 100) + "%";

  aktuelleAufgabe = erzeugeAufgabe(LEVELS[level]);
  zeigeAufgabe(aktuelleAufgabe);
  zeigeAntwortKnoepfe(aktuelleAufgabe);

  // Silben: immer vorlesen (sonst weiß Leonie nicht, was sie suchen soll).
  // Wörter: das Wort selbst NICHT vorlesen – sie soll es ja lesen!
  // Nur bei der ersten Aufgabe kommt die Anleitung.
  if (aktuelleAufgabe.art === "silbe" || nummer === 1) {
    vorlesen(aktuelleAufgabe.anweisung);
  }
}

// Was passiert, wenn Leonie auf eine Antwort tippt
function antwortGewaehlt(knopf, istRichtig) {
  if (wartet) return;

  if (istRichtig) {
    wartet = true;
    knopf.classList.add("richtig");
    sterne.push(ersterVersuch ? "⭐" : "🌱");
    const lob = zufallsLob();
    rueckmeldung.textContent = lob + " 🎉";
    // Bei Wörtern zur Belohnung das Wort laut vorlesen: „Super! Oma!“
    vorlesen(aktuelleAufgabe.art === "wort" ? lob + " " + aktuelleAufgabe.loesung + "!" : lob);
    konfetti();

    setTimeout(function () {
      if (nummer < AUFGABEN_PRO_RUNDE) {
        naechsteAufgabe();
      } else {
        rundeFertig();
      }
    }, 1800);
  } else {
    ersterVersuch = false;
    knopf.classList.add("falsch");
    knopf.disabled = true;
    rueckmeldung.textContent = "Versuch es nochmal! 💪";
    if (aktuelleAufgabe.art === "wort") {
      // Hilfe: das Wort langsam in Silben vorlesen, z. B. „To – ma – te“
      vorlesen("Versuch es nochmal! Hör mal: " + aktuelleAufgabe.silben.join(" – "));
    } else {
      vorlesen("Versuch es nochmal! " + aktuelleAufgabe.anweisung);
    }
  }
}

function rundeFertig() {
  balken.style.width = "100%";
  document.getElementById("sterne").textContent = sterne.join(" ");

  const neueSterne = sterne.filter(function (s) { return s === "⭐"; }).length;
  sterneDazu(neueSterne);
  document.getElementById("sterne-gewonnen").textContent = "+" + neueSterne + " ⭐";

  let ansage = "Super gelesen, " + KIND_NAME + "! Du hast " + neueSterne + " Sterne gesammelt!";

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

function frageBeantwortet() {
  levelFrage.classList.add("versteckt");
  nochmalKnopf.classList.remove("versteckt");
}

function zeigeLevelAnzeige() {
  document.getElementById("level-anzeige").textContent =
    levelPunkte(level, ANZAHL_LEVEL) + "  " + LEVELS[level].name;
}

// =====================================================================
//  Aufgaben bauen
// =====================================================================

function erzeugeAufgabe(einstellung) {
  if (einstellung.art === "silbe") {
    return erzeugeSilbenAufgabe();
  }
  return erzeugeWortAufgabe(einstellung.woerter);
}

// Level 1: z. B. gesucht „Mo“, dazu „Ma“ (gleicher Anfang) und „Lo“ (gleiches Ende)
function erzeugeSilbenAufgabe() {
  let mitlaut, selbstlaut, silbe;
  do {
    mitlaut = zufallsElement(MITLAUTE);
    selbstlaut = zufallsElement(SELBSTLAUTE);
    silbe = mitlaut + selbstlaut;
  } while (zuletzt.includes(silbe));
  merke(silbe);

  // Falsche Silbe 1: gleicher Mitlaut, anderer Selbstlaut  (Mo → Ma)
  let andererSelbstlaut;
  do { andererSelbstlaut = zufallsElement(SELBSTLAUTE); } while (andererSelbstlaut === selbstlaut);
  // Falsche Silbe 2: anderer Mitlaut, gleicher Selbstlaut  (Mo → Lo)
  let andererMitlaut;
  do { andererMitlaut = zufallsElement(MITLAUTE); } while (andererMitlaut === mitlaut);

  return {
    art: "silbe",
    loesung: silbe,
    anweisung: "Wo steht: " + silbe + "?",
    antworten: [
      { text: silbe, richtig: true },
      { text: mitlaut + andererSelbstlaut, richtig: false },
      { text: andererMitlaut + selbstlaut, richtig: false }
    ]
  };
}

// Level 2 und 3: ein Wort lesen, das passende Bild finden
function erzeugeWortAufgabe(woerter) {
  let wort;
  do { wort = zufallsElement(woerter); } while (zuletzt.includes(wort.bild));
  merke(wort.bild);

  // Zwei andere Bilder als falsche Antworten (aus allen Wörtern)
  const alle = KURZE_WOERTER.concat(LANGE_WOERTER);
  const falsche = [];
  while (falsche.length < 2) {
    const anderes = zufallsElement(alle);
    if (anderes.bild !== wort.bild && !falsche.includes(anderes)) {
      falsche.push(anderes);
    }
  }

  return {
    art: "wort",
    silben: wort.silben,
    loesung: wort.silben.join(""),
    anweisung: "Lies das Wort. Welches Bild passt?",
    antworten: [
      { text: wort.bild, richtig: true },
      { text: falsche[0].bild, richtig: false },
      { text: falsche[1].bild, richtig: false }
    ]
  };
}

// Merkt sich die letzten 5 Aufgaben, damit nichts zu schnell wiederkommt
function merke(was) {
  zuletzt.push(was);
  if (zuletzt.length > 5) zuletzt.shift();
}

// =====================================================================
//  Anzeige
// =====================================================================

function zeigeAufgabe(aufgabe) {
  aufgabeFeld.innerHTML = "";
  if (aufgabe.art === "silbe") {
    // Großes Ohr: „Hör zu!“
    const ohr = document.createElement("div");
    ohr.className = "ohr";
    ohr.textContent = "👂";
    aufgabeFeld.appendChild(ohr);
  } else {
    // Wort mit Silbenfarben: abwechselnd blau und rot
    const wort = document.createElement("div");
    wort.className = "wort";
    aufgabe.silben.forEach(function (silbe, i) {
      const teil = document.createElement("span");
      teil.className = (i % 2 === 0) ? "silbe-blau" : "silbe-rot";
      teil.textContent = silbe;
      wort.appendChild(teil);
    });
    aufgabeFeld.appendChild(wort);
  }
}

function zeigeAntwortKnoepfe(aufgabe) {
  const antworten = aufgabe.antworten.slice();
  mischen(antworten);

  antwortenFeld.innerHTML = "";
  antworten.forEach(function (antwort) {
    const knopf = document.createElement("button");
    knopf.className = "antwort " + (aufgabe.art === "wort" ? "bild-antwort" : "silben-antwort");
    knopf.textContent = antwort.text;
    knopf.addEventListener("click", function () { antwortGewaehlt(knopf, antwort.richtig); });
    antwortenFeld.appendChild(knopf);
  });
}

function zeigeBildschirm(welcher) {
  [startBildschirm, quizBildschirm, endeBildschirm].forEach(function (b) {
    b.classList.add("versteckt");
  });
  welcher.classList.remove("versteckt");
}

function konfetti() {
  const teile = ["🎉", "⭐", "🎈", "✨", "🌈"];
  for (let i = 0; i < 12; i++) {
    const stueck = document.createElement("div");
    stueck.className = "konfetti";
    stueck.textContent = zufallsElement(teile);
    stueck.style.left = zufallsZahl(0, 95) + "vw";
    stueck.style.animationDelay = (Math.random() * 0.4) + "s";
    document.body.appendChild(stueck);
    setTimeout(function () { stueck.remove(); }, 2200);
  }
}

// ---------- kleine Helfer ----------
function zufallsZahl(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
function zufallsElement(liste) {
  return liste[Math.floor(Math.random() * liste.length)];
}
function mischen(liste) {
  for (let i = liste.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = liste[i];
    liste[i] = liste[j];
    liste[j] = tmp;
  }
}
