import React from "react"
import { Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion"
import type { ClueItemProps } from "../types"

interface SequentialCluesProps {
  clues: ClueItemProps[]
  aspectRatio: "9:16" | "16:9"
}

export const SequentialClues: React.FC<SequentialCluesProps> = ({
  clues,
  aspectRatio,
}) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const isVertical = aspectRatio === "9:16"

  return (
    <div
      style={{
        display: "flex",
        flexDirection: isVertical ? "column" : "row",
        justifyContent: "center",
        alignItems: "center",
        gap: isVertical ? 24 : 32,
        width: "100%",
        maxWidth: isVertical ? 960 : 1600,
        padding: isVertical ? "16px 32px" : "16px 48px",
        flex: 1,
      }}
    >
      {clues.map((clue, index) => {
        const clueFrame = Math.max(0, frame - clue.appearFrameOffset)
        const isVisible = frame >= clue.appearFrameOffset

        if (!isVisible) {
          return null
        }

        const scale = spring({
          frame: clueFrame,
          fps,
          config: { damping: 12, mass: 0.5, stiffness: 140 },
        })

        const opacity = interpolate(clueFrame, [0, 10], [0, 1], {
          extrapolateRight: "clamp",
        })

        return (
          <div
            key={clue.id || index}
            style={{
              opacity,
              transform: `scale(${scale})`,
              display: "flex",
              flexDirection: isVertical ? "row" : "column",
              alignItems: "center",
              gap: isVertical ? 20 : 16,
              background: "rgba(15, 23, 42, 0.75)",
              backdropFilter: "blur(16px)",
              border: "2px solid rgba(255, 255, 255, 0.15)",
              borderRadius: 24,
              padding: isVertical ? "16px 20px" : "20px",
              width: isVertical ? "100%" : `${Math.floor(100 / clues.length) - 4}%`,
              boxShadow: "0 16px 32px rgba(0, 0, 0, 0.4)",
              transition: "all 0.3s ease",
            }}
          >
            {/* Clue Image Container */}
            <div
              style={{
                position: "relative",
                width: isVertical ? 150 : "100%",
                height: isVertical ? 150 : 260,
                borderRadius: 16,
                overflow: "hidden",
                flexShrink: 0,
                boxShadow: "0 8px 20px rgba(0, 0, 0, 0.5)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
              }}
            >
              <Img
                src={clue.imageUrl}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  top: 8,
                  left: 8,
                  background: "linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)",
                  color: "#ffffff",
                  fontSize: 14,
                  fontWeight: 900,
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.5)",
                }}
              >
                #{clue.clueNumber}
              </div>
            </div>

            {/* Clue Text */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                flex: 1,
                textAlign: isVertical ? "left" : "center",
              }}
            >
              <span
                style={{
                  color: "#94a3b8",
                  fontSize: 14,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  marginBottom: 4,
                }}
              >
                Clue {clue.clueNumber}
              </span>
              <p
                style={{
                  color: "#ffffff",
                  fontSize: isVertical ? 24 : 20,
                  fontWeight: 700,
                  lineHeight: 1.3,
                  margin: 0,
                }}
              >
                {clue.text}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
