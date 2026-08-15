# Product Requirements Document (PRD) & Technical Specification

**Project**: Kuizzer – AI-Powered Automated Video Quiz Generation Platform  
**Version**: 1.0.0  
**Target Environment**: Local / Self-Hosted Monorepo (Web + Python Backend + Remotion Engine)  
**Status**: Ready for Implementation

---

## 1. Problem Statement

Creating engaging, visually rich, and properly synchronized audio-visual quiz videos (e.g., for YouTube Shorts, TikTok, Instagram Reels, or long-form YouTube trivia channels) is currently a manual, tedious, and time-intensive process. Creators must:
1. Research and write multi-stage trivia questions and sequential clues.
2. Source or generate high-quality images that match the clues accurately without copyright infringements.
3. Record or synthesize natural-sounding voiceovers and align audio timing to video frames.
4. Manually edit video keyframes in video editing software (e.g., Premiere, CapCut) for countdown timers, image reveals, audio ducking, and answer cards.
5. Repeat this multi-step pipeline for every single video, severely constraining output volume and creative experimentation across diverse categories.

Existing automated video generation tools are often rigid (stuck in a single trivia layout), expensive due to proprietary cloud rendering credits, and lack fine-grained previewing/editing before final MP4 rendering. The user requires a private-use, self-hosted platform capable of orchestrating free-to-low-cost AI APIs, local neural text-to-speech, automated real-image sourcing, and programmatic Remotion video rendering with instant browser-based live preview across multiple categories and aspect ratios (9:16 vertical and 16:9 landscape).

---

## 2. Solution

**Kuizzer** is a private, web-based platform with a modern studio interface, an asynchronous Python backend, and a parameterized Remotion video rendering engine. 

### High-Level Architecture
- **Web Frontend (`apps/web`)**: React 19 / TanStack Start interface featuring category presets, prompt customization, round editing, real-time in-browser playback via `@remotion/player` (zero render latency during drafting), and a render export dashboard.
- **Python Backend (`apps/api`)**: Asynchronous FastAPI service orchestrating:
  - Structured LLM quiz generation via **Google Gemini 2.0 Flash / 1.5 Flash** (Free tier via Google AI Studio) with **Groq** fallback.
  - Zero-cost, high-fidelity neural voiceover synthesis via **Edge-TTS** with subtitle/timestamp alignment.
  - High-resolution real-world image sourcing from **Pexels**, **Unsplash**, and **Wikimedia Commons** (with Pollinations/Flux AI image generation fallback for abstract trivia).
  - Media asset caching and local SQLite metadata persistence.
  - Remotion video rendering job orchestration.
- **Video Engine (`packages/video-engine` / Remotion)**: Declarative, componentized React video compositions supporting 9:16 (Vertical Shorts/Reels) and 16:9 (Horizontal) aspect ratios, dynamic frame budgeting per round based on voiceover duration, animated clue grids, countdown suspense bars/ticks, and celebratory answer reveal sequences.

---

## 3. End-to-End User Flows

### 3.1 Primary Happy Path: AI Quiz Generation & Export
```mermaid
sequenceDiagram
    autonumber
    actor User
    participant Frontend as Web Studio (apps/web)
    participant API as Python API (apps/api)
    participant LLM as Google Gemini (Free Tier)
    participant ImageAPI as Pexels / Wikimedia
    participant TTS as Edge-TTS (Local)
    participant Remotion as Remotion Engine

    User->>Frontend: Select Category ("Geography / Landmarks"), 3 Rounds, 9:16 Aspect Ratio
    User->>Frontend: Click "Generate Quiz with AI"
    Frontend->>API: POST /api/quizzes/generate {category, round_count, aspect_ratio, voice}
    API->>LLM: Prompt structured JSON schema (clues, voiceover script, answer, image queries)
    LLM-->>API: Return validated JSON quiz structure
    par Image Sourcing & Voiceover Generation
        API->>ImageAPI: Fetch high-res clue images for each round
        ImageAPI-->>API: Return verified image URLs / local cached paths
        API->>TTS: Synthesize voiceover audio for Intro, Clues, and Answer Reveal
        TTS-->>API: Return MP3 files & exact audio durations
    end
    API->>API: Calculate Remotion frame timings & build VideoProps payload
    API-->>Frontend: Return Complete Quiz Session JSON
    Frontend->>Frontend: Mount @remotion/player and autoplay live preview
    User->>Frontend: Preview video, tweak question text, or re-roll an image
    User->>Frontend: Click "Render Video (.MP4)"
    Frontend->>API: POST /api/renders/start {quiz_id, resolution: 1080p}
    API->>Remotion: Spawn @remotion/renderer (Headless Chrome / CLI)
    Remotion-->>API: Emit frame render progress (0% -> 100%)
    API-->>Frontend: Stream progress via Server-Sent Events (SSE) / Polling
    Remotion->>API: Final MP4 file generated in output directory
    Frontend->>User: Display Download Button & Video Library Card
```

### 3.2 Manual Editing & Live Preview Loop
1. User loads an existing or newly generated quiz in the Studio.
2. In the sidebar editor, the user modifies the timer duration from 5s to 3s, edits the clue text, or clicks "Replace Image" to supply a custom URL or search term.
3. The `@remotion/player` updates instantaneously via reactive React state without requiring backend re-rendering.
4. User plays the video at 1x or 2x speed directly in the browser canvas.

### 3.3 Edge Cases & Error Handling
- **LLM Rate Limit / Timeout**: Automatic retry with exponential backoff; if Gemini fails, automatically fall back to Groq Llama-3.3-70B.
- **Missing / Broken Image URL**: Asset service validates image headers before finalizing quiz payload; if an image fails to load, fallback to Wikimedia Commons or a category placeholder graphic.
- **Audio Overrun**: If synthesized TTS audio is longer than expected, the Remotion frame calculator dynamically stretches the round's duration so voiceover is never cut off.
- **Render Process Crash / Out of Memory**: Backend catches Remotion CLI exit codes, cleans up temporary chunks, logs actionable diagnostic messages, and marks the render job as `FAILED` with retry capability.

---

## 4. User Stories

### Category & Configuration
1. **US-01**: As a user, I want to choose from predefined categories (Geography, Logos, Animals, Movies, 4-Pics-1-Word, Pop Culture, General Trivia) or enter a custom prompt so that I can generate videos across diverse topics.
2. **US-02**: As a user, I want to select the video aspect ratio (9:16 Vertical for Shorts/Reels/TikTok or 16:9 Landscape for YouTube) so that my video is formatted correctly for my target platform.
3. **US-03**: As a user, I want to configure the number of quiz rounds (1 to 10 questions per video) and countdown pause duration (3s, 5s, or custom seconds) so that I can control video length and pacing.
4. **US-04**: As a user, I want to choose from a list of natural neural voice options (male, female, various accents) so that the narration matches the tone of my video.

### Generation & Media Pipeline
5. **US-05**: As a user, I want the system to generate structured multi-stage clues (e.g., Clue 1, Clue 2, Clue 3) that progressively lead to an answer so that the quiz is fun and challenging.
6. **US-06**: As a user, I want the system to fetch authentic, high-resolution photos using free stock APIs (Pexels, Unsplash) and Wikimedia Commons so that visual clues look professional.
7. **US-07**: As a user, I want the system to generate natural voiceovers with zero API costs using Edge-TTS so that video production has no recurring voice synthesis bills.
8. **US-08**: As a user, I want background music and sound effects (countdown ticking, whoosh, correct chime, answer fanfare) automatically mixed and ducked behind narration so that the audio sounds professionally produced.

### Live Studio & Customization
9. **US-09**: As a user, I want to preview the entire generated video in my browser using `@remotion/player` with full playback controls (play, pause, scrub, volume) without waiting for MP4 rendering.
10. **US-10**: As a user, I want to manually edit question titles, clue descriptions, correct answers, and trivia explanations directly in the studio UI so that I can polish AI outputs.
11. **US-11**: As a user, I want to replace or regenerate individual clue images if an image is inaccurate or suboptimal so that the quiz visuals remain accurate.
12. **US-12**: As a user, I want to preview captions/subtitles synchronized with the voiceover so that viewers can watch without sound on mobile feeds.

### Rendering & Export
13. **US-13**: As a user, I want to trigger high-quality server-side 1080p MP4 rendering with a single click so that I get a standalone video file ready for upload.
14. **US-14**: As a user, I want to see real-time render progress (percentage, current frame, estimated time remaining) so that I know the status of my export.
15. **US-15**: As a user, I want to view a library of previously generated quizzes and rendered videos with one-click download and delete options so that I can manage my content archive.

---

## 5. Implementation Decisions

### 5.1 Monorepo Structure & Module Boundaries
```
kuizzer/
├── apps/
│   ├── web/                    # TanStack Start + React 19 Frontend (Studio UI, Remotion Player)
│   └── api/                    # Python 3.11+ FastAPI Backend (AI, TTS, Assets, Rendering)
├── packages/
│   ├── video-engine/           # Remotion React Compositions, Themes, and Components
│   ├── ui/                     # Shared shadcn/ui components & Tailwind styling
│   ├── config/                 # Shared TypeScript & Biome configurations
│   └── env/                    # Environment variable schemas & validation
├── docker-compose.yml          # Containerized local execution setup
└── storage/                    # Local storage for generated media, audio, and MP4 exports
```

### 5.2 Data Contracts & Domain Models

#### Quiz Composition Data Schema (`VideoProps`)
```typescript
export interface VideoProps {
  id: string;
  title: string;
  category: string;
  aspectRatio: "9:16" | "16:9";
  fps: number;
  width: number;
  height: number;
  totalDurationInFrames: number;
  audioTrack: {
    bgmUrl: string;
    bgmVolume: number; // e.g., 0.15
  };
  rounds: QuizRoundProps[];
}

export interface QuizRoundProps {
  roundNumber: number;
  questionText: string;
  categoryBadge: string;
  layoutType: "sequential-clues" | "four-pics-grid" | "zoom-blur" | "trivia-card";
  durationInFrames: number;
  clues: ClueItemProps[];
  countdown: {
    durationInSeconds: number;
    startFrame: number;
    tickSfxUrl: string;
  };
  answer: {
    title: string;
    explanation: string;
    imageUrl: string;
    revealFrame: number;
    revealSfxUrl: string;
    voiceoverUrl: string;
    voiceoverDurationFrames: number;
  };
  introVoiceoverUrl?: string;
}

export interface ClueItemProps {
  id: string;
  text: string;
  imageUrl: string;
  appearFrame: number;
  soundEffectUrl?: string;
}
```

#### Backend Python Schemas (`Pydantic v2`)
```python
from pydantic import BaseModel, Field
from typing import List, Optional, Literal

class ClueSchema(BaseModel):
    clue_number: int
    hint_text: str
    search_query: str
    image_url: Optional[str] = None

class QuizRoundSchema(BaseModel):
    round_number: int
    question_text: str
    clues: List[ClueSchema] = Field(min_length=1, max_length=4)
    countdown_seconds: int = 5
    answer_text: str
    answer_explanation: str
    answer_search_query: str
    answer_image_url: Optional[str] = None
    voiceover_script_intro: str
    voiceover_script_reveal: str

class QuizGenerationRequest(BaseModel):
    category: str
    topic: Optional[str] = None
    round_count: int = Field(default=3, ge=1, le=10)
    aspect_ratio: Literal["9:16", "16:9"] = "9:16"
    voice_id: str = "en-US-ChristopherNeural"
    countdown_seconds: int = 5
    layout_type: Literal["sequential-clues", "four-pics-grid", "zoom-blur", "trivia-card"] = "sequential-clues"

class RenderJobStatus(BaseModel):
    job_id: str
    quiz_id: str
    status: Literal["queued", "rendering", "completed", "failed"]
    progress_percentage: float = 0.0
    output_video_path: Optional[str] = None
    error_message: Optional[str] = None
```

### 5.3 Video Composition & Motion Design
- **FPS**: 30 FPS standard for smooth playback and fast rendering.
- **Dimensions**:
  - `9:16`: 1080 x 1920 px (Shorts/Reels/TikTok).
  - `16:9`: 1920 x 1080 px (YouTube Landscape).
- **Transitions**: Spring physics (`spring({ fps, frame, config: { damping: 12, mass: 0.5 } })`) for pop-in cards, smooth progress ring animations, and celebratory zoom effects during answer reveals.
- **Audio Ducking**: Remotion `<Audio>` component modulates BGM volume down from `0.2` to `0.05` whenever voiceover `<Audio>` elements are actively speaking.

### 5.4 Backend Service Architecture
1. `QuizService`: Formats prompt with strict Gemini JSON Schema response mode, validates Pydantic model, caches result.
2. `AssetService`:
   - `fetch_photos(query, orientation)`: Calls Pexels / Wikimedia Commons API with fallback caching.
   - `generate_tts(text, voice_id, output_path)`: Calls `edge_tts.Communicate`, extracts exact duration using `mutagen`.
3. `RenderService`:
   - Prepares static bundle props in a JSON file.
   - Executes Remotion render via Node subprocess: `npx remotion render packages/video-engine/src/index.ts QuizVideo <output_path> --props=<props_path>`.
   - Parses stdout progress tokens to update job status in real time.

---

## 6. Testing Decisions

### 6.1 Testing Seams & Boundaries
- **Backend Unit & Integration Tests (`pytest`)**:
  - `test_llm_parser`: Verifies LLM output adheres to Pydantic schemas across all categories.
  - `test_edge_tts_synthesizer`: Verifies generation of valid, playable MP3 files and accurate duration calculation.
  - `test_asset_fetcher`: Verifies search fallback behavior (Pexels -> Wikimedia -> placeholder) on simulated network faults.
  - `test_frame_calculator`: Verifies mathematical synchronization between audio lengths and Remotion frame durations.
- **Frontend & Remotion Component Tests (`vitest` / `@testing-library/react`)**:
  - Verifies Remotion `<QuizComposition>` renders correctly given a mock `VideoProps` payload.
  - Verifies reactive state updates in the Studio editor propagate instantly to `@remotion/player`.
- **End-to-End Render Test**:
  - Generates a sample 1-round video in headless mode and verifies that an `.mp4` file is produced with non-zero size, valid H.264 video streams, and AAC audio streams.

---

## 7. Out of Scope

- Cloud SaaS multi-tenant billing / Stripe subscription management (platform is scoped for private self-hosted use).
- Automatic direct-to-social-media publishing/uploading (YouTube/TikTok API OAuth workflows).
- Real-time multiplayer interactive trivia web sessions (scope is focused on video generation).
- Custom video font uploaders (system uses a clean, curated set of modern Google Fonts like Inter / Montserrat / Poppins).

---

## 8. Further Notes

### Security & Local Privacy
- All generated audio, images, and video assets are stored locally in the `storage/` directory without sending private assets to third-party CDNs.
- API keys (Google Gemini, Pexels) are stored in `.env` files and never exposed to client-side bundles.

### Performance & Scaling
- In-browser `@remotion/player` uses standard WebGL canvas rendering for 60fps interactive editing with zero server GPU utilization.
- Server-side rendering uses Remotion's multithreaded Chromium renderer leveraging all available CPU cores.

---
*End of PRD.*
