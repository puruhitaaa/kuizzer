import React from "react"
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion"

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

  const enterOpacity = interpolate(frame, [0, 15], [0, 1], {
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
        padding: isVertical ? "40px 32px 16px" : "32px 64px 16px",
        zIndex: 20,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 12,
          marginBottom: 14,
        }}
      >
        <span
          style={{
            background: "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)",
            color: "#ffffff",
            fontWeight: 800,
            fontSize: isVertical ? 22 : 18,
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            padding: isVertical ? "8px 20px" : "6px 16px",
            borderRadius: 9999,
            boxShadow: "0 8px 24px rgba(99, 102, 241, 0.4)",
          }}
        >
          {categoryBadge}
        </span>
        <span
          style={{
            background: "rgba(255, 255, 255, 0.15)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            color: "#ffffff",
            fontWeight: 700,
            fontSize: isVertical ? 20 : 16,
            padding: isVertical ? "8px 18px" : "6px 14px",
            borderRadius: 9999,
          }}
        >
          Round {roundNumber}/{totalRounds}
        </span>
      </div>

      <h1
        style={{
          color: "#ffffff",
          fontSize: isVertical ? 38 : 34,
          fontWeight: 900,
          lineHeight: 1.25,
          textShadow: "0 4px 20px rgba(0,0,0,0.6)",
          margin: 0,
          maxWidth: isVertical ? "90%" : "80%",
        }}
      >
        {questionText}
      </h1>
    </div>
  )
}
