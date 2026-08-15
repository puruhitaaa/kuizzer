import React from "react"
import { Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion"
import type { ClueItemProps } from "../types"

interface TriviaCardProps {
  clues: ClueItemProps[]
  aspectRatio: "9:16" | "16:9"
}

export const TriviaCard: React.FC<TriviaCardProps> = ({
  clues,
  aspectRatio,
}) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const isVertical = aspectRatio === "9:16"

  const mainClue = clues[0]
  const otherClues = clues.slice(1)

  return (
    <div
      style={{
        display: "flex",
        flexDirection: isVertical ? "column" : "row",
        alignItems: "center",
        justifyContent: "center",
        gap: isVertical ? 20 : 32,
        width: "100%",
        maxWidth: isVertical ? 860 : 1300,
        padding: isVertical ? "16px 32px" : "16px 48px",
        flex: 1,
        zIndex: 20,
      }}
    >
      {/* Visual Media Card */}
      {mainClue && (
        <div
          style={{
            position: "relative",
            width: isVertical ? "100%" : "48%",
            height: isVertical ? 340 : 400,
            borderRadius: 24,
            overflow: "hidden",
            border: "3px solid rgba(255, 255, 255, 0.2)",
            boxShadow: "0 16px 36px rgba(0, 0, 0, 0.5)",
            flexShrink: 0,
          }}
        >
          <Img
            src={mainClue.imageUrl}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </div>
      )}

      {/* Clues Stack Cards */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 14,
          flex: 1,
          width: "100%",
        }}
      >
        {otherClues.map((clue, idx) => {
          const clueFrame = Math.max(0, frame - clue.appearFrameOffset)
          const isVisible = frame >= clue.appearFrameOffset

          if (!isVisible) return null

          const scale = spring({
            frame: clueFrame,
            fps,
            config: { damping: 12, mass: 0.5 },
          })
          const opacity = interpolate(clueFrame, [0, 8], [0, 1], {
            extrapolateRight: "clamp",
          })

          const letters = ["A", "B", "C", "D"]

          return (
            <div
              key={clue.id || idx}
              style={{
                opacity,
                transform: `scale(${scale})`,
                display: "flex",
                alignItems: "center",
                gap: 16,
                padding: isVertical ? "14px 18px" : "16px 20px",
                background: "rgba(30, 41, 59, 0.8)",
                backdropFilter: "blur(12px)",
                border: "2px solid rgba(255, 255, 255, 0.15)",
                borderRadius: 18,
                boxShadow: "0 8px 20px rgba(0, 0, 0, 0.3)",
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                  color: "#ffffff",
                  fontWeight: 900,
                  fontSize: 16,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {letters[idx] || `${idx + 1}`}
              </div>
              <span
                style={{
                  color: "#f8fafc",
                  fontSize: isVertical ? 20 : 18,
                  fontWeight: 700,
                  lineHeight: 1.3,
                }}
              >
                {clue.text}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
