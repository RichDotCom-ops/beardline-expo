// Beardline content: onboarding options, milestones, tips, and the
// guide library. All copy is written for the app — honest, practical,
// no miracle claims (the wedge vs the AI-scan apps: no scores, no
// products that "grow" beards, just progress you can see).

export const GOAL_DAYS = 60;

export const GOALS = [
  {
    id: 'full',
    title: 'Full beard',
    blurb: 'The classic. Full jaw, chin and cheeks, grown out.',
    glyph: 'full',
  },
  {
    id: 'chin',
    title: 'Chin beard',
    blurb: 'Goatee and chin, with the cheeks kept clean.',
    glyph: 'chin',
  },
  {
    id: 'top',
    title: 'Top & mustache',
    blurb: 'Mustache-led. Sharp, clean, all about the top.',
    glyph: 'top',
  },
];

export const STRUGGLES = [
  { id: 'patchy', title: 'Patchy spots', blurb: 'It grows in uneven', icon: 'dots' },
  { id: 'slow', title: 'Slow growth', blurb: 'Feels like nothing changes', icon: 'clock' },
  { id: 'itch', title: 'The itch', blurb: 'Weeks 2–3 are rough', icon: 'spark' },
  { id: 'dry', title: 'Dry & wiry', blurb: 'Needs taming and care', icon: 'drop' },
];

// How-long answers set the start date: Day 1 = today - offsetDays.
export const DURATIONS = [
  { id: 'fresh', title: 'Just started', blurb: 'Day 1 is today', offsetDays: 0 },
  { id: 'weeks', title: 'A few weeks', blurb: 'About 2 weeks in', offsetDays: 14 },
  { id: 'months', title: 'A few months', blurb: 'About 8 weeks in', offsetDays: 56 },
];

export const MILESTONES = [
  { day: 7, label: 'One week in', note: 'Stubble stage done. The itch is warming up — a little oil helps.' },
  { day: 14, label: 'Two weeks', note: 'The itch peaks around now and passes for most guys. Hold on.' },
  { day: 30, label: 'First shape-up', note: 'Time for a careful neckline. Your guide has the steps ready.' },
  { day: 45, label: 'Halfway there', note: 'Length is doing the work now — patches start to disappear.' },
  { day: 60, label: 'Day 60 — goal day', note: 'Compare Day 1 vs today. That photo is the whole point.' },
  { day: 90, label: 'The long game', note: 'Past the goal. Keep the edges clean and the length growing.' },
];

export const TIPS = [
  {
    title: 'The 2-week itch is normal.',
    body: "It's the sharp cut ends curling back into the skin — it passes by week 3 for almost everyone.",
  },
  {
    title: 'Brush down, not up.',
    body: 'Downward brushing trains the growth direction over time, and it makes the beard look fuller today.',
  },
  {
    title: 'Same light, same angle.',
    body: "Mirrors lie because your brain fills in the gaps. Your check-in photos don't — that's why you take them.",
  },
  {
    title: 'Week 3 is where most guys quit.',
    body: 'Your beard at week 3 is not your beard. Give every grow-out a fair 4 weeks before you judge it.',
  },
  {
    title: 'Warm water, never hot.',
    body: 'Hot water feels good and strips the oils that keep the beard soft. Warm wins, every time.',
  },
  {
    title: 'The neckline rule.',
    body: "Two fingers above the Adam's apple — everything below that line goes, everything above it stays.",
  },
  {
    title: 'Keep cheek lines natural.',
    body: 'A cheek line carved too low is the fastest way to make a full beard look thin. Follow the line you were given.',
  },
  {
    title: 'Sleep is a growth tool.',
    body: 'Hair is protein and time. Eat enough of the first, give it the second, and get out of the way.',
  },
];

export const GUIDES = [
  {
    id: 'guide-full',
    kind: 'style',
    goalId: 'full',
    glyph: 'full',
    title: 'The Full Beard Guide',
    subtitle: 'Eight weeks from stubble to a full, shaped beard. Here\u2019s the whole road.',
    readTime: '6 min',
    heroTag: 'The week 8 look',
    stages: [
      {
        kicker: 'Weeks 1–2',
        title: 'The itch phase',
        body: "Right now it's stubble with sharp, freshly cut ends, and around day 10 those ends start curling back into the skin. That's the itch — it's mechanical, not a sign anything is wrong. Wash with warm (never hot) water, pat dry, and work a few drops of beard oil or plain moisturizer into the skin underneath. Don't judge coverage yet: at two weeks you are looking at maybe a third of the hair that is coming.",
      },
      {
        kicker: 'Weeks 3–4',
        title: 'The awkward phase',
        body: "This is the stretch that ends most grow-outs. The beard looks patchier before it looks fuller, because hairs grow at different speeds and the short ones haven't caught up. It also looks untidy — that's length without shape, and it's temporary. Hands off the trimmer. The only cleanup allowed is stray hairs well below the neckline line (two fingers above the Adam's apple). Push through this and the whole thing changes.",
      },
      {
        kicker: 'Weeks 5–8',
        title: 'It fills in',
        body: "Length is the great fixer: longer hairs drape over the thinner spots (barbers call it the curtain effect), and the patches that looked bare at week 3 often vanish by week 7. Now you can shape. Set the neckline properly, keep the cheek line where it naturally grows, and start brushing downward daily to train the direction. Take your check-in photo — this is the week the Day 1 comparison gets fun.",
      },
      {
        kicker: 'Weeks 9+',
        title: 'The long game',
        body: "Past eight weeks it's maintenance, not hope. Trim split ends every few weeks, keep the neckline and cheeks tidy every few days, and wash two or three times a week — not daily. Growth slows to about a centimeter a month, so small consistent care beats big occasional fixes. Your photos every few days are how you prove to yourself it's still moving.",
      },
    ],
    dos: [
      'Give it 4 full weeks first',
      'Brush daily, downward',
      'Warm water, never hot',
      'Photograph it — eyes miss slow change',
    ],
    donts: [
      'Trim the cheek line low',
      'Shave up to the jawline',
      'Compare week 2 to week 8',
      'Pluck strays one by one',
    ],
  },
  {
    id: 'guide-chin',
    kind: 'style',
    goalId: 'chin',
    glyph: 'chin',
    title: 'The Chin Beard Guide',
    subtitle: 'Grow the chin strong, keep the cheeks clean. Six weeks to the shape.',
    readTime: '6 min',
    heroTag: 'The week 6 look',
    stages: [
      {
        kicker: 'Weeks 1–2',
        title: 'Grow everything first',
        body: "Counterintuitive, but a chin beard starts as a full beard. Grow everything for two weeks without carving anything. You need to see where your chin density is actually strongest — for most guys it's the center strip and the mustache connection — and you can't map it at stubble length. Itch care is the same as any grow-out: warm water, moisturizer, patience.",
      },
      {
        kicker: 'Weeks 3–4',
        title: 'Map the chin',
        body: "Now study your check-in photos. Where does the chin hair grow thickest? Does the mustache connect to the chin patch, or is there a gap? Both are fine — they just lead to different shapes. A connected grow-out gives you the classic goatee circle; a gap gives you a separate mustache and chin anchor, which suits a lot of faces. Decide which one your face is offering before any blade comes out.",
      },
      {
        kicker: 'Weeks 5–6',
        title: 'Carve the shape',
        body: "Cheeks come off in stages: clippers first, then a razor for the clean finish, working from the outside in and stopping a few millimeters wide of your final line. You can always take more off tomorrow; you can't put it back. Keep the chin itself longer than you think — the chin patch carries the whole look, and a little extra length reads as strength, not mess.",
      },
      {
        kicker: 'Weeks 7–8',
        title: 'Detail and maintain',
        body: "A chin beard lives or dies on its edges, so touch them up every two or three days rather than doing a big weekly reset. The skin under the chin works hard (collars, hands, zippers), so a drop of oil there keeps it calm. Keep taking photos from the front and the side — the side view is where a chin beard's shape really shows.",
      },
    ],
    dos: [
      'Grow first, carve second',
      'Leave an extra millimeter at the edges',
      'Keep the mustache in the plan',
      'Check the side view in photos',
    ],
    donts: [
      'Carve anything on day 1',
      'Chase symmetry side to side',
      'Cut the chin patch short',
      'Widen the bare-cheek area over time',
    ],
  },
  {
    id: 'guide-top',
    kind: 'style',
    goalId: 'top',
    glyph: 'top',
    title: 'The Top & Mustache Guide',
    subtitle: 'Shape and thicken the top. The slowest grow, the sharpest payoff.',
    readTime: '5 min',
    heroTag: 'The week 8 look',
    stages: [
      {
        kicker: 'Weeks 1–2',
        title: 'Hands off',
        body: "Mustache hair grows slower than beard hair and looks thinner than it is, because it's lying flat against the lip. For the first two weeks the only job is to not trim anything — especially not the hairs creeping over your lip. That overhang is next month's thickness. If it annoys you at meals, push it to the sides with your fingers; that's the beginning of training it.",
      },
      {
        kicker: 'Weeks 3–4',
        title: 'Train the sweep',
        body: "Start brushing or combing the mustache out to the sides every day, from the center parting outward. Warm water in the shower softens it; a pea-sized amount of mustache wax, warmed between your fingers, holds the sweep while it learns. This is the awkward phase for the top — it will poke your lip and get in your food. A straw and a napkin get you through it.",
      },
      {
        kicker: 'Weeks 5–6',
        title: 'First careful trim',
        body: "Only now, and only the hairs that cross the lip line. Use small scissors, never clippers, on a dry mustache (wet hair hangs longer and you'll cut too much), in good light, a few hairs at a time. Trim the bottom edge only. The top edge — where the mustache meets the nose — never gets trimmed; that's where your thickness lives.",
      },
      {
        kicker: 'Weeks 7–8',
        title: 'Shape the style',
        body: "With real length you get to choose your finish: a natural sweep, a full chevron that covers the top lip, or the first curl of a handlebar if the ends are long enough to twist. Tails and curls are a length game — most guys need ten-plus weeks — so keep growing if that's the goal. Keep the center line clean, keep training the sweep, and let your check-in photos judge the thickness, not the mirror.",
      },
    ],
    dos: [
      'Brush sideways, daily',
      'Trim dry, never wet',
      'Use scissors, not clippers',
      'Carry a small comb',
    ],
    donts: [
      'Trim the top edge — ever',
      'Judge it before week 4',
      'Use beard oil to hold it (wax holds)',
      'Cut the overhang in week 1',
    ],
  },
  {
    id: 'fix-patchy',
    kind: 'fix',
    glyph: 'dots',
    title: 'Patchy spots',
    subtitle: 'The fill-in plan — why patches happen and what actually helps.',
    readTime: '4 min',
    heroTag: 'Fill-in plan',
    stages: [
      {
        kicker: 'Why it happens',
        title: 'Follicles run on different clocks',
        body: "Every follicle cycles on its own schedule, so at any moment some of yours are weeks behind the rest. Cheeks are also genetically the thinnest zone for most men — the jaw and chin get the density, the cheeks get what's left. A patch at week 2 usually isn't an empty spot; it's a slow neighborhood. That's why the mirror at week 2 is the worst judge you own.",
      },
      {
        kicker: 'The rule',
        title: 'No verdict before 8 weeks',
        body: "Give any grow-out eight full weeks before you decide a patch is permanent. As surrounding hair lengthens it drapes over thinner areas — the curtain effect — and coverage at week 8 routinely looks nothing like week 3. Trimming a patch 'to even it out' does the opposite: it removes the length that was about to cover it.",
      },
      {
        kicker: 'What helps',
        title: 'Time, sleep, and evidence',
        body: "What actually helps is unglamorous: time, sleep, decent food, and not picking at it. Brushing distributes the skin's natural oils and trains hairs to lie across gaps. And take your check-in photos — patchiness improves so gradually that your eyes adapt and miss it, while a Day 1 vs Day 40 comparison shows it plainly.",
      },
      {
        kicker: 'What doesn\u2019t',
        title: 'No product grows new follicles',
        body: "Be honest with yourself about oils and supplements with big promises: nothing you rub on your face is proven to create new follicles. If a spot is still bare after about four months of growth, it's most likely your pattern — and that's fine. Plenty of strong looks are built around it: a chin beard or a mustache-led style turns a patchy cheek into a non-issue.",
      },
    ],
    dos: [
      'Wait the full 8 weeks',
      'Brush hairs across the gaps',
      'Compare photos, not mirrors',
      'Style around true bare spots',
    ],
    donts: [
      'Shave the patch to "restart" it',
      'Buy miracle growth oils',
      'Judge coverage at week 2',
      'Trim the long hairs covering it',
    ],
  },
  {
    id: 'fix-itch',
    kind: 'fix',
    glyph: 'spark',
    title: 'The 2-week itch',
    subtitle: 'Soothe it, don\u2019t shave it. It peaks, then it\u2019s gone.',
    readTime: '3 min',
    heroTag: 'Soothe it',
    stages: [
      {
        kicker: 'Why it happens',
        title: 'Sharp ends and dry skin',
        body: "A razor cuts each hair at an angle, leaving a sharp tip. As the beard grows, those tips curl back and poke the skin — right around days 7 to 14, when the length is exactly wrong. Add skin that's suddenly trapped under hair and drying out, and you get the famous itch. It peaks fast and, for most guys, is gone by week 3 as the ends soften and lift away from the skin.",
      },
      {
        kicker: 'The routine',
        title: 'Wash, soften, lift',
        body: "Wash once a day with warm water; use a gentle cleanser only two or three times a week, since daily shampoo strips the oils your skin is short on already. Pat dry — don't rub. While the skin is still slightly damp, work in moisturizer or a few drops of beard oil, getting it to the skin, not just the hair. Then brush gently: lifting the ends up off the skin stops most of the poking.",
      },
      {
        kicker: 'Getting through',
        title: 'Two rough weeks, then clear',
        body: "Cold water on a cloth helps on the worst evenings. Loose collars help. Mostly it's a calendar problem: mark the day you started, and remember that day 14-ish is the top of the hill. Nearly every guy who quit a beard quit inside this window, and nearly every guy who got through it says the same thing — it just stopped.",
      },
    ],
    dos: [
      'Moisturize the skin, not just the hair',
      'Brush to lift ends off the skin',
      'Warm water only',
      'Wait it out — week 3 is clear',
    ],
    donts: [
      'Scratch — it breaks the skin',
      'Use alcohol aftershave',
      'Shave "just the itchy part"',
      'Wash with shampoo every day',
    ],
  },
  {
    id: 'fix-dry',
    kind: 'fix',
    glyph: 'drop',
    title: 'Dry & wiry',
    subtitle: 'The care routine for a beard that feels like a brush.',
    readTime: '4 min',
    heroTag: 'Care routine',
    stages: [
      {
        kicker: 'Why it happens',
        title: 'Beards run dry by design',
        body: "Beard hair is coarser than scalp hair, and the face makes less oil than the scalp does — so a beard is fighting dryness from both ends. The longer it gets, the farther the ends are from the skin's oil, and the drier and wirier they feel. Add hot water and daily washing and you've built a perfect straw. The fix is a routine, not a product.",
      },
      {
        kicker: 'The routine',
        title: 'Wash less, condition always',
        body: "Wash two or three times a week at most, and condition every single wash — conditioner is doing more for a wiry beard than any oil. Apply beard oil to a damp beard, not a dry one: oil seals in water, it doesn't add it. For hold and extra moisture, work a little balm through after the oil. Brush morning and evening to spread it all evenly.",
      },
      {
        kicker: 'Keeping it',
        title: 'Ends and heat',
        body: "Split ends make a beard feel wirier than it is — once it's long, trim the scraggly ends every few weeks. If you blow-dry, use warm air and a brush, and save it for occasions; daily high heat undoes the routine. Check your progress photos in the same light: a cared-for beard shows it within two weeks.",
      },
    ],
    dos: [
      'Condition every wash',
      'Oil on a damp beard',
      'Wash 2–3 times a week, max',
      'Trim split ends as it grows',
    ],
    donts: [
      'Use hot water',
      'Blow-dry hot, every day',
      'Pile on more product instead',
      'Skip conditioner',
    ],
  },
];

export function guideById(id) {
  return GUIDES.find((g) => g.id === id) || null;
}

export function goalGuide(goalId) {
  return GUIDES.find((g) => g.kind === 'style' && g.goalId === goalId) || GUIDES[0];
}

export function goalTitle(goalId) {
  const g = GOALS.find((x) => x.id === goalId);
  return g ? g.title : 'Full beard';
}
