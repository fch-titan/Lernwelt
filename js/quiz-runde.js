// =====================================================================
//  QUIZ-RUNDE: der gemeinsame Ablauf aller Lern-Apps
//
//  Start-Bildschirm → 10 Aufgaben → Ende mit Sternen und „Schwerer?“
//  Jede App sagt nur noch, WAS ihre Aufgaben sind. WIE eine Runde
//  abläuft (Fortschrittsbalken, Lob, Sterne, Level …), steht hier.
//
//  Benutzung in einer App:
//
//    starteQuizApp({
//      id: "lesen",                      // wie in js/apps.js
//      levels: { 1: { name: "…" }, … },  // was die Level bedeuten
//      erzeugeAufgabe: function (levelEinstellung) { … return aufgabe; },
//      zeigeAufgabe:   function (aufgabe, feld)     { … }
//      // optional, siehe unten: vorlesenAmAnfang, lobSprechen,
//      //                        hilfeSprechen, endeAnsage
//    });
//
//  Eine „aufgabe“ ist ein Objekt mit mindestens:
//    anweisung – Text, der vorgelesen wird (auch beim 🔊-Knopf)
//    antworten – Liste von 3 Antworten: { text: "7", richtig: true }
//    knopfArt  – (optional) zusätzliche CSS-Klasse für die Antwort-Knöpfe
//
//  Die HTML-Seite der App braucht die üblichen Bausteine mit diesen ids:
//  start, los, level-anzeige, quiz, balken, aufgabe, nochmal-hoeren,
//  antworten, rueckmeldung, ende, sterne, sterne-gewonnen, level-frage,
//  schwerer, bleiben, nochmal   (siehe apps/lesen/index.html als Vorlage)
// =====================================================================

function starteQuizApp(app) {
  const ANZAHL_LEVEL = Object.keys(app.levels).length;
  const PRO_RUNDE = app.aufgabenProRunde || 10;

  // Alles, was sich während des Spielens ändert, steht hier beisammen.
  // (Über window.quiz kann man es in der Browser-Konsole anschauen.)
  const zustand = {
    level: Math.min(holeLevel(app.id), ANZAHL_LEVEL),
    nummer: 0,             // die wievielte Aufgabe gerade dran ist
    aufgabe: null,         // die aktuelle Aufgabe
    ersterVersuch: true,   // noch kein Fehler bei dieser Aufgabe?
    sterne: [],            // pro Aufgabe ⭐ (sofort richtig) oder 🌱 (geübt)
    wartet: false          // true = kurze Pause nach richtiger Antwort
  };
  window.quiz = zustand;

  // ---------- Elemente aus der HTML-Seite holen ----------
  function el(id) { return document.getElementById(id); }
  const startBildschirm = el("start");
  const quizBildschirm  = el("quiz");
  const endeBildschirm  = el("ende");
  const aufgabeFeld     = el("aufgabe");
  const antwortenFeld   = el("antworten");
  const rueckmeldung    = el("rueckmeldung");
  const balken          = el("balken");
  const levelFrage      = el("level-frage");
  const nochmalKnopf    = el("nochmal");

  zeigeLevelAnzeige();

  // ---------- Knöpfe verbinden ----------
  el("los").addEventListener("click", starteRunde);
  nochmalKnopf.addEventListener("click", starteRunde);
  el("nochmal-hoeren").addEventListener("click", function () {
    vorlesen(zustand.aufgabe.anweisung);
  });
  el("schwerer").addEventListener("click", function () {
    zustand.level = zustand.level + 1;
    setzeLevel(app.id, zustand.level);
    zeigeLevelAnzeige();
    vorlesen("Super mutig, " + KIND_NAME + "! Jetzt wird es ein bisschen schwerer.");
    frageBeantwortet();
  });
  el("bleiben").addEventListener("click", function () {
    vorlesen("Alles klar! Es bleibt so.");
    frageBeantwortet();
  });

  // ---------- Ablauf ----------
  function starteRunde() {
    zustand.nummer = 0;
    zustand.sterne = [];
    zeigeBildschirm(quizBildschirm);
    naechsteAufgabe();
  }

  function naechsteAufgabe() {
    zustand.nummer = zustand.nummer + 1;
    zustand.ersterVersuch = true;
    zustand.wartet = false;
    rueckmeldung.textContent = "";
    // Fortschrittsbalken: z. B. Aufgabe 3 von 10 → 20 % geschafft
    balken.style.width = ((zustand.nummer - 1) / PRO_RUNDE * 100) + "%";

    zustand.aufgabe = app.erzeugeAufgabe(app.levels[zustand.level]);
    aufgabeFeld.innerHTML = "";
    app.zeigeAufgabe(zustand.aufgabe, aufgabeFeld);
    zeigeAntwortKnoepfe(zustand.aufgabe);

    // Vorlesen? Standard: ja. Eine App kann das abschalten (z. B. Lesen,
    // denn dort soll das Kind selbst lesen).
    const sollVorlesen = app.vorlesenAmAnfang
      ? app.vorlesenAmAnfang(zustand.aufgabe, zustand.nummer)
      : true;
    if (sollVorlesen) vorlesen(zustand.aufgabe.anweisung);
  }

  // Was passiert, wenn das Kind auf eine Antwort tippt
  function antwortGewaehlt(knopf, antwort) {
    if (zustand.wartet) return; // während der Lob-Pause nichts annehmen

    if (antwort.richtig) {
      // ---- RICHTIG ----
      zustand.wartet = true;
      knopf.classList.add("richtig");
      zustand.sterne.push(zustand.ersterVersuch ? "⭐" : "🌱");
      const lob = zufallsLob(); // aus einstellungen.js, manchmal mit Namen
      rueckmeldung.textContent = lob + " 🎉";
      vorlesen(app.lobSprechen ? app.lobSprechen(zustand.aufgabe, lob) : lob);
      konfetti();

      setTimeout(function () {
        if (zustand.nummer < PRO_RUNDE) {
          naechsteAufgabe();
        } else {
          rundeFertig();
        }
      }, 1700);
    } else {
      // ---- FALSCH: freundlich bleiben, nochmal probieren ----
      zustand.ersterVersuch = false;
      knopf.classList.add("falsch");
      knopf.disabled = true; // diese Antwort ist raus
      rueckmeldung.textContent = "Versuch es nochmal! 💪";
      vorlesen(app.hilfeSprechen ? app.hilfeSprechen(zustand.aufgabe) : "Versuch es nochmal!");
    }
  }

  function rundeFertig() {
    balken.style.width = "100%";
    el("sterne").textContent = zustand.sterne.join(" ");

    // Jede sofort richtige Aufgabe (⭐) bringt einen Stern für die Sammlung
    const neueSterne = zustand.sterne.filter(function (s) { return s === "⭐"; }).length;
    rundeGespielt(app.id, neueSterne); // speichert Sterne + Statistik (fortschritt.js)
    el("sterne-gewonnen").textContent = "+" + neueSterne + " ⭐";

    let ansage = (app.endeAnsage || "Super gemacht") + ", " + KIND_NAME +
      "! Du hast " + neueSterne + " Sterne gesammelt!";

    // Gibt es noch ein schwereres Level? Dann fragen – das Kind entscheidet selbst.
    if (zustand.level < ANZAHL_LEVEL) {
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

  // ---------- Anzeige ----------
  function zeigeAntwortKnoepfe(aufgabe) {
    const antworten = mischen(aufgabe.antworten.slice());
    antwortenFeld.innerHTML = "";
    antworten.forEach(function (antwort) {
      const knopf = document.createElement("button");
      knopf.className = "antwort" + (aufgabe.knopfArt ? " " + aufgabe.knopfArt : "");
      knopf.textContent = antwort.text;
      knopf.addEventListener("click", function () { antwortGewaehlt(knopf, antwort); });
      antwortenFeld.appendChild(knopf);
    });
  }

  // Zeigt auf dem Startbildschirm das Level, z. B. „🟢🟢⚪ Kurze Wörter“
  function zeigeLevelAnzeige() {
    el("level-anzeige").textContent =
      levelPunkte(zustand.level, ANZAHL_LEVEL) + "  " + app.levels[zustand.level].name;
  }

  // Zeigt genau einen der drei Bildschirme an
  function zeigeBildschirm(welcher) {
    [startBildschirm, quizBildschirm, endeBildschirm].forEach(function (b) {
      b.classList.add("versteckt");
    });
    welcher.classList.remove("versteckt");
  }
}
