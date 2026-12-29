/**
 * Eigenes Icon-Set für die Standardaktionen.
 * Eine Familie: 24er-Raster, Linien mit 1,75 Strich, runde Enden und Ecken, keine Füllungen
 * (außer kleinen Punkten). Farbe kommt über currentColor aus dem Design.
 */

const P = (d) => `<path d="${d}"/>`;
const C = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}"/>`;
const DOT = (cx, cy, r = 1.1) => `<circle class="dot" cx="${cx}" cy="${cy}" r="${r}"/>`;

/** Pfade je Aktion (Inhalt des <svg>). */
const GLYPHS = {
  // Spurten: Läufer im Schritt + zwei Tempo-Linien
  dash: [C(14.5, 4.5, 1.8), P("M9 9.5 12.6 8l3 2.6 2.9.4"), P("M12.6 8 11 13l3.4 2.4-1 5.1"), P("M11 13l-2.5 2.6-3.5-.2"), P("M2.5 8.5h4"), P("M1.5 12h3.5")],
  // Rückzug: gestrichelter Bedrohungskreis, Pfeil verlässt ihn
  disengage: [P("M9 3.5a8.5 8.5 0 0 0 0 17"), P("M5.2 6.4l-.6-.5M3.6 10l-.8-.1M3.6 14l-.8.1M5.2 17.6l-.6.5"), C(9, 12, 1.6), P("M11.5 12H21"), P("M17.5 8.5 21 12l-3.5 3.5")],
  // Ausweichen: Schild, ein Hieb streift daran vorbei
  dodge: [P("M10 3.5 4 5.8v5.4c0 4 2.6 7 6 8.6 3.4-1.6 6-4.6 6-8.6V5.8z"), P("M14.5 2.5 21.5 9.5"), P("M18.5 3 21 2.6l-.4 2.5")],
  // Helfen: offene Hand, die etwas reicht (Stern = Vorteil)
  help: [P("M3 14.5h3.5l3.2 1.4h3.8a1.5 1.5 0 0 1 0 3H9.8"), P("M13.5 18.9l5.1-2.6a1.6 1.6 0 0 1 1.9 2.5l-5.3 3.2H8.5L3 20.5"), P("M14 3.5l1.1 2.4 2.4 1.1-2.4 1.1L14 10.5l-1.1-2.4-2.4-1.1 2.4-1.1z")],
  // Verstecken: Kapuze, Gesicht im Schatten, geschlossene Augen
  hide: [P("M4.5 20.5c0-7 2.3-12.4 7.5-17 5.2 4.6 7.5 10 7.5 17"), P("M8.3 20.5c0-5.3 1.5-8.7 3.7-8.7s3.7 3.4 3.7 8.7"), P("M9.9 16.2q.9.7 1.6 0M12.5 16.2q.9.7 1.6 0")],
  // Vorbereiten: Sanduhr, Sand oben angehalten
  ready: [P("M6.5 3h11M6.5 21h11"), P("M7.5 3v2.5c0 2.5 4.5 4 4.5 6.5S7.5 16 7.5 18.5V21"), P("M16.5 3v2.5c0 2.5-4.5 4-4.5 6.5s4.5 4 4.5 6.5V21"), P("M9.4 6.5h5.2")],
  // Suchen: Lupe
  search: [C(10.5, 10.5, 6), P("M15 15l5.5 5.5"), P("M7.6 9.2a3.2 3.2 0 0 1 2.4-2.1")],
  // Untersuchen: aufgeschlagenes Buch mit Lesezeichen
  study: [P("M12 6.5C10 5 7 4.5 3 5v13c4-.5 7 0 9 1.5 2-1.5 5-2 9-1.5V5c-4-.5-7 0-9 1.5z"), P("M12 6.5v13"), P("M16 5.2v5l1.4-1.2 1.4 1.2V5.3")],
  // Beeinflussen: Sprechblase mit Glanzpunkt
  influence: [P("M4 5.5h16v10H11l-4.5 4v-4H4z"), P("M12 7.8l.8 1.9 1.9.8-1.9.8-.8 1.9-.8-1.9-1.9-.8 1.9-.8z")],
  // Benutzen: Hand greift einen Hebel
  utilize: [P("M4 20.5h16"), P("M9.5 20.5 15.5 6"), C(16.3, 4.2, 1.8), P("M7 17.5h5.2")],
  // Befreien: gesprengtes Kettenglied
  escape: [P("M9.5 7.5 7.3 5.3a3.2 3.2 0 0 0-4.5 4.5l2.9 2.9a3.2 3.2 0 0 0 4.3.2"), P("M14.5 16.5l2.2 2.2a3.2 3.2 0 0 0 4.5-4.5l-2.9-2.9a3.2 3.2 0 0 0-4.3-.2"), P("M12 3v2.5M21 12h-2.5M3 12h2.5M12 21v-2.5")],
  // Improvisierte Waffe: Schemel (Sitzfläche, drei Beine, Querstrebe)
  improvised: [P("M5 8.5h14"), P("M5 8.5v1.6h14V8.5"), P("M7.5 10.1 5.8 20.5M16.5 10.1l1.7 10.4M12 10.1v10.4"), P("M6.9 15.5h10.2")],
  // Klettern: Hand am Fels, Linie nach oben
  climb: [P("M3 20.5 9 9l3.5 5 2.8-4.2 5.7 10.7z"), P("M12 3.5v5"), P("M10 5.5l2-2 2 2")]
};

/** SVG-Markup für eine Aktion, oder null (dann Font-Awesome-Fallback). */
export function actionIcon(id) {
  const g = GLYPHS[id];
  if (!g) return null;
  return `<svg class="ach-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${g.join("")}</svg>`;
}

export const ICON_IDS = Object.keys(GLYPHS);
