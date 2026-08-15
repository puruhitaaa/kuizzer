---
target: apps/web/src/routes/__root.tsx and related components
total_score: 13
max_score: 40
na_heuristics: 
p0_count: 1
p1_count: 1
timestamp: 2026-08-15T04-07-40Z
slug: apps-web-src-routes-root-tsx
---
## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|:-----:|-----------|
| 1 | Visibility of System Status | 1/4 | No project name, auto-save / dirty status, or API connection indicator in the shell. `loader.tsx` is an uninformative spinning icon without context. |
| 2 | Match System / Real World | 2/4 | Uses video terminology ("Export MP4", "Library") but lacks expected studio conventions in the shell (timecode, audio track state, composition dimensions badge). |
| 3 | User Control and Freedom | 1/4 | Hardcoded `<body className="overflow-hidden">` and forced `dark` theme in `__root.tsx` traps smaller viewports. No theme toggle, no full-screen studio mode, no undo/redo in shell. |
| 4 | Consistency and Standards | 2/4 | Mixes disparate gradient treatments (indigo/purple/pink logo vs. emerald/teal export vs. neutral outline) with OKLCH theme tokens. Unused `aspectRatio` prop in Header. |
| 5 | Error Prevention | 1/4 | No `beforeunload` warning when unsaved quiz state exists. No confirmation or warning state if export is clicked with empty/invalid questions. |
| 6 | Recognition Rather Than Recall | 2/4 | On smaller screens, text labels collapse into icons (`hidden sm:inline`) without accessible `Tooltip` wrappers, forcing users to guess icon meanings. |
| 7 | Flexibility and Efficiency | 1/4 | Zero global keyboard shortcuts (`⌘E` export, `⌘L` library, `Space` preview, `⌘K` command palette). |
| 8 | Aesthetic and Minimalist Design | 2/4 | Header has visual clutter from mismatched saturated gradients while lacking essential metadata (quiz topic / duration / aspect ratio). |
| 9 | Error Recovery | 1/4 | `__root.tsx` defines neither `errorComponent` nor `notFoundComponent`. Any runtime error in the tree results in an unhandled blank screen. |
| 10 | Help and Documentation | 0/4 | Zero help triggers, guided tour, shortcut cheat-sheet, tooltips, or support links in the shell. |
| **Total** | | **13/40** | **Deficient / High Friction (Band D)** |

---

## Design Specificity Verdict

**Verdict**: **Generic AI Tool Wrapper with Missed Video/Quiz Studio Character**

### LLM Assessment
The root shell and header follow the ubiquitous "AI Wrapper" boilerplate: sticky 14-height bar with a rainbow gradient square icon (`from-indigo-600 via-purple-600 to-pink-500`), a badge with version numbers (`Studio v1.0`), an emerald/teal export button, and a dark-mode-only canvas. It lacks structural features specific to an automated short-form video quiz workstation (e.g., active quiz title/project breadcrumb, video duration/audio timecode counters, aspect ratio status, cloud sync / dirty save status). Furthermore, TanStack Router’s `__root.tsx` is completely decoupled from the layout shell; `header.tsx` is manually imported into `routes/index.tsx`, destroying layout continuity across future routes.

### Deterministic Scan
- **Total Warnings**: 2 automated findings (`slop` category)
  - `apps/web/src/components/header.tsx:20`: `ai-color-palette` — `bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 shadow-indigo-500/20` (AI boilerplate gradient and colored glow)
  - `apps/web/src/components/header.tsx:25`: `gradient-text` — `bg-gradient-to-r from-foreground via-foreground/90 to-foreground/70 bg-clip-text` (Gradient mask degrades contrast and sharpness)
- **False Positives**: 0 (Both are true positives)

---

## Overall Impression
Kuizzer's underlying design token foundation (OKLCH color system, Outfit/DM Sans typography, frosted glass header) is solid, but the root layout shell is currently built like a rigid prototype rather than a production-grade creator studio. A forced `overflow-hidden` on `<body>` cripples responsiveness, critical error boundaries are missing, and the header ignores its own `aspectRatio` metadata.

---

## What's Working
1. **Modern OKLCH Design Token Architecture**: `packages/ui/src/styles/globals.css` implements modern CSS `@theme inline` variables with OKLCH color spaces, variable fonts (`DM Sans` and `Outfit`), and smooth radius tiers (`--radius: 0.875rem`).
2. **Backdrop Glassmorphism Shell**: Header uses `backdrop-blur-xl bg-background/80` with fine `border-border/40`, giving a clean frosted surface when content scrolls underneath.
3. **Root Toast Notification Setup**: Sonner's `Toaster richColors` is correctly integrated at the root level in `__root.tsx`.

---

## Priority Issues

### [P0] Hardcoded `overflow-hidden` at Root Breaks Non-Desktop & Scaled Viewports
- **Why it matters**: `__root.tsx` puts `overflow-hidden` directly on `<body>`, preventing page scroll across mobile screens, tablets, and laptops at 125%/150% DPI scaling. Controls below the fold become completely inaccessible.
- **Fix**: Remove `overflow-hidden` from `body` in `__root.tsx`; move viewport-locking classes strictly to the desktop studio layout container (`lg:overflow-hidden min-h-screen lg:h-screen`).
- **Suggested Command**: `$impeccable adapt`

### [P1] Missing Global Error Boundary & 404 Route in `__root.tsx`
- **Why it matters**: `createRootRouteWithContext` defines no `errorComponent` or `notFoundComponent`. Any rendering crash in Remotion canvas or API failure produces an unrecoverable blank screen.
- **Fix**: Implement an expressive, themed `RootErrorComponent` with "Reload Studio" and "Clear Draft" options, plus a dedicated `RootNotFoundComponent`.
- **Suggested Command**: `$impeccable harden`

### [P2] Disconnected Header State: Ignored Aspect Ratio, Missing Project Title & Save Status
- **Why it matters**: `HeaderProps` declares `aspectRatio?: "9:16" | "16:9"` and `routes/index.tsx` passes it, but `header.tsx` completely ignores the prop. Users have no top-level feedback on project title, save status, or active format (Shorts vs. Wide).
- **Fix**: Wire up the `aspectRatio` prop with an interactive format indicator badge, add an editable inline Project Title, and include a live status badge (`Saved` / `Rendering...`).
- **Suggested Command**: `$impeccable clarify` / `$impeccable polish`

### [P3] Inconsistent Gradient Palette & Missing Accessibility Tooltips
- **Why it matters**: A rainbow gradient logo (`from-indigo-600 via-purple-600 to-pink-500`), emerald export button, and blue icon button create color incoherence. Collapsed icon buttons on mobile lack `Tooltip` wrappers or `aria-label`.
- **Fix**: Replace ad-hoc gradients with cohesive primary tokens; wrap all icon-only mobile buttons in accessible tooltips and screen-reader labels.
- **Suggested Command**: `$impeccable colorize` / `$impeccable distill`

---

## Persona Red Flags

- **Alex (Power Creator / Bulk Producer)**: No keyboard shortcuts (`⌘S` save, `⌘E` export, `Space` preview). Alex is forced to manually click between 3 separate panes and header buttons. No batch queue status in header.
- **Jordan (First-Time Educator / Casual User)**: Landed on a dense 3-pane layout with zero onboarding, no "How it works" trigger, no sample template picker in the shell, and no explanation of what "Studio v1.0" expects first.
- **Sam (Accessibility & Keyboard-Only User)**: No "Skip to main content" link in `__root.tsx`. Unlabeled icon buttons on mobile (`hidden sm:inline` removes text with no `aria-label`). Forced dark mode with no contrast or light mode toggle.
- **Casey (Mobile / Tablet Creator)**: `overflow-hidden` on `body` completely locks Casey's screen; inputs below the fold cannot be scrolled into view.

---

## Minor Observations
- `<html className="dark">` is hardcoded with no theme provider or system dark/light synchronization.
- Page `<title>` in `__root.tsx` is static (`Kuizzer – AI Video Quiz Creator`) instead of dynamically reflecting the active quiz title.
- `apps/web/src/components/loader.tsx` is a bare spinning icon with no `role="status"` or descriptive loading message.

---

## Questions to Consider
1. *Why should Kuizzer feel like a generic SaaS form rather than an exhilarating live video production suite? Could the header host a live timecode scrubber, active soundtrack indicator, and instant 1-click viral preset switcher?*
2. *If a user accidentally closes their tab mid-quiz generation, why shouldn't the root shell offer instant session persistence via LocalStorage / IndexedDB with a "Restore previous quiz" prompt?*
3. *Why is the layout frame split between `__root.tsx` and `routes/index.tsx` instead of having a unified `StudioLayout` shell ready for multi-route expansion (e.g., `/library`, `/templates`, `/settings`)?*
