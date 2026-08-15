import { describe, it, expect } from "vitest"
import { DEFAULT_QUIZ_PROPS } from "@kuizzer/video-engine/types"

describe("Quiz Engine Data Contracts & Frame Timings", () => {
  it("has valid default quiz props", () => {
    expect(DEFAULT_QUIZ_PROPS.id).toBeDefined()
    expect(DEFAULT_QUIZ_PROPS.aspectRatio).toBe("9:16")
    expect(DEFAULT_QUIZ_PROPS.fps).toBe(30)
    expect(DEFAULT_QUIZ_PROPS.rounds.length).toBeGreaterThan(0)
  })

  it("calculates sequential clue frame offsets in correct chronological order", () => {
    const round = DEFAULT_QUIZ_PROPS.rounds[0]
    expect(round.clues.length).toBe(3)

    const offsets = round.clues.map((c) => c.appearFrameOffset)
    expect(offsets[0]).toBeLessThan(offsets[1])
    expect(offsets[1]).toBeLessThan(offsets[2])
    expect(offsets[2]).toBeLessThan(round.countdown.startFrameOffset)
  })

  it("reveals answer strictly after countdown finishes", () => {
    const round = DEFAULT_QUIZ_PROPS.rounds[0]
    const countdownEnd =
      round.countdown.startFrameOffset +
      round.countdown.durationInSeconds * DEFAULT_QUIZ_PROPS.fps
    expect(round.answer.revealFrameOffset).toBeGreaterThanOrEqual(countdownEnd)
  })
})
