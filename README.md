<div align="center">

# Kuizzer

**AI-Powered Automated Video Quiz Generation Platform**  
*Create high-retention, multi-clue video quizzes for TikTok, YouTube Shorts, Instagram Reels, and YouTube in seconds.*

---

[![Kuizzer Studio Dashboard](assets/dashboard.png)](assets/dashboard.png)

*Kuizzer Studio Dashboard: 3-column workspace with AI Quiz Generator, real-time Remotion 60 FPS live preview canvas, and interactive storyboard round customizer.*

---

</div>

## 🌟 Highlights & Key Features

- 🧠 **AI-Powered Quiz Synthesis**: Generates structured, progressive multi-clue trivia using **Google Gemini 2.0 / 1.5 Flash** (Free Tier) with automatic **Groq (Llama-3.3-70B)** fallback.
- ⚡ **Zero-Latency In-Browser Live Preview**: Instant 60 FPS video playback powered by `@remotion/player`. Tweak clues, questions, images, or timers with zero render delay.
- 📐 **Dual Aspect Ratio Support**: One-click switching between **9:16 Vertical** (Shorts, TikTok, Reels) and **16:9 Landscape** (YouTube, TV, Presentations).
- 🎛️ **Collapsible Studio Workspace**: Fluid 3-column responsive layout with collapsible sidebars, sleek vertical edge rails, Theater / Focus mode, and dedicated keyboard shortcuts.
- 🎙️ **Zero-Cost Neural Voiceover**: Local synthesis via **Microsoft Edge-TTS** featuring natural voice options (US, UK, AU accents) and subtitle synchronization.
- 🖼️ **Smart Visual Asset Sourcing**: Automated high-resolution photo fetching from **Pexels**, **Unsplash**, and **Wikimedia Commons** with built-in fallback presets.
- 🎨 **4 Dynamic Visual Layouts**:
  - **Sequential 3-Clues**: Staggered 3-card progressive hint uncover.
  - **4-Pics 1-Word Grid**: 2x2 pop-in photo clue matrix.
  - **Zoom & Blur Reveal**: Progressive unblur and zoom-out image reveal.
  - **Trivia Show Card**: Featured visual with interactive multiple-choice stack cards.
- 🚀 **Programmatic Headless MP4 Export**: One-click 1080p Full HD video rendering via Remotion with live job progress tracking and a saved video library.

---

## 🏗️ Architecture & Monorepo Structure

Kuizzer is organized as a high-performance monorepo using **Nx** and **pnpm workspaces**:

```
kuizzer/
├── assets/                  # Documentation assets & screenshots
│   └── dashboard.png        # Studio interface preview
├── apps/
│   ├── web/                 # Frontend studio (React 19, TanStack Start/Router, Tailwind CSS v4, @remotion/player)
│   └── api/                 # Backend service (Python FastAPI, Gemini AI, Edge-TTS, Remotion rendering orchestrator)
├── packages/
│   ├── video-engine/        # Programmatic video composition engine (Remotion, React animations, sound layers)
│   ├── ui/                  # Shared design system (shadcn/ui & Base UI primitives, dark studio tokens)
│   ├── config/              # Shared ESLint, TypeScript, and Biome configurations
│   └── env/                 # Type-safe environment variable validation (Zod)
```

---

## ⌨️ Studio Keyboard Shortcuts

Kuizzer includes global keyboard shortcuts for maximum editing speed:

| Shortcut | Action | Description |
|---|---|---|
| <kbd>[</kbd> | **Toggle Left Sidebar** | Collapse / expand AI Quiz Generator panel |
| <kbd>]</kbd> | **Toggle Right Sidebar** | Collapse / expand Round Storyboard Customizer |
| <kbd>\</kbd> | **Focus / Theater Mode** | Collapse all sidebars for maximum video player view |
| <kbd>Space</kbd> | **Play / Pause** | Toggle video canvas playback |
| <kbd>⌘E</kbd> / <kbd>Ctrl+E</kbd> | **Export MP4** | Open the 1080p video render export modal |
| <kbd>⌘L</kbd> / <kbd>Ctrl+L</kbd> | **Video Library** | Open saved rendered videos library |
| <kbd>Esc</kbd> | **Close Modals** | Dismiss active export or library modals |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: `v20.0.0+`
- **pnpm**: `v9.0.0+` (or `v10.0.0+`)
- **Python**: `3.10+` with `pip`
- **FFmpeg**: Required for audio synthesis and video rendering

### 1. Clone & Install Dependencies

```bash
# Clone the repository
git clone https://github.com/your-username/kuizzer.git
cd kuizzer

# Install JavaScript dependencies
pnpm install

# Setup Python backend virtual environment
cd apps/api
python -m venv .venv
# On Windows:
.venv\Scripts\activate
# On macOS/Linux:
source .venv/bin/activate

# Install Python requirements
pip install -r requirements.txt
cd ../..
```

### 2. Configure Environment Variables

Copy the example environment configuration:

```bash
cp .env.example .env
```

Edit `.env` and fill in your API keys (Google Gemini API key is free at [Google AI Studio](https://aistudio.google.com/)):

```env
# 1. Google Gemini API (Recommended - Free Tier)
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-1.5-flash

# 2. Pexels API (Optional - Free Developer Key for extra photos)
PEXELS_API_KEY=your_pexels_api_key_here

# 3. Groq API (Optional fallback LLM)
GROQ_API_KEY=your_groq_api_key_here
```

> **Note:** Edge-TTS and Wikimedia Commons work 100% out of the box with zero API keys required!

### 3. Start Development Servers

Run both the Web Studio frontend and Python API backend concurrently:

```bash
pnpm run dev
```

- **Web Studio Frontend**: [http://localhost:3001](http://localhost:3001)
- **FastAPI Backend Docs**: [http://localhost:8000/docs](http://localhost:8000/docs)

---

## 📦 Available Scripts

| Script | Description |
|---|---|
| `pnpm run dev` | Start both Web Studio (`:3001`) and Python API (`:8000`) concurrently |
| `pnpm run dev:web` | Start only the React / TanStack web frontend |
| `pnpm run dev:api` | Start only the Python FastAPI backend server |
| `pnpm run build` | Build all workspace packages and apps via Nx |
| `pnpm run check-types` | Run TypeScript type checks across all workspaces |
| `pnpm --filter web test` | Run Vitest unit tests for the Web Studio app |
| `pnpm run check` | Run Biome and Ultracite lint/style checks |
| `pnpm run fix` | Automatically format and fix code styling issues |

---

## 🐳 Docker Deployment

You can deploy the entire stack using Docker Compose:

```bash
# Build Docker images
pnpm run docker:build

# Start stack in background
pnpm run docker:up

# View real-time logs
pnpm run docker:logs

# Stop containers
pnpm run docker:down
```

---

## 📄 License & Attributions

This project is licensed under the **GNU Affero General Public License v3.0 or later** ([AGPL-3.0-or-later](LICENSE)).

### Attribution Requirements
Kuizzer is free software: you can redistribute it and/or modify it under the terms of the AGPLv3. Under this license:
- **Preserve Copyright & Notices**: All copyright notices, author attribution (`puruhitaaa <hughdev101@gmail.com>`), and license text must remain intact.
- **Network Source Disclosure (Section 13)**: If you modify and run Kuizzer over a computer network (e.g. as a web service or SaaS), you must provide users an opportunity to receive the complete corresponding source code of your modified version under the AGPLv3.
- **Share Alike / Copyleft**: Any derivative work or modifications must also be released under the AGPLv3 license.

See the full [LICENSE](LICENSE) file for complete terms and legal details.

Copyright © 2026 puruhitaaa <hughdev101@gmail.com>

