// =====================================================================
//  VORLESEN: lässt den Browser einen Text laut vorlesen
//  Funktioniert ohne Internet, mit einer deutschen Stimme des Geräts.
//  Benutzung in jeder App:  vorlesen("Hallo Leonie!");
// =====================================================================

// Die ausgesuchte Stimme (wird einmal bestimmt und dann gemerkt)
let gewaehlteStimme = null;

// Sucht die natürlichste deutsche Stimme, die auf dem Gerät installiert ist.
// Jede Stimme bekommt Punkte – die mit den meisten Punkten gewinnt.
function sucheBesteStimme() {
  const deutsche = window.speechSynthesis.getVoices().filter(function (s) {
    return s.lang.replace("_", "-").startsWith("de");
  });

  // Stimmen, die besonders natürlich klingen
  const gute = ["Anna", "Petra", "Helena", "Markus", "Yannick", "Viktor", "Martin"];
  // Lustige Effekt- oder Roboter-Stimmen, die wir nicht wollen
  const roboter = ["Eddy", "Flo", "Grandma", "Grandpa", "Reed", "Rocko", "Sandy", "Shelley"];

  let beste = null;
  let bestePunkte = -1;
  deutsche.forEach(function (s) {
    let punkte = 0;
    // „Premium“ und „Erweitert/Enhanced“ sind die hochwertigen Stimmen
    if (/premium/i.test(s.name)) punkte += 100;
    if (/erweitert|enhanced/i.test(s.name)) punkte += 50;
    if (gute.some(function (n) { return s.name.includes(n); })) punkte += 20;
    if (roboter.some(function (n) { return s.name.includes(n); })) punkte -= 50;
    if (s.localService) punkte += 5; // funktioniert auch offline
    if (punkte > bestePunkte) {
      bestePunkte = punkte;
      beste = s;
    }
  });
  return beste;
}

// Manche Browser laden die Stimmen erst etwas später → dann neu suchen
if ("speechSynthesis" in window) {
  gewaehlteStimme = sucheBesteStimme();
  window.speechSynthesis.addEventListener("voiceschanged", function () {
    gewaehlteStimme = sucheBesteStimme();
  });
}

function vorlesen(text) {
  // Manche Browser können nicht vorlesen – dann einfach nichts tun
  if (!("speechSynthesis" in window)) return;

  // Falls gerade noch etwas gesprochen wird: abbrechen
  window.speechSynthesis.cancel();

  const satz = new SpeechSynthesisUtterance(text);
  satz.lang = "de-DE";
  satz.rate = 0.95;  // minimal langsamer als normal – gut für Kinder
  satz.pitch = 1.05; // eine Spur heller und freundlicher
  if (gewaehlteStimme) satz.voice = gewaehlteStimme;

  window.speechSynthesis.speak(satz);
}
