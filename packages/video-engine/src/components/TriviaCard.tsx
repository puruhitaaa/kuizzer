import React from "react"
import { Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion"
import { VIDEO_THEME, type ClueItemProps } from "../types"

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
        gap: isVertical ? 24 : 32,
        width: "100%",
        maxWidth: isVertical ? 920 : 1400,
        padding: "8px 0",
        zIndex: 20,
        boxSizing: "border-box",
      }}
    >
      {/* Visual Media Card */}
      {mainClue && (
        <div
          style={{
            position: "relative",
            width: isVertical ? "100%" : "48%",
            height: isVertical ? 380 : 420,
            borderRadius: 28,
            overflow: "hidden",
            border: `3px solid ${VIDEO_THEME.colors.borderHighlight}`,
            boxShadow: "0 18px 40px rgba(0, 0, 0, 0.6)",
            flexShrink: 0,
            background: VIDEO_THEME.colors.bgDark,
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
          gap: 16,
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
                gap: 20,
                padding: isVertical ? "18px 22px" : "16px 20px",
                background: "rgba(15, 23, 42, 0.88)",
                backdropFilter: "blur(16px)",
                border: `2px solid ${VIDEO_THEME.colors.borderSubtle}`,
                borderRadius: 22,
                boxShadow: "0 12px 28px rgba(0, 0, 0, 0.4)",
              }}
            >
              <div
                style={{
                  width: isVertical ? 46 : 38,
                  height: isVertical ? 46 : 38,
                  borderRadius: "50%",
                  background: VIDEO_THEME.colors.primaryGradient,
                  color: "#ffffff",
                  fontWeight: 900,
                  fontSize: isVertical ? 22 : 18,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  boxShadow: "0 4px 14px rgba(99, 102, 241, 0.5)",
                  border: "2px solid rgba(255,255,255,0.4)",
                }}
              >
                {letters[idx] || `${idx + 1}`}
              </div>
              <span
                style={{
                  color: VIDEO_THEME.colors.textPrimary,
                  fontSize: isVertical ? 30 : 20,
                  fontWeight: 800,
                  lineHeight: 1.25,
                  textShadow: "0 2px 8px rgba(0,0,0,0.7)",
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

