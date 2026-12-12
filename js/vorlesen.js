// =====================================================================
//  VORLESEN: lässt den Browser einen Text laut vorlesen
//  Funktioniert ohne Internet, mit der deutschen Stimme des Geräts.
//  Benutzung in jeder App:  vorlesen("Hallo Leonie!");
// =====================================================================

function vorlesen(text) {
  // Manche Browser können nicht vorlesen – dann einfach nichts tun
  if (!("speechSynthesis" in window)) return;

  // Falls gerade noch etwas gesprochen wird: abbrechen
  window.speechSynthesis.cancel();

  const satz = new SpeechSynthesisUtterance(text);
  satz.lang = "de-DE";
  satz.rate = 0.9;   // etwas langsamer als normal – gut für Kinder

  // Wenn vorhanden, eine deutsche Stimme auswählen
  const stimmen = window.speechSynthesis.getVoices();
  const deutsch = stimmen.find(function (s) { return s.lang.startsWith("de"); });
  if (deutsch) satz.voice = deutsch;

  window.speechSynthesis.speak(satz);
}
