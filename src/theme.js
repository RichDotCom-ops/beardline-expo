// Beardline theme — warm barbershop card, from the approved design
// mockups (~/workspace/beard-app/design-mockups/src/styles.css).
// Single light theme, exactly as designed.
export const C = {
  bg: '#f6f0e5',
  surface: '#fffdf8',
  ink: '#26201a',
  ink2: '#4c4436',
  muted: '#8d8071',
  faint: '#a99c88',
  line: '#e8ddc9',
  accent: '#b06f28',
  accentDeep: '#8a5416',
  accentSoft: '#f4e5cb',
  inkSoft: '#efe9db',
  cream: '#fdf9f0',
  creamDim: '#cfc4ab',
  gold: '#d8b988',
  goldBright: '#eec27f',
  warmCard: '#fffaf0',
  barTrack: '#453b2d',
  radioOff: '#d8cbb2',
  dash: '#d5c5a4',
  chevron: '#b9ab90',
  doBg: '#eef0e2',
  doLine: '#dde0c8',
  doInk: '#5c6b34',
  dontBg: '#f7e9dd',
  dontLine: '#ecd9c2',
  dontInk: '#9a5a1c',
  skin: '#e0b285',
};

export const FONT = {
  serif: 'Fraunces_600SemiBold',
  serifBold: 'Fraunces_700Bold',
  regular: 'Outfit_400Regular',
  medium: 'Outfit_500Medium',
  semibold: 'Outfit_600SemiBold',
  bold: 'Outfit_700Bold',
};

// Beard-growth phases, keyed off the day counter. Used for the Home
// day-card line and milestone copy.
export function phaseForDay(day) {
  if (day <= 14) return { key: 'itch', line: 'The itch phase — push through, it passes.' };
  if (day <= 30) return { key: 'awkward', line: 'The awkward phase ends soon. Hold the line.' };
  if (day <= 60) return { key: 'filling', line: 'It is filling in now. Length is doing the work.' };
  return { key: 'longgame', line: 'Past Day 60 — the long game. Keep it shaped.' };
}
