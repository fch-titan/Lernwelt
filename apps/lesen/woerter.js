// =====================================================================
//  WÖRTER UND SILBEN für die Lesen-App
//
//  Jedes Wort steht mit seinen Silben drin (für die Silbenfarben
//  blau/rot, wie in vielen Schulbüchern) und mit einem Bild (Emoji).
//
//  Neues Wort ergänzen: eine Zeile im gleichen Muster hinzufügen, z. B.
//    { silben: ["Ka", "mel"], bild: "🐪" },
//  Kurze, leichte Wörter (1–2 Silben) kommen in KURZE_WOERTER,
//  lange oder schwierigere Wörter (3+ Silben, sch, ch, ei …) in LANGE_WOERTER.
// =====================================================================

// ---------- Level 1: Silben ----------
// Aus einem Mitlaut + einem Selbstlaut werden Silben wie „Ma“, „Lo“, „Si“
const MITLAUTE   = ["M", "L", "R", "S", "N", "T", "F", "H", "B", "P", "D", "W"];
const SELBSTLAUTE = ["a", "e", "i", "o", "u"];

// ---------- Level 2: kurze Wörter ----------
const KURZE_WOERTER = [
  { silben: ["O", "ma"],    bild: "👵" },
  { silben: ["O", "pa"],    bild: "👴" },
  { silben: ["Au", "to"],   bild: "🚗" },
  { silben: ["Ro", "se"],   bild: "🌹" },
  { silben: ["Na", "se"],   bild: "👃" },
  { silben: ["Ho", "se"],   bild: "👖" },
  { silben: ["La", "ma"],   bild: "🦙" },
  { silben: ["So", "fa"],   bild: "🛋️" },
  { silben: ["I", "gel"],   bild: "🦔" },
  { silben: ["Ha", "se"],   bild: "🐰" },
  { silben: ["Lu", "pe"],   bild: "🔍" },
  { silben: ["En", "te"],   bild: "🦆" },
  { silben: ["Son", "ne"],  bild: "☀️" },
  { silben: ["Blu", "me"],  bild: "🌸" },
  { silben: ["Pal", "me"],  bild: "🌴" },
  { silben: ["Ti", "ger"],  bild: "🐅" },
  { silben: ["Ap", "fel"],  bild: "🍎" },
  { silben: ["Kat", "ze"],  bild: "🐱" },
  { silben: ["Af", "fe"],   bild: "🐒" },
  { silben: ["Lö", "we"],   bild: "🦁" },
  { silben: ["Ze", "bra"],  bild: "🦓" },
  { silben: ["Piz", "za"],  bild: "🍕" },
  { silben: ["Ki", "wi"],   bild: "🥝" },
  { silben: ["Mond"],       bild: "🌙" },
  { silben: ["Hund"],       bild: "🐕" },
  { silben: ["Maus"],       bild: "🐭" },
  { silben: ["Haus"],       bild: "🏠" },
  { silben: ["Ball"],       bild: "⚽" },
  { silben: ["Eis"],        bild: "🍦" },
  { silben: ["Kuh"],        bild: "🐄" },
  { silben: ["Uhr"],        bild: "⏰" },
  { silben: ["Fisch"],      bild: "🐟" },
  { silben: ["Bus"],        bild: "🚌" },
  { silben: ["Baum"],       bild: "🌳" },
  { silben: ["Brot"],       bild: "🍞" },
  { silben: ["Ei"],         bild: "🥚" },
  { silben: ["Herz"],       bild: "❤️" },
  { silben: ["Stern"],      bild: "⭐" }
];

// ---------- Level 3: lange Wörter ----------
const LANGE_WOERTER = [
  { silben: ["To", "ma", "te"],     bild: "🍅" },
  { silben: ["Ba", "na", "ne"],     bild: "🍌" },
  { silben: ["Me", "lo", "ne"],     bild: "🍉" },
  { silben: ["Ra", "ke", "te"],     bild: "🚀" },
  { silben: ["Ro", "bo", "ter"],    bild: "🤖" },
  { silben: ["Pa", "pa", "gei"],    bild: "🦜" },
  { silben: ["Kro", "ko", "dil"],   bild: "🐊" },
  { silben: ["E", "le", "fant"],    bild: "🐘" },
  { silben: ["Gi", "raf", "fe"],    bild: "🦒" },
  { silben: ["Ka", "rot", "te"],    bild: "🥕" },
  { silben: ["Zi", "tro", "ne"],    bild: "🍋" },
  { silben: ["Te", "le", "fon"],    bild: "☎️" },
  { silben: ["Pin", "gu", "in"],    bild: "🐧" },
  { silben: ["Ka", "me", "ra"],     bild: "📷" },
  { silben: ["Schne", "cke"],       bild: "🐌" },
  { silben: ["Dra", "chen"],        bild: "🐉" },
  { silben: ["Re", "gen", "bo", "gen"], bild: "🌈" },
  { silben: ["Ta", "sche"],         bild: "👜" },
  { silben: ["Scho", "ko", "la", "de"], bild: "🍫" },
  { silben: ["Ein", "horn"],        bild: "🦄" },
  { silben: ["Schild", "krö", "te"], bild: "🐢" },
  { silben: ["Erd", "bee", "re"],   bild: "🍓" }
];

// ---------- Level 4: Rätsel-Sätze ----------
// Ein kurzer Satz beschreibt ein Bild. Die zwei falschen Bilder passen
// jeweils nur zu EINEM Teil des Satzes – man muss also alles lesen!
// Beispiel: „Es ist gelb und krumm.“ → 🍌  (🍋 ist auch gelb, 🥒 auch krumm)
const RAETSEL = [
  { satz: "Es ist gelb und krumm.",               richtig: "🍌", falsch: ["🍋", "🥒"] },
  { satz: "Es ist rot und rund.",                 richtig: "🍅", falsch: ["🌶️", "🍊"] },
  { satz: "Es hat lange Ohren und hoppelt.",      richtig: "🐰", falsch: ["🐸", "🐴"] },
  { satz: "Es hat Federn und kann fliegen.",      richtig: "🐦", falsch: ["🐧", "✈️"] },
  { satz: "Es ist kalt und süß.",                 richtig: "🍦", falsch: ["⛄", "🍰"] },
  { satz: "Es hat vier Räder und ist rot.",       richtig: "🚗", falsch: ["🚕", "🍎"] },
  { satz: "Es scheint am Tag und ist warm.",      richtig: "☀️", falsch: ["🌙", "🔥"] },
  { satz: "Es lebt im Wasser und hat Flossen.",   richtig: "🐟", falsch: ["🦆", "🐄"] },
  { satz: "Es ist grün und hüpft.",               richtig: "🐸", falsch: ["🐰", "🥒"] },
  { satz: "Darin kann man schlafen.",             richtig: "🛏️", falsch: ["🪑", "🚪"] },
  { satz: "Es miaut und hat Schnurrhaare.",       richtig: "🐱", falsch: ["🐶", "🐭"] },
  { satz: "Es bellt und wedelt mit dem Schwanz.", richtig: "🐶", falsch: ["🐱", "🐟"] },
  { satz: "Man trinkt es und es ist weiß.",       richtig: "🥛", falsch: ["🧃", "☁️"] },
  { satz: "Es ist groß und grau und hat einen Rüssel.", richtig: "🐘", falsch: ["🐭", "🦏"] },
  { satz: "Es leuchtet nachts am Himmel.",        richtig: "🌙", falsch: ["☀️", "💡"] },
  { satz: "Es hat Stacheln und lebt im Wald.",    richtig: "🦔", falsch: ["🌵", "🦊"] },
  { satz: "Es ist rund und man spielt damit.",    richtig: "⚽", falsch: ["🍊", "🧸"] },
  { satz: "Es ist weiß und fällt im Winter.",     richtig: "❄️", falsch: ["🌧️", "☁️"] }
];
