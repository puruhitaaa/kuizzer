---
target: apps/web/src/routes/index.tsx
total_score: 22
max_score: 40
na_heuristics: 
p0_count: 1
p1_count: 1
timestamp: 2026-08-15T04-13-56Z
slug: apps-web-src-routes-index-tsx
---
# Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|:-----:|-----------|
| 1 | Visibility of System Status | 3 | Good step-by-step progress during AI generation; lacks persistent header indicator for background render jobs when modal is closed. |
| 2 | Match Between System & Real World | 2 | Video timing exposed as developer-centric raw frame offsets (`+30f`, `+80f`, `180f`) rather than human-friendly seconds (`0:01s`, `0:06s`); layout templates lack visual thumbnail previews. |
| 3 | User Control and Freedom | 2 | Cannot add, delete, or reorder individual rounds or clues in the editor; no undo/redo (`Ctrl+Z`) for field modifications; cannot cancel in-flight generation. |
| 4 | Consistency and Standards | 3 | Solid Radix UI base; aspect ratio control is redundantly duplicated across Header, Generator Form, and Player Canvas. |
| 5 | Error Prevention | 2 | Video deletion in library is immediate without confirmation dialog; image URL inputs lack format validation or fallback handling. |
| 6 | Recognition Rather Than Recall | 3 | Direct tab navigation for rounds (`R1`, `R2`, `R3`), but no visual preview of off-screen rounds or clues. |
| 7 | Flexibility and Efficiency | 2 | Global export/library shortcuts exist (`⌘E`, `⌘L`), but missing playback accelerators (Spacebar to toggle play/pause, Left/Right arrow to step frames). |
| 8 | Aesthetic and Minimalist Design | 2 | Left column visual overload with 6 high-contrast gradient cards, dual sliders, 4 voice buttons, and 4 layout buttons all visible at once. |
| 9 | Error Recovery | 2 | Resilient mock fallback when backend is offline, but render error in export modal displays generic "Check backend logs" without retry actions. |
| 10 | Help and Documentation | 1 | No contextual tooltips, template descriptions, or voiceover audio sample previews. |
| **Total** | | **22/40** | **Acceptable** |

---

## Design Specificity Verdict

**LLM Assessment**:
The studio interface establishes an intuitive three-column workflow (Prompt Generator → Remotion Canvas Player → Round & Clue Inspector) that directly matches video creation mental models. However, the experience leans heavily on AI-boilerplate aesthetics—specifically multi-colored saturated gradient badges (`from-blue-500`, `from-emerald-500`, `from-amber-500`) and a generic gradient generation button. Furthermore, the round editor treats video assets like raw database rows (pasting raw Unsplash image URLs into 1-line text inputs) rather than offering a creative director's media asset experience.

**Deterministic Scan**:
- **Total findings**: 2 warnings (Exit code: `1`)
- `apps/web/src/components/studio/QuizGeneratorForm.tsx:60`: `ai-color-palette` (`from-purple-500 to-indigo-500`)
- `apps/web/src/components/studio/QuizGeneratorForm.tsx:74`: `ai-color-palette` (`from-violet-500 to-fuchsia-500`)
- **Evaluation**: True positives. The rainbow spectrum of stock Tailwind gradients in category selector pills adds gratuitous visual noise and triggers recognizable AI-slop tropes.

---

## Overall Impression
The studio's architecture provides instant zero-latency feedback through live Remotion player integration, enabling creators to preview timing, text layout, and aspect ratios immediately. However, the interface suffers from high cognitive load on input (14+ simultaneous knobs) and developer-centric data entry (raw URLs and frame counts) during fine-tuning. The biggest opportunity is elevating the workspace into a visual director's storyboard with media search and timeline-based scrubbing.

---

## What's Working
1. **Live Remotion Player Synchronization**: The direct bidirectional binding between `videoProps` and the `<Player />` canvas gives instant WYSIWYG feedback without requiring slow server-side re-renders.
2. **Resilient Offline Generation Fallback**: When API endpoints or AI services are unavailable, the client gracefully falls back to structured multi-round templates with real imagery, preventing broken states or application locks.
3. **Established Studio Keyboard Conventions**: Integration of top-level shortcuts (`⌘E` for Export, `⌘L` for Library, `Esc` to dismiss) creates a fast desktop application feel.

---

## Priority Issues

### [P0] Raw Image URL Inputs in Round Customizer
- **Why it matters**: Creators cannot easily search, upload, or preview image replacements. Broken URLs silently break Remotion canvas rendering without feedback.
- **Fix**: Replace raw URL text inputs with an interactive Media Thumbnail Card supporting Unsplash/Pexels asset search, local file drag-and-drop, and visual crop previews.
- **Suggested Command**: `$impeccable harden`

### [P1] Triplicated Aspect Ratio Controls
- **Why it matters**: Aspect ratio toggles are redundantly scattered in `Header.tsx`, `RemotionPlayerCanvas.tsx`, and as a static badge in `QuizGeneratorForm.tsx`, muddying the source of truth and cluttering toolbars.
- **Fix**: Consolidate aspect ratio selection into a single prominent segmented control in the canvas toolbar; remove redundant buttons from Header and form badges.
- **Suggested Command**: `$impeccable distill`

### [P2] Destructive Video Deletion Without Confirmation
- **Why it matters**: Clicking the small trash icon in the video library instantly deletes exported MP4 files with no confirmation prompt or undo window.
- **Fix**: Wrap deletion in an `AlertDialog` confirmation or trigger a 5-second undoable toast notification before executing permanent deletion.
- **Suggested Command**: `$impeccable harden`

### [P3] Left Sidebar Form Clutter & Choice Overload
- **Why it matters**: 6 colored gradient categories, 4 layout cards, 2 range sliders, and 4 voice buttons compete for visual attention simultaneously, violating Miller's Law (≤4 options per decision point).
- **Fix**:
  - Collapse Voice and Advanced Timing settings into an expandable disclosure accordion.
  - Simplify category pills to restrained editorial tokens with subtle active indicators.
  - Add visual wireframe preview thumbnails to Layout Template buttons.
- **Suggested Command**: `$impeccable distill`

---

## Persona Red Flags

### Jordan (First-Time Content Creator)
- **Failure Point**: Confronted with 14 inputs, abstract frame numbers (`+30f`, `+80f`), layout codes, and neural voice strings (`en-US-ChristopherNeural`) with no visual previews or audio samples.
- **Result**: High cognitive fatigue and hesitation before generating their first quiz.

### Alex (Power User / High-Volume Shorts Creator)
- **Failure Point**: Cannot add a 4th round, delete an unwanted round, reorder clues, or press `Spacebar` to toggle canvas playback.
- **Result**: Trapped in a rigid template structure with slow manual editing workflows.

### Sam (Accessibility-Dependent User)
- **Failure Point**: Tooltips hardcode Mac-specific `<kbd>⌘E</kbd>` shortcuts for all platforms, custom tab switchers lack standard ARIA attributes (`aria-pressed`, `role="tab"`), and micro-copy (`text-[10px]`) drops below high-contrast readability thresholds.
- **Result**: Screen readers and keyboard-only navigation miss essential structural states.

---

## Minor Observations
- **Missing Audio Management**: `DEFAULT_QUIZ_PROPS` defines `audioTrack.bgmVolume` and `bgmUrl`, but the studio lacks a background music selector or audio volume slider.
- **Canvas Viewport Letterboxing**: `max-h-[620px]` on the 9:16 vertical canvas container causes letterboxing on smaller 13" laptop screens.
- **Lack of Text Safe-Zone Boundaries**: Question and clue input fields have no max character counter or canvas boundary warnings, risking text clipping inside Remotion video safe zones.
- **No Voice Preview**: Voiceover selection provides no audio sample playback button.

---

## Questions to Consider
1. *What if the generator accepted a single natural-language topic prompt (e.g., "Create a 3-round 90s Pop Culture quiz") and intelligently configured layout, voice, and pacing automatically?*
2. *What if clue reveal timing was adjusted via a visual timeline scrubber beneath the player canvas rather than manual frame offset numbers?*
3. *What would a full director's audio suite look like, allowing custom BGM track selection and sound effect volume mixing?*
