import type { VideoProps } from "@kuizzer/video-engine/types"
import type {
  QuizGeneratePayload,
  RenderJobResponse,
  SavedVideoItem,
} from "../types/api"

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000"

export async function generateQuizAPI(
  payload: QuizGeneratePayload
): Promise<VideoProps> {
  const res = await fetch(`${API_BASE}/api/quizzes/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}))
    throw new Error(errorData.detail || `Server error: ${res.statusText}`)
  }

  return res.json()
}

export async function startRenderAPI(
  videoProps: VideoProps,
  resolution: "1080p" | "720p"
): Promise<RenderJobResponse> {
  const res = await fetch(`${API_BASE}/api/renders/start`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      quizId: videoProps.id,
      videoProps,
      resolution,
    }),
  })

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}))
    throw new Error(errorData.detail || `Render failed: ${res.statusText}`)
  }

  return res.json()
}

export async function getRenderStatusAPI(
  jobId: string
): Promise<RenderJobResponse> {
  const res = await fetch(`${API_BASE}/api/renders/${jobId}/status`)
  if (!res.ok) {
    throw new Error(`Failed to get status for job ${jobId}`)
  }
  return res.json()
}

export async function getSavedVideosAPI(): Promise<SavedVideoItem[]> {
  const res = await fetch(`${API_BASE}/api/videos`).catch(() => null)
  if (!res || !res.ok) return []
  return res.json()
}

export async function deleteVideoAPI(videoId: string): Promise<boolean> {
  const res = await fetch(`${API_BASE}/api/videos/${videoId}`, {
    method: "DELETE",
  }).catch(() => null)
  return !!res && res.ok
}
