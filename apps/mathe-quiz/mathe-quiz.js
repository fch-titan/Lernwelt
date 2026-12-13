// =====================================================================
//  MATHE-QUIZ
//  Hier steht nur, WAS gerechnet wird. Der Ablauf einer Runde
//  (10 Aufgaben, Lob, Sterne, Level-Frage) kommt aus js/quiz-runde.js.
// =====================================================================

starteQuizApp({
  id: "mathe-quiz", // muss zur „id“ in js/apps.js passen

  // ---------- Die Level: was ist wie schwer? ----------
  levels: {
    1: { name: "Plus und Minus bis 10", bis: 10, minus: true },
    2: { name: "Plus bis 20",           bis: 20, minus: false },
    3: { name: "Plus und Minus bis 20", bis: 20, minus: true }
  },

  // Baut eine Aufgabe: manchmal eine Textaufgabe (textaufgaben.js),
  // sonst eine normale Rechnung wie „3 + 4 = ?“
  erzeugeAufgabe: function (einstellung) {
    if (Math.random() < ANTEIL_TEXTAUFGABEN) {
      return erzeugeTextaufgabe(einstellung);
    }
    return erzeugeRechnung(einstellung);
  },

  // Zeigt die Aufgabe im Feld an
  zeigeAufgabe: function (aufgabe, feld) {
    if (aufgabe.geschichte) {
      feld.classList.add("text-aufgabe");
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

      feld.appendChild(text);
      feld.appendChild(bild);
    } else {
      feld.classList.remove("text-aufgabe");
      feld.textContent = aufgabe.text;
    }
  }
});

// =====================================================================
//  Hilfsfunktionen nur fürs Rechnen
// =====================================================================

// Eine normale Rechnung passend zum Level
function erzeugeRechnung(einstellung) {
  const max = einstellung.bis;
  // Bei Leveln mit Minus: halbe-halbe Plus oder Minus
  const istMinus = einstellung.minus && Math.random() < 0.5;
  let a, b, ergebnis, text, sprechen;

  if (istMinus) {
    a = zufallsZahl(2, max);       // z. B. 7
    b = zufallsZahl(1, a);         // z. B. 3  (nie mehr als a → kein Minus-Ergebnis)
    ergebnis = a - b;
    text = a + " − " + b + " = ?";
    sprechen = "Wie viel ist " + a + " minus " + b + "?";
  } else {
    a = zufallsZahl(1, max - 1);   // z. B. 4
    b = zufallsZahl(1, max - a);   // z. B. 5  (Summe bleibt ≤ max)
    ergebnis = a + b;
    text = a + " + " + b + " = ?";
    sprechen = "Wie viel ist " + a + " plus " + b + "?";
  }

  return { text: text, anweisung: sprechen, antworten: zahlAntworten(ergebnis, max) };
}

// 3 Antworten: die richtige Zahl und 2 ähnliche falsche Zahlen (±1 bis ±3)
function zahlAntworten(richtig, max) {
  const zahlen = [richtig];
  while (zahlen.length < 3) {
    const falsch = richtig + zufallsZahl(-3, 3);
    if (falsch >= 0 && falsch <= max && !zahlen.includes(falsch)) {
      zahlen.push(falsch);
    }
  }
  return zahlen.map(function (zahl) {
    return { text: String(zahl), richtig: zahl === richtig };
  });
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
