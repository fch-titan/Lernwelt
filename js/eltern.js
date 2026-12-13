// =====================================================================
//  ELTERN-BEREICH
//  Erreichbar über: auf der Startseite 2 Sekunden auf den Sterne-Zähler
//  drücken. Danach eine Rechenaufgabe (Einmaleins), die ein Erstklässler
//  noch nicht lösen kann.
// =====================================================================

// ---------- 1. Sperre ----------
let sperreErgebnis = 0;

function neueSperrFrage() {
  const a = 3 + Math.floor(Math.random() * 7); // 3 bis 9
  const b = 3 + Math.floor(Math.random() * 7);
  sperreErgebnis = a * b;
  document.getElementById("sperre-frage").textContent = a + " × " + b + " = ?";
  document.getElementById("sperre-eingabe").value = "";
}

document.getElementById("sperre-form").addEventListener("submit", function (ereignis) {
  ereignis.preventDefault(); // Formular nicht wirklich abschicken
  const eingabe = Number(document.getElementById("sperre-eingabe").value);
  if (eingabe === sperreErgebnis) {
    document.getElementById("sperre").classList.add("versteckt");
    document.getElementById("eltern-inhalt").classList.remove("versteckt");
    zeigeAlles();
  } else {
    document.getElementById("sperre-hinweis").textContent = "Leider falsch – neue Aufgabe:";
    neueSperrFrage();
  }
});

neueSperrFrage();

// ---------- 2. Inhalt anzeigen ----------
function zeigeAlles() {
  document.getElementById("sterne-gesamt").textContent = holeSterne();

  const liste = document.getElementById("app-liste");
  liste.innerHTML = "";

  // Nur Apps mit Leveln (die haben eine „id“ in js/apps.js)
  APPS.filter(function (app) { return app.aktiv && app.id; }).forEach(function (app) {
    const level = Math.min(holeLevel(app.id), app.levelAnzahl);
    const statistik = holeStatistik(app.id);

    const karte = document.createElement("section");
    karte.className = "eltern-karte";

    const titel = document.createElement("h2");
    titel.textContent = app.symbol + " " + app.name;
    karte.appendChild(titel);

    // Level mit − und + ändern
    const levelZeile = document.createElement("div");
    levelZeile.className = "level-zeile";
    const minus = knopf("−", level > 1, function () { aendereLevel(app, level - 1); });
    const text = document.createElement("span");
    text.textContent = "Level " + level + " von " + app.levelAnzahl + "  " +
      levelPunkte(level, app.levelAnzahl);
    const plus = knopf("+", level < app.levelAnzahl, function () { aendereLevel(app, level + 1); });
    levelZeile.appendChild(minus);
    levelZeile.appendChild(text);
    levelZeile.appendChild(plus);
    karte.appendChild(levelZeile);

    // Statistik
    const info = document.createElement("p");
    info.textContent = "Gespielte Runden: " + statistik.runden +
      " · Sterne hier: " + statistik.sterne +
      " · Zuletzt: " + datumText(statistik.zuletzt);
    karte.appendChild(info);

    liste.appendChild(karte);
  });
}

function aendereLevel(app, neuesLevel) {
  setzeLevel(app.id, neuesLevel);
  zeigeAlles();
}

// ---------- 3. Knöpfe ----------
document.getElementById("sterne-null").addEventListener("click", function () {
  if (confirm("Wirklich alle Sterne auf 0 setzen?")) {
    setzeSterne(0);
    zeigeAlles();
  }
});

document.getElementById("alles-loeschen").addEventListener("click", function () {
  if (confirm("Wirklich ALLES zurücksetzen (Sterne, Level, Statistik)?")) {
    allesZuruecksetzen();
    zeigeAlles();
  }
});

// ---------- kleine Helfer ----------
function knopf(beschriftung, aktiv, beimKlick) {
  const k = document.createElement("button");
  k.className = "eltern-knopf rund";
  k.textContent = beschriftung;
  k.disabled = !aktiv;
  k.addEventListener("click", beimKlick);
  return k;
}

// Macht aus „2026-12-13T12:13:37Z“ etwas Lesbares wie „13.12.2026, 13:13“
function datumText(iso) {
  if (!iso) return "noch nie";
  const d = new Date(iso);
  return d.toLocaleDateString("de-DE") + ", " +
    d.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" });
}
