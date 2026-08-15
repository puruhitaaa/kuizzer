import React from "react"
import { Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion"
import type { ClueItemProps } from "../types"

interface FourPicsGridProps {
  clues: ClueItemProps[]
  aspectRatio: "9:16" | "16:9"
}

export const FourPicsGrid: React.FC<FourPicsGridProps> = ({
  clues,
  aspectRatio,
}) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const isVertical = aspectRatio === "9:16"

  // Ensure up to 4 clues are shown in a 2x2 grid
  const displayClues = clues.slice(0, 4)

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gridTemplateRows: "repeat(2, 1fr)",
        gap: isVertical ? 20 : 24,
        width: "100%",
        maxWidth: isVertical ? 800 : 900,
        height: isVertical ? 750 : 540,
        padding: isVertical ? "16px 32px" : "16px 48px",
        margin: "auto",
        zIndex: 20,
      }}
    >
      {displayClues.map((clue, index) => {
        const clueFrame = Math.max(0, frame - clue.appearFrameOffset)
        const isVisible = frame >= clue.appearFrameOffset

        if (!isVisible) {
          return (
            <div
              key={clue.id || index}
              style={{
                borderRadius: 20,
                background: "rgba(255, 255, 255, 0.05)",
                border: "2px dashed rgba(255, 255, 255, 0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span style={{ color: "rgba(255, 255, 255, 0.3)", fontSize: 24, fontWeight: 800 }}>
                ?
              </span>
            </div>
          )
        }

        const scale = spring({
          frame: clueFrame,
          fps,
          config: { damping: 12, mass: 0.5, stiffness: 140 },
        })

        const opacity = interpolate(clueFrame, [0, 8], [0, 1], {
          extrapolateRight: "clamp",
        })

        return (
          <div
            key={clue.id || index}
            style={{
              opacity,
              transform: `scale(${scale})`,
              position: "relative",
              borderRadius: 20,
              overflow: "hidden",
              border: "3px solid rgba(255, 255, 255, 0.25)",
              boxShadow: "0 16px 32px rgba(0, 0, 0, 0.5)",
              background: "#0f172a",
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
            {/* Clue Index Badge */}
            <div
              style={{
                position: "absolute",
                top: 10,
                left: 10,
                background: "linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)",
                color: "#ffffff",
                fontSize: 16,
                fontWeight: 900,
                width: 34,
                height: 34,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 4px 12px rgba(0,0,0,0.6)",
              }}
            >
              {index + 1}
            </div>

            {/* Optional Caption Overlay */}
            {clue.text && (
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  background: "linear-gradient(0deg, rgba(0,0,0,0.85) 0%, transparent 100%)",
                  padding: "16px 12px 8px",
                  color: "#ffffff",
                  fontSize: isVertical ? 18 : 16,
                  fontWeight: 700,
                  textAlign: "center",
                }}
              >
                {clue.text}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
