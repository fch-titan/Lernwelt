// =====================================================================
//  ALLGEMEINE EINSTELLUNGEN für das ganze Dashboard und alle Apps
// =====================================================================

// Name des Kindes: für die Begrüßung und für Lob („Super, Leonie!“)
const KIND_NAME = "Leonie";

// Sucht ein zufälliges Lob aus und hängt ab und zu den Namen an.
// Beispiel: „Toll gemacht!“ oder „Toll gemacht, Leonie!“
function zufallsLob() {
  const lobSaetze = ["Super", "Toll gemacht", "Prima", "Richtig", "Klasse", "Spitze", "Sehr gut", "Wunderbar"];
  const lob = lobSaetze[Math.floor(Math.random() * lobSaetze.length)];
  // Ungefähr jedes dritte Mal mit Namen
  if (Math.random() < 0.35) {
    return lob + ", " + KIND_NAME + "!";
  }
  return lob + "!";
}
