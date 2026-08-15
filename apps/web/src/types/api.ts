import type { VideoProps } from "@kuizzer/video-engine/types"

export interface QuizGeneratePayload {
  category: string
  topic?: string
  roundCount: number
  aspectRatio: "9:16" | "16:9"
  voiceId: string
  countdownSeconds: number
  layoutType: "sequential-clues" | "four-pics-grid" | "zoom-blur" | "trivia-card"
}

export interface RenderStartPayload {
  quizId: string
  videoProps: VideoProps
  resolution: "1080p" | "720p"
}

export interface RenderJobResponse {
  jobId: string
  quizId: string
  status: "queued" | "rendering" | "completed" | "failed"
  progress: number
  currentFrame?: number
  totalFrames?: number
  outputUrl?: string
  error?: string
}

export interface SavedVideoItem {
  id: string
  title: string
  category: string
  aspectRatio: "9:16" | "16:9"
  createdAt: string
  videoUrl: string
  thumbnailUrl?: string
  durationSeconds: number
}
