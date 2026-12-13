// =====================================================================
//  LESEN-APP
//  Hier steht nur, WAS gelesen wird. Der Ablauf einer Runde
//  (10 Aufgaben, Lob, Sterne, Level-Frage) kommt aus js/quiz-runde.js.
//
//   Level 1: Silbe hören → die richtige geschriebene Silbe antippen
//   Level 2: kurzes Wort lesen → das passende Bild antippen
//   Level 3: langes Wort lesen → das passende Bild antippen
//   Level 4: Rätsel-Satz lesen → das passende Bild antippen
// =====================================================================

// Die letzten Aufgaben merken, damit nichts zu schnell wiederkommt
let zuletzt = [];

starteQuizApp({
  id: "lesen", // muss zur „id“ in js/apps.js passen
  endeAnsage: "Super gelesen",

  levels: {
    1: { name: "Silben finden",  art: "silbe" },
    2: { name: "Kurze Wörter",   art: "wort", woerter: KURZE_WOERTER },
    3: { name: "Lange Wörter",   art: "wort", woerter: LANGE_WOERTER },
    4: { name: "Rätsel-Sätze",   art: "satz" }
  },

  erzeugeAufgabe: function (einstellung) {
    if (einstellung.art === "silbe") return erzeugeSilbenAufgabe();
    if (einstellung.art === "satz")  return erzeugeSatzAufgabe();
    return erzeugeWortAufgabe(einstellung.woerter);
  },

  zeigeAufgabe: function (aufgabe, feld) {
    if (aufgabe.art === "silbe") {
      // Großes Ohr: „Hör zu!“
      const ohr = document.createElement("div");
      ohr.className = "ohr";
      ohr.textContent = "👂";
      feld.appendChild(ohr);
    } else if (aufgabe.art === "satz") {
      const satz = document.createElement("div");
      satz.className = "satz";
      satz.textContent = aufgabe.satz;
      feld.appendChild(satz);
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
      feld.appendChild(wort);
    }
  },

  // Silben: immer vorlesen (sonst weiß sie nicht, was sie suchen soll).
  // Wörter und Sätze: NICHT vorlesen – sie soll ja selbst lesen!
  // Nur bei der ersten Aufgabe kommt die Anleitung.
  vorlesenAmAnfang: function (aufgabe, nummer) {
    return aufgabe.art === "silbe" || nummer === 1;
  },

  // Bei Wörtern zur Belohnung das Wort laut sagen: „Super! Tomate!“
  lobSprechen: function (aufgabe, lob) {
    return aufgabe.art === "wort" ? lob + " " + aufgabe.loesung + "!" : lob;
  },

  // Hilfe nach einem Fehler
  hilfeSprechen: function (aufgabe) {
    if (aufgabe.art === "wort") {
      // das Wort langsam in Silben vorlesen, z. B. „To – ma – te“
      return "Versuch es nochmal! Hör mal: " + aufgabe.silben.join(" – ");
    }
    if (aufgabe.art === "satz") {
      return "Versuch es nochmal! Hör mal: " + aufgabe.satz;
    }
    return "Versuch es nochmal! " + aufgabe.anweisung;
  }
});

// =====================================================================
//  Aufgaben bauen
// =====================================================================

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
    knopfArt: "silben-antwort",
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
    knopfArt: "bild-antwort",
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

// Level 4: einen Rätsel-Satz lesen, das passende Bild finden
function erzeugeSatzAufgabe() {
  let raetsel;
  do { raetsel = zufallsElement(RAETSEL); } while (zuletzt.includes(raetsel.satz));
  merke(raetsel.satz);

  return {
    art: "satz",
    knopfArt: "bild-antwort",
    satz: raetsel.satz,
    anweisung: "Lies den Satz. Was ist gemeint?",
    antworten: [
      { text: raetsel.richtig, richtig: true },
      { text: raetsel.falsch[0], richtig: false },
      { text: raetsel.falsch[1], richtig: false }
    ]
  };
}

// Merkt sich die letzten 5 Aufgaben
function merke(was) {
  zuletzt.push(was);
  if (zuletzt.length > 5) zuletzt.shift();
}
