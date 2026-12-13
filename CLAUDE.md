# Projekt-Steckbrief: Lern-Dashboard für Leonie

## Worum geht es?
Eine kleine, kindgerechte Website, die wie ein Startbildschirm funktioniert: Leonie sieht große, bunte Kacheln und tippt auf die „App“, mit der sie gerade lernen oder spielen möchte. Die einzelnen Lern-Apps programmiere ich (Florian) nach und nach selbst und hänge sie Schritt für Schritt in das Dashboard ein.

Das ist mein erstes Testprojekt mit Claude Code. Es soll mir auch helfen, das Programmieren mit Claude Code kennenzulernen.

## Zielgruppe
- **Nutzerin:** Leonie, 6 Jahre, 1. Klasse (eingeschult September 2026)
- Sie lernt gerade lesen, schreiben und rechnen, kann also **noch nicht sicher lesen**
- Kennt bereits **alle Buchstaben** → Lesen-App muss keine Buchstaben aussparen
- Rechnen bis 10 klappt schon problemlos, auch darüber hinaus → Mathe startet bei „bis 10“
- Lernt motiviert mit einer Lern-App auf dem iPad (kurze Runden, Vorlesen, Belohnungen) → ähnliche Prinzipien, aber eigenes Design
- Bedienung meist auf dem **iPad** (Touch, Safari) → alles für Fingertipp optimieren, Querformat und Hochformat

## Ziele
1. **Dashboard (Startseite):** Übersicht mit großen App-Kacheln (Symbol + Farbe + kurzes Wort)
2. **Erweiterbar:** Eine neue App lässt sich mit möglichst wenig Aufwand hinzufügen, idealerweise nur durch einen Eintrag in einer Konfigurationsdatei plus einem neuen App-Ordner
3. **Zurück-Knopf:** Aus jeder App kommt man mit einem großen, gut erkennbaren Button zurück zum Dashboard
4. **Spaß und Motivation:** Lob, Sterne o. Ä. bei richtigen Antworten

## Gestaltungsregeln (kindgerecht)
- Große Schaltflächen (mindestens ca. 80 × 80 px), viel Abstand, keine winzigen Elemente
- Bilder/Emojis/Symbole statt langer Texte; Text nur kurz, groß und gut lesbar (Schulschrift-ähnliche, klare Schriftart)
- Fröhliche, aber ruhige Farben; nicht überladen
- Vorlesefunktion (Sprachausgabe im Browser) für Anweisungen, ist gewünscht
- Nur positives Feedback, kein „Bestrafen“ bei Fehlern; stattdessen „Versuch es nochmal!“
- Keine Werbung, keine externen Links, auf die sie aus Versehen tippen kann
- Keine Erfassung persönlicher Daten, kein Tracking, keine Anmeldung

## Technik
- **Einfach halten:** reines HTML, CSS und JavaScript, ohne Framework und ohne Build-Schritt
- Läuft lokal im Browser (Datei öffnen oder einfacher lokaler Server)
- Funktioniert offline; keine externen Abhängigkeiten (Schriften, Bilder usw. lokal ablegen)
- Fortschritt (z. B. gesammelte Sterne) höchstens im `localStorage` des Browsers speichern
- **Online über GitHub Pages** (öffentlich): https://fch-titan.github.io/Lernwelt/ – Hochladen per GitHub Desktop („Push origin“)
- Datenschutz für alles, was online geht: Vorname/Alter okay, aber **kein Rückschluss auf Familie oder Adresse** (kein Nachname, Ort, Schule, E-Mail)

## Geplante Ordnerstruktur
```
lern-dashboard/
├── CLAUDE.md            ← dieser Steckbrief
├── index.html           ← Dashboard / Startseite (2 Sek. auf ⭐-Zähler drücken → Eltern-Bereich)
├── eltern.html          ← Eltern-Bereich (Sperre: Einmaleins-Aufgabe; Level ändern, Statistik, zurücksetzen)
├── css/
│   ├── style.css        ← gemeinsames Design (Dashboard, Zurück-Knopf)
│   └── quiz.css         ← gemeinsames Quiz-Design aller Lern-Apps (Start/Aufgabe/Ende, Knöpfe, Konfetti)
├── js/
│   ├── apps.js          ← Liste aller Apps (Name, Symbol, Farbe, Pfad, aktiv ja/nein)
│   ├── einstellungen.js ← Name des Kindes (KIND_NAME) + zufallsLob()
│   ├── helfer.js        ← zufallsZahl, zufallsElement, mischen, konfetti
│   ├── quiz-runde.js    ← gemeinsamer Ablauf aller Lern-Apps: starteQuizApp({...})
│   ├── eltern.js        ← Logik des Eltern-Bereichs
│   ├── fortschritt.js   ← Sterne, Level + Statistik für alle Apps (localStorage)
│   ├── vorlesen.js      ← Vorlese-Hilfe für alle Apps: vorlesen("Text"), wählt die beste deutsche Stimme
│   └── dashboard.js     ← baut aus der App-Liste die Kacheln
├── manifest.json        ← App-Einstellungen fürs iPad (Name, Symbol, ohne Browserleiste)
├── sw.js                ← Offline-Helfer (Service Worker): „erst Internet, sonst Gedächtnis“
├── assets/              ← Bilder, Sounds, Schriften
│   └── icons/           ← App-Symbol (⭐ auf Blau) in 180/192/512 px
└── apps/
    ├── mathe-quiz/      ← Rechnen (mathe-quiz.js, textaufgaben.js)
    │   └── index.html
    ├── lesen/           ← Lesen (lesen.js, woerter.js mit Silben + Bild)
    │   └── index.html
    └── ...              ← jede weitere App in einem eigenen Ordner
```

### So kommt eine neue App ins Dashboard
1. Neuen Ordner unter `apps/` anlegen; `apps/lesen/index.html` als Vorlage kopieren (Titel, Symbol, Skripte anpassen)
2. Eine JS-Datei schreiben, die `starteQuizApp({ id, levels, erzeugeAufgabe, zeigeAufgabe })` aufruft – nur WAS gefragt wird; der Ablauf (10 Aufgaben, Lob, Sterne, Level-Frage) kommt aus `js/quiz-runde.js`
3. Eintrag in `js/apps.js` ergänzen, mit `id` und `levelAnzahl` (bewusst .js statt .json, damit es auch per Doppelklick ohne Server läuft)
4. Fertig: Kachel, Level-Punkte und Eltern-Bereich berücksichtigen die App automatisch

## Ideen für Apps (Reihenfolge offen)
- **Mathe-Quiz:** Plus/Minus im Zahlenraum bis 10 bzw. 20, in 10er-Blöcken, mit Belohnung bei vielen richtigen Antworten
- **Buchstaben-App:** Buchstaben erkennen, Anlaut-Bilder („A wie Apfel“)
- **Zahlen-App:** Mengen zählen, Zahlen zuordnen
- **Uhr lesen** (später)
- **Wörter lesen:** einfache Silben und kurze Wörter

## Fahrplan
1. ✅ **Schritt 1:** Dashboard mit 4 Kacheln („Kommt bald“) und Zurück-Funktion
2. ✅ **Schritt 1.5:** Versionierung mit Git (Sicherheitsnetz)
3. ✅ **Schritt 2:** Erste echte App: Mathe-Quiz (10 Aufgaben pro Runde, 3 Antwort-Knöpfe, Vorlesen, Lob + Konfetti; Level 1 = Plus/Minus bis 10, Level 2 = Plus bis 20, Level 3 = Plus/Minus bis 20)
4. ✅ **Schritt 3:** Sterne-Sammlung + Level-System (zentral in js/fortschritt.js; Sterne oben rechts im Dashboard, Level-Punkte auf der Kachel, Frage „Schwerer?“ am Rundenende)
5. ✅ **Textaufgaben** im Mathe-Quiz (ca. 30 %, vorgelesen, Bild in Fünferreihen; Geschichten in textaufgaben.js)
6. ✅ **Zweite App: Lesen** (Level 1 = Silbe hören → finden, Level 2 = kurze Wörter lesen → Bild, Level 3 = lange Wörter → Bild; Silbenfarben blau/rot; bei Fehlern Hilfe in Silben vorgelesen)
7. ✅ **Aufräumen:** gemeinsamer Ablauf `js/quiz-runde.js` + `js/helfer.js`; Apps beschreiben nur noch ihre Aufgaben
8. ✅ **Lesen Level 4: Rätsel-Sätze** („Es ist gelb und krumm.“ → 🍌; falsche Bilder passen nur zur Hälfte des Satzes)
9. ✅ **Eltern-Bereich** (versteckt, Einmaleins-Sperre; Level ±, Statistik pro App, Sterne/alles zurücksetzen)
10. **Danach:** weitere Apps nach und nach

### Gewünschte Erweiterungen (von Florian bestätigt)
- 🔊 Vorlesefunktion für Aufgaben und Lob
- ⭐ Sterne-Sammlung über alle Apps, sichtbar auf der Startseite
- 📱 Als „App“ auf dem iPad-Home-Bildschirm (eigenes Symbol, ohne Browserleiste)
- 👨 Versteckter Eltern-Bereich (Übersicht, Einstellungen wie Zahlenraum)

## Level-System (für alle Apps)
- Jede App hat **Level**, z. B. Level 1 = Zahlenraum bis 5, Level 2 = bis 10, Level 3 = bis 20
- Leonie sieht in der App und auf der Kachel im Dashboard, **auf welchem Level sie gerade ist** (z. B. „Level 2“ mit Symbol oder Sternen)
- Am **Ende eines Kapitels** (z. B. nach einem 10er-Block) fragt die App: „Möchtest du beim nächsten Mal schwerer spielen?“ Leonie entscheidet **selbst**, ob sie ein Level höher geht oder bleibt
- Die App holt sich dann **automatisch** Aufgaben passend zum neuen Level
- Das Level wird pro App im `localStorage` gespeichert, damit es beim nächsten Mal noch da ist
- Technisch: Das Level-System wird **einmal zentral** gebaut (z. B. `js/level.js`), damit jede App es mitnutzen kann; jede App legt nur fest, was ihre Level inhaltlich bedeuten
- Für Eltern: eine versteckte Möglichkeit, ein Level zurückzusetzen oder anzupassen
- Im Fahrplan: zusammen mit dem Belohnungssystem (Sterne) umsetzen

## Hinweise für Claude Code (Arbeitsweise)
- Bitte auf **Deutsch** antworten und erklären
- Ich bin **Einsteiger**: Code kommentieren und Änderungen kurz in einfachen Worten erklären
- In **kleinen Schritten** arbeiten; nach jedem Schritt sagen, wie ich das Ergebnis im Browser testen kann
- Vor größeren Umbauten oder neuen Abhängigkeiten **erst fragen**
- Code einfach und lesbar halten, lieber verständlich als besonders clever
- Alle Texte, die Leonie sieht, auf Deutsch und kindgerecht formulieren

## Offene Fragen
- Töne (z. B. kurzer Jubel bei richtigen Antworten) zusätzlich zur Vorlesefunktion?
