import React from "react"
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion"
import { VIDEO_THEME } from "../types"

interface QuizHeaderProps {
  roundNumber: number
  totalRounds: number
  categoryBadge: string
  questionText: string
  aspectRatio: "9:16" | "16:9"
}

export const QuizHeader: React.FC<QuizHeaderProps> = ({
  roundNumber,
  totalRounds,
  categoryBadge,
  questionText,
  aspectRatio,
}) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()

  const enterScale = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.6, stiffness: 120 },
  })

  const enterOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateRight: "clamp",
  })

  const isVertical = aspectRatio === "9:16"

  return (
    <div
      style={{
        opacity: enterOpacity,
        transform: `scale(${enterScale})`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        width: "100%",
        padding: isVertical ? "0 16px 24px" : "0 32px 16px",
        zIndex: 20,
      }}
    >
      {/* Category and Round Badges */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 16,
          marginBottom: isVertical ? 20 : 14,
        }}
      >
        <span
          style={{
            background: VIDEO_THEME.colors.primaryGradient,
            color: "#ffffff",
            fontWeight: 900,
            fontSize: isVertical ? 24 : 18,
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            padding: isVertical ? "10px 24px" : "6px 18px",
            borderRadius: 9999,
            boxShadow: "0 8px 24px rgba(99, 102, 241, 0.45)",
            border: `1px solid ${VIDEO_THEME.colors.borderHighlight}`,
          }}
        >
          {categoryBadge}
        </span>
        <span
          style={{
            background: "rgba(255, 255, 255, 0.12)",
            backdropFilter: "blur(16px)",
            border: `1px solid ${VIDEO_THEME.colors.borderSubtle}`,
            color: "#ffffff",
            fontWeight: 800,
            fontSize: isVertical ? 22 : 16,
            padding: isVertical ? "10px 20px" : "6px 16px",
            borderRadius: 9999,
          }}
        >
          Round {roundNumber}/{totalRounds}
        </span>
      </div>

      {/* Main Question / Hook Headline */}
      <h1
        style={{
          color: VIDEO_THEME.colors.textPrimary,
          fontSize: isVertical ? 58 : 42,
          fontWeight: 900,
          lineHeight: 1.18,
          letterSpacing: "-0.02em",
          textShadow: "0 6px 28px rgba(0,0,0,0.85), 0 2px 8px rgba(0,0,0,0.9)",
          margin: 0,
          maxWidth: isVertical ? "96%" : "84%",
        }}
      >
        {questionText}
      </h1>
    </div>
  )
}

