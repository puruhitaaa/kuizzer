---
target: packages/video-engine/src/Root.tsx
total_score: 16
max_score: 24
na_heuristics: 3,7,9,10
p0_count: 2
p1_count: 1
timestamp: 2026-08-15T04-42-56Z
slug: packages-video-engine-src-root-tsx
---
## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|:-----:|-----------|
| 1 | Visibility of System Status | 3 | Clear round indicator (`Round 1/3`) and countdown, but lacks visual indicator for active clue. |
| 2 | Match System / Real World | 3 | Follows familiar trivia/game-show tropes, but visual energy is muted compared to viral short-form media. |
| 3 | User Control and Freedom | `n/a` | *Non-interactive linear video playback format.* |
| 4 | Consistency and Standards | 2 | Inconsistent badge and numbering conventions across templates (Letters vs `#Numbers` vs standalone numerals). |
| 5 | Error Prevention | 3 | Fallbacks and safe bounds prevent runtime crashes, but edge cases in landscape grid math exist. |
| 6 | Recognition Rather Than Recall | 3 | Sequential clues remain visible on screen throughout the round. |
| 7 | Flexibility and Efficiency | `n/a` | *Non-interactive video playback format.* |
| 8 | Aesthetic and Minimalist Design | 2 | Web-style glassmorphism with low contrast, undersized text, and uncoordinated gradient palettes. |
| 9 | Error Recovery | `n/a` | *No interactive input error states.* |
| 10 | Help and Documentation | `n/a` | *Self-contained entertainment media.* |
| **Total** | | **16/24** | **Acceptable (66.7%)** |

---

## Design Specificity Verdict

**Verdict:** *Generic Web Glassmorphism Transposed to a Vertical Video Canvas*

- **LLM Assessment**: While the pedagogical structure (Rounds -> Progressive Clues -> Suspense -> Reveal) aligns with viral quiz formats, the visual language is adapted from a standard React/Tailwind web dashboard rather than a high-energy broadcast video. Subtle borders (`rgba(255,255,255,0.1)`), 14px–24px desktop typography, and tame `#10b981` modal cards fail to deliver the punch and thumb-stopping authority needed for TikTok/Reels feeds.
- **Deterministic & Mechanical Scan**: `detect.mjs` returned 0 class matches (inline styling pattern), but deep AST inspection uncovered **7 critical mechanical defects**, including wall-clock CSS `transition` properties that fail in frame-by-frame Remotion renders, broken npm render scripts, missing font imports, and severe safe-zone violations.
- **Visual Overlays**: Remotion video engine renders headless frame sequences; browser DOM overlay injection was not applicable.

---

## Overall Impression

The video engine has a rock-solid structural architecture with cleanly abstracted layouts and smooth Remotion spring interpolation math. However, it currently looks and behaves like a screen recording of a desktop SaaS dashboard rather than a purpose-built, high-octane short-form video show. Scaling up typography, fixing platform safe zones, and replacing web-like cards with broadcast-grade kinetic graphics will transform this into a viral-ready engine.

---

## What's Working

1. **Modular Layout Composition**: Clean separation of quiz round layout primitives (`SequentialClues`, `FourPicsGrid`, `ZoomBlurReveal`, `TriviaCard`) driven by typed JSON configs.
2. **Spring Physics & Temporal Pacing**: Natural easing curves using Remotion's `spring()` and `interpolate()` create smooth entry and exit transitions.
3. **Structured Psychological Arc**: Clear 3-act tension curve: question hook (0–2s) -> clue investigation (2–7s) -> countdown suspense (7–10s) -> answer catharsis & factoid (10–14s).

---

## Priority Issues

### 🔴 [P0] Critical Safe Zone Occlusion on 9:16 Mobile Feeds
- **What**: Header elements (`QuizHeader.tsx:44`) and countdown timer (`CountdownSuspense.tsx:52`) are positioned within the top 150px and bottom 250px of the canvas.
- **Why it matters**: In TikTok, Reels, and YouTube Shorts, native platform UI (username, captions, music marquee, top tabs, and right-hand engagement rails) directly covers these elements, obscuring the quiz title and countdown.
- **Fix**: Apply a strict vertical video safe zone padding (`padding: 220px 80px 380px 60px` on 1080×1920) or shift the countdown timer to the center-mid canvas.
- **Suggested Command**: `$impeccable layout`

### 🔴 [P0] Wall-Clock CSS Transitions Inside Frame-by-Frame Video Engine
- **What**: `SequentialClues.tsx:67` (`transition: "all 0.3s ease"`) and `ZoomBlurReveal.tsx:71` (`transition: "filter 0.1s linear"`) use CSS transitions.
- **Why it matters**: Headless Remotion rendering (`remotion render`) computes frames deterministically at step intervals (`useCurrentFrame()`). CSS transitions rely on browser wall-clock ticks, resulting in skipped or stuttering animations in the exported MP4.
- **Fix**: Replace all CSS transitions with Remotion `interpolate()` or `spring()` driven by `frame`.
- **Suggested Command**: `$impeccable animate`

### 🟠 [P1] Desktop Typography Scale on High-DPI Mobile Canvas
- **What**: Font sizes range between 14px and 38px (`questionText: 38px`, `clue.text: 24px`, badges: `14px`) on a 1080×1920 canvas.
- **Why it matters**: On a 6-inch smartphone, 24px is equivalent to ~8pt text, making it virtually unreadable while scrolling at feed velocity.
- **Fix**: Scale typography up by ~2x: Question titles to `64px–72px` (heavy weight), Clue text to `36px–44px`, Badges to `22px–26px`, and Answer titles to `80px–96px`.
- **Suggested Command**: `$impeccable typeset`

### 🟡 [P2] Fragmented Palette & Inconsistent Component Badge System
- **What**: Components use disconnected ad-hoc gradients (amber/red, pink/violet, emerald, indigo, cyan) and conflicting numbering systems (A/B/C/D pills vs `#1/#2` badges vs raw numerals).
- **Why it matters**: Damages channel identity and creates cognitive dissonance across different quiz formats.
- **Fix**: Centralize a cohesive design token system in `types.ts` with defined semantic roles (Primary Accent, Clue Step, Urgency Timer, Reward/Success) and standardized pill badges.
- **Suggested Command**: `$impeccable colorize`

### 🟢 [P3] Tame Web-Modal Answer Reveal Lacks Video Catharsis
- **What**: `AnswerReveal.tsx` is rendered as a static web card with a subtle green border glow.
- **Why it matters**: The answer reveal is the emotional peak of the video; a tame dialog box fails to trigger the dopamine hit that drives engagement and shares.
- **Fix**: Add high-energy broadcast punch: camera punch-in scale (`scale(1.12) -> scale(1.0)`), animated celebration burst, high-contrast typography banner, and sound ducking.
- **Suggested Command**: `$impeccable delight`

---

## Persona Red Flags

- **Alex (The 0.5s Fast Skimmer)**:
  - *Red Flag:* The hook question is too small (38px) and takes 15 frames to fade in. Alex swipes past before reading the premise.
  - *Red Flag:* In `SequentialClues`, the 2-second gap between clues without active visual pulse feels slow and low-energy.
- **Jordan (First-Time Quiz Player)**:
  - *Red Flag:* Timer in `CountdownSuspense` is hidden under TikTok caption overlays, so Jordan doesn't realize there's a 3-second limit until the answer suddenly pops up.
  - *Red Flag:* Numbering conventions shift between rounds (A/B/C/D in TriviaCard vs #1/#2/#3 in SequentialClues), causing split-second confusion.
- **Casey (Mobile Viewer in Bright / Noisy Environment)**:
  - *Red Flag:* Thin font weights (`fontWeight: 600/700`) without heavy drop-shadow or text stroke wash out on bright phone screens when rendered over high-brightness photo backgrounds.
  - *Red Flag:* Small clue badges (14px) are illegible on a 5.8"–6.1" display.

---

## Minor Observations

1. **Broken NPM Script**: `package.json:16` specifies `remotion render src/index.ts QuizVideo`, but compositions in `Root.tsx` are named `QuizVideoVertical` and `QuizVideoLandscape`.
2. **Missing Font Imports**: No `@remotion/google-fonts` or `@font-face` are imported; headless render falls back to OS default fonts, risking layout shifts across different render workers.
3. **SVG Gradient ID Collisions**: `CountdownSuspense.tsx` hardcodes `<linearGradient id="timerGradient">`, risking SVG ID conflicts if multiple SVGs are rendered.

---

## Questions to Consider

1. *What if the countdown timer wasn't a separate bottom card, but an urgent perimeter light-beam or a glowing header ring that constricts as time runs out?*
2. *What if the active clue dynamically zoomed to 1.08x while previous clues dimmed to 60% opacity, forcing the viewer's eye exactly where new information appears?*
3. *What would Kuizzer look like with an unmistakable broadcast brand typography (e.g. ultra-heavy condensed display font with vibrant 4px dark borders) that instantly brands the channel across social feeds?*
