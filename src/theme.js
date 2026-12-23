// Beardline theme v2 — premium dark, inspired by Hassan's reference
// (smart-lamp concept, 2026-12-22): near-black warm charcoal, big soft
// rounded cards, one glowing copper/amber accent, a light-peach hero
// card as the single bright moment, thin line icons, sparkle accents.
// Key names keep their v1 roles so screens read the same way:
//   ink = primary foreground (now cream), surface = card, etc.
export const C = {
  bg: '#141519', // page background — warm near-black charcoal
  surface: '#1f2127', // card surface
  surface2: '#26282f', // raised tile / inset surface
  ink: '#f7f2e7', // primary text (soft cream)
  ink2: '#cfccc2', // secondary text
  muted: '#9b99a4', // muted gray text
  faint: '#6e6d78', // faintest text / inactive icons
  line: '#2c2e36', // hairline borders on dark
  accent: '#f08a24', // glowing copper-amber (evolved from v1 #b06f28)
  accentBright: '#ffb25e', // the glow end of the accent
  accentDeep: '#ffb25e', // bright amber for text/icons on dark tints
  accentSoft: '#33241a', // dark warm tint behind accent icons
  inkSoft: '#26282f', // neutral tile behind glyphs/photos (= surface2)
  cream: '#f7f2e7', // light text on dark / hero surfaces
  creamDim: '#b7b2a4', // dim text on dark hero cards
  gold: '#eec27f', // sparkle gold
  goldBright: '#f5d492',
  peach: '#f4dcc9', // the one light feature card (reference peach)
  peachInk: '#2a2119', // text on the peach card
  peachMuted: '#7a6552', // secondary text on the peach card
  inkDark: '#26201a', // dark text on light controls (pills, knobs)
  warmCard: '#282119', // warm-tinted dark card (selected states)
  barTrack: 'rgba(247,242,231,0.14)', // progress track on dark cards
  radioOff: '#3a3c44',
  dash: '#3d3f47',
  chevron: '#7a7985',
  doBg: '#1e2b1c',
  doLine: '#31482c',
  doInk: '#a9c687',
  dontBg: '#2e211a',
  dontLine: '#4c3421',
  dontInk: '#f0a35e',
  skin: '#dfa96f', // BeardGlyph skin (reads on dark tiles)
  danger: '#e0654a',
};

export const FONT = {
  serif: 'Fraunces_600SemiBold',
  serifBold: 'Fraunces_700Bold',
  regular: 'Outfit_400Regular',
  medium: 'Outfit_500Medium',
  semibold: 'Outfit_600SemiBold',
  bold: 'Outfit_700Bold',
};

// Soft amber glow used on the accent hero elements (center tab button,
// primary buttons, chart end-dot halo is drawn in SVG instead).
export const GLOW = {
  shadowColor: '#f08a24',
  shadowOpacity: 0.45,
  shadowRadius: 16,
  shadowOffset: { width: 0, height: 6 },
  elevation: 8,
};

// Beard-growth phases, keyed off the day counter. Used for the Home
// greeting subline and milestone copy. The journey anchors on Day 1.
export function phaseForDay(day) {
  if (day <= 1) return { key: 'start', line: 'Day 1 — every beard you admire started exactly here.' };
  if (day <= 14) return { key: 'itch', line: 'The itch phase — push through, it passes.' };
  if (day <= 30) return { key: 'awkward', line: 'The awkward phase ends soon. Hold the line.' };
  if (day <= 60) return { key: 'filling', line: 'It is filling in now. Length is doing the work.' };
  return { key: 'longgame', line: 'Past Day 60 — the long game. Keep it shaped.' };
}

// Time-of-day greeting for the Home header (reference: "Good Evening!").
export function greetingForHour(h = new Date().getHours()) {
  if (h < 5) return 'Still up?';
  if (h < 12) return 'Good morning!';
  if (h < 18) return 'Good afternoon!';
  return 'Good evening!';
}
