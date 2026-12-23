# Beardline — Build Notes

## v2 — dark premium redesign (2026-12-22, local commit, NOT pushed/built)

Hassan's direction: copy the design language of a dark smart-lamp app
reference (near-black UI, glowing amber accent, big rounded cards,
greeting header, raised center tab button) — and the journey starts at
**Day 1**, never framed around Day 60.

- **Palette (src/theme.js):** bg `#141519`, cards `#1f2127`/`#26282f`,
  cream text `#f7f2e7`, one glowing amber accent `#f08a24` (evolved from
  v1 copper), light peach `#f4dcc9` reserved for the Home hero card.
  Fraunces + Outfit unchanged. `app.json`: `userInterfaceStyle: "dark"`,
  splash bg `#141519`.
- **Components:** greeting header (round avatar + name + sparkle + dark
  circular + button); new **growth chart card** (react-native-svg —
  cumulative check-ins by day, glowing amber line + soft fill, Day 1 →
  Today axis, honest empty state); **peach hero card** on Home = the
  featured guide with photo + accent pill; Day card keeps a Day 1 → Day 60
  progress bar (Day 60 is only the distant goal marker) and shows the
  sample portrait with a "Sample" tag until the user has a photo;
  **tab bar is now 5 slots** — Today, Progress, raised glowing amber
  CAMERA button (opens check-in directly), Guides, Profile.
- **Person imagery (assets/man-*.jpg):** photorealistic AI-generated man
  (image tool; base portrait + chained edits so identity/shirt/light stay
  consistent): Day 1 clean-shaven, Day 7 stubble, Day 21 short beard,
  Day 60 full beard, plus a mustache-led portrait for the Top & Mustache
  guide. Used ONLY as clearly-labeled sample/onboarding/guide imagery —
  the user's own photos remain the real content (Progress empty state
  labels the strip "A sample journey").
- **Behavior:** identical to v1 — same storage keys, onboarding logic,
  compare slider, timelapse, guides, reminders, settings. Visual only.
  Day-1 anchoring: new `phaseForDay` 'start' phase for Day 1.
- **Verified (renders, NOT a device test):** `expo lint` 0 problems,
  `expo-doctor` 20/20, `expo export` ios + web OK. Full web-export
  click-through in headless Chromium (390×844 @2x), zero console errors,
  two seeded states (fresh Day 1; Day 7 with 2 check-ins) — shots in
  `render-shots-v2/`. Camera screen rendered its permission card and the
  live view (Chromium fake-camera pattern) with the amber guide oval.
  Real camera capture / persistence / notifications still need Hassan's
  TestFlight test, same as v1.

---

Beard growth tracker. Expo SDK 58 / React Native, plain JS, tab-state
shell (mirrors the Focera project conventions). Bundle ID
`com.hassan.beardline`, version 1.0.0, build 1. Working name "Beardline",
tagline "Grow it. Track it. See it."

Positioning (the wedge): NO AI face score, photos stay on the phone,
simple Day 1 vs today progress + guides by style (chin / top / full).

## What v1 includes (all functional, no dead buttons)

- **Onboarding (3 steps):** Q1 beard goal (Full / Chin / Top & mustache),
  Q2 what slows you down (Patchy / Slow / Itch / Dry & wiry), Q3 how long
  growing (Just started / A few weeks / A few months → start date offset
  0 / 14 / 56 days) + optional name. "Skip for now" saves defaults.
  Answers personalize Home, the featured guide, and the "For you" fix guide.
- **Today (Home):** name-aware greeting, ink Day-N card (goal, phase line,
  Day 1→60 progress bar, latest photo), "Take today's photo" check-in card
  (camera + library), check-in strip, next-milestone card, featured guide.
- **Camera check-in:** expo-camera front camera, oval face-guide overlay,
  flip, capture → retake/use; library pick via expo-image-picker. Photos
  are copied into the app's documents folder (`photos/`) and indexed in
  AsyncStorage. On-device only — no upload anywhere. Multiple photos per
  day allowed; the day shows the latest.
- **Progress:** Day 1 vs latest compare with a drag slider (tap any grid
  photo to make it the "before"), timelapse player (day-ordered, ~750ms
  per photo, play/pause), stats (days growing / check-ins / days to next
  milestone), full check-in grid with Day N · date captions, long-press
  to delete a check-in (confirm dialog).
- **Guides:** 6 full written guides — Full Beard, Chin Beard, Top &
  Mustache (stage-by-stage weeks + do & don't), plus Fix-a-problem:
  Patchy spots, The 2-week itch, Dry & wiry — and an 8-item tips list.
  The user's goal guide is featured; the fix guide matching their
  onboarding struggle is badged "For you". Guides can be saved to the plan.
- **Profile (Settings):** edit name, change goal (featured guide follows),
  reset start date ("I actually started…"), photo-reminder toggle (local
  notification every 2 days via expo-notifications), saved guides list,
  About, privacy card, erase-everything (profile + photos + settings).
- No account, no server, no analytics/ads SDKs, no AI scoring.
  `ITSAppUsesNonExemptEncryption: false`; honest camera/photo usage
  strings; NSMicrophoneUsageDescription included pre-emptively (the
  Focera build-4 / error-90683 lesson). `supportsTablet: false`.

## Verification (2026-12-22 night) — renders, NOT device tests

- `npx expo lint`: **0 problems** (after fixing a refs-during-render
  error in the compare slider and JSX apostrophes).
- `npx expo-doctor`: **20/20 checks passed**.
- `npx expo export --platform ios`: **succeeds** (2.1MB Hermes bundle).
- `npx expo export --platform web`: succeeds; full click-through render
  pass in headless Chromium at 390×844 @2x with **zero page/console
  errors** — screenshots in `render-shots/` (01–13): all 3 onboarding
  steps, Home (empty + with photos), Progress (empty + with check-ins),
  Guides, guide detail, Profile, and the camera screen (web fake-camera
  feed; face-guide overlay + controls render).
- Photo flow exercised on web: two library picks saved as Day 1 check-ins
  (toast confirmed), Home flipped to "Today's photo is in", Progress
  stats/grid updated. Web file storage uses the documented fallback
  (source URI kept when the documents-folder copy is unavailable).
- **Not yet proven:** real camera capture, photo persistence, and
  notifications on a physical iPhone — those are proven only by Hassan's
  TestFlight test.

## Pipeline state

- Local git repo initialized; initial commit `2e2df3c` (43 files).
- **GitHub repo NOT created:** the connector's `create_repository`
  returned 403 "Resource not accessible by integration" — repo creation
  needs the browser (signed-in GitHub web UI) or Hassan. Once
  `RichDotCom-ops/beardline-expo` exists (empty, no README), push the
  text files with the connector `push-files` snapshot route (same as
  Focera) and the 4 asset PNGs via `create_or_update_file` (base64) or
  the web UI. `node_modules/`, `dist/`, `upload-state.json` are gitignored.
- **ASC bundle ID registered via API:** `com.hassan.beardline`,
  resource id `3L669G7WXP`, team RVKNJ3ZT4A. ASC API key verified working
  (Key ID 35F5X9BR7F). No Beardline app record exists yet — ASC records
  cannot be created via API.
- `upload_ipa.py` / `assign_testflight.py` are adapted from Focera's and
  guard on `BEARDLINE_APP_ID` (exit 2 with instructions until the ASC
  record exists). Run them with the focera-watch-venv python
  (`~/workspace/goals/ios-app-build/hidden_files/focera-watch-venv/bin/python`),
  which has pyjwt/requests. Delete `upload-state.json` before any NEW upload.

## Remaining steps (browser-required, in order)

1. Create the GitHub repo `RichDotCom-ops/beardline-expo` (empty) → push
   code (see above).
2. Create the ASC app record "Beardline" (bundle `com.hassan.beardline`,
   SKU `beardline-ios-001`) in App Store Connect. Minimal record only —
   no listing copy, no price, no review submission. Note the app id from
   the ASC URL → that's `BEARDLINE_APP_ID`.
3. expo.dev (signed in as @solohassen): create/link the EAS project for
   this repo, then Builds → "Build from GitHub", production profile.
   Let EAS manage iOS credentials; if a distribution cert/profile for the
   new bundle ID must be created in the Apple Developer portal, use the
   Focera precedent (generate key/CSR locally, upload CSR in the portal,
   package the .p12 with `openssl pkcs12 -export -legacy`).
4. Download the finished build's IPA through the cloud browser (the
   sandbox cannot reach Expo's CloudFront host), save it as
   `~/workspace/beardline-expo/build-1.ipa` (or set `BEARDLINE_IPA`).
5. `BEARDLINE_APP_ID=<id> <venv-python> upload_ipa.py` — judge success by
   upload state COMPLETE, then wait for the build to show VALID.
6. `BEARDLINE_APP_ID=<id> <venv-python> assign_testflight.py` — finds or
   creates the internal group "Internal Testers", ensures Hassan
   (ithassen@icloud.com) is a tester, assigns build 1, verifies.
   (First build may sit in ASC processing for a while; internal testing
   needs no beta review.)
7. Hassan installs from the TestFlight app and tests — camera behavior
   is only proven there.
