// =====================================================================
//  KLEINE HELFER, die alle Apps gebrauchen können
// =====================================================================

// Zufällige ganze Zahl von min bis max (beide eingeschlossen)
function zufallsZahl(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Zufälliges Element aus einer Liste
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
  return liste;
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
