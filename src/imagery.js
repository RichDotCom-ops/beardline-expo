// Beardline v2 person imagery — one photorealistic AI man, generated
// 2026-12-22 (base portrait + chained edits, so it is the same person,
// shirt, background and warm amber rim light in every frame). He is the
// app's sample journey: onboarding hero, guide covers, and the sample
// timeline shown before a user has photos of their own. The user's own
// check-in photos are always the real content — these never pretend
// to be the user.
export const MAN_DAY1 = require('../assets/man-day1.jpg'); // clean-shaven — Day 1
export const MAN_DAY7 = require('../assets/man-day7.jpg'); // one week of stubble
export const MAN_DAY21 = require('../assets/man-day21.jpg'); // short, neat beard
export const MAN_DAY60 = require('../assets/man-day60.jpg'); // full beard
export const MAN_TOP = require('../assets/man-top.jpg'); // mustache-led + chin patch

// The sample journey, in order — used by the Progress empty state.
export const SAMPLE_STAGES = [
  { img: MAN_DAY1, day: 1, label: 'Clean start' },
  { img: MAN_DAY7, day: 7, label: 'Stubble' },
  { img: MAN_DAY21, day: 21, label: 'Short beard' },
  { img: MAN_DAY60, day: 60, label: 'The goal' },
];

// Cover image for a guide: style guides get the matching portrait,
// fix-a-problem guides keep their icon art (returns null).
export function guideCover(guide) {
  if (!guide || guide.kind !== 'style') return null;
  if (guide.goalId === 'full') return MAN_DAY60;
  if (guide.goalId === 'chin') return MAN_DAY21;
  if (guide.goalId === 'top') return MAN_TOP;
  return MAN_DAY21;
}
