import { describe, it, expect, vi, beforeEach } from "vitest"
import {
  generateQuizAPI,
  startRenderAPI,
  getSavedVideosAPI,
} from "../lib/api"
import { DEFAULT_QUIZ_PROPS } from "@kuizzer/video-engine/types"

describe("Frontend API Client", () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  it("handles generateQuizAPI successful response", async () => {
    const mockResponse = { ...DEFAULT_QUIZ_PROPS, title: "Mock Quiz" }
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockResponse,
    } as Response)

    const result = await generateQuizAPI({
      category: "Animals & Nature",
      roundCount: 1,
      aspectRatio: "9:16",
      voiceId: "en-US-ChristopherNeural",
      countdownSeconds: 5,
      layoutType: "sequential-clues",
    })

    expect(result.title).toBe("Mock Quiz")
    expect(globalThis.fetch).toHaveBeenCalled()
  })

  it("throws error with server detail when API fails", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: false,
      statusText: "Internal Server Error",
      json: async () => ({ detail: "Rate limit exceeded" }),
    } as Response)

    await expect(
      generateQuizAPI({
        category: "Animals & Nature",
        roundCount: 1,
        aspectRatio: "9:16",
        voiceId: "en-US-ChristopherNeural",
        countdownSeconds: 5,
        layoutType: "sequential-clues",
      })
    ).rejects.toThrow("Rate limit exceeded")
  })

  it("handles startRenderAPI and returns job payload", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        jobId: "job-123",
        quizId: "quiz-1",
        status: "rendering",
        progress: 0.1,
      }),
    } as Response)

    const result = await startRenderAPI(DEFAULT_QUIZ_PROPS, "1080p")
    expect(result.jobId).toBe("job-123")
    expect(result.status).toBe("rendering")
  })

  it("handles getSavedVideosAPI fallback to empty array on error", async () => {
    globalThis.fetch = vi.fn().mockRejectedValue(new Error("Network Error"))

    const result = await getSavedVideosAPI()
    expect(result).toEqual([])
  })
})
