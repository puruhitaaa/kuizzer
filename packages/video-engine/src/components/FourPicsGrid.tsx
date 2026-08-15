import React from "react"
import { Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion"
import { VIDEO_THEME, type ClueItemProps } from "../types"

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
        gap: isVertical ? 24 : 24,
        width: "100%",
        maxWidth: isVertical ? 860 : 960,
        height: isVertical ? 780 : 540,
        padding: "8px 0",
        margin: "auto",
        zIndex: 20,
        boxSizing: "border-box",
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
                borderRadius: 24,
                background: "rgba(255, 255, 255, 0.04)",
                border: "2px dashed rgba(255, 255, 255, 0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span style={{ color: "rgba(255, 255, 255, 0.35)", fontSize: 36, fontWeight: 900 }}>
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
              borderRadius: 24,
              overflow: "hidden",
              border: `3px solid ${VIDEO_THEME.colors.borderHighlight}`,
              boxShadow: "0 18px 36px rgba(0, 0, 0, 0.6)",
              background: VIDEO_THEME.colors.bgDark,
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
                top: 12,
                left: 12,
                background: VIDEO_THEME.colors.amberGradient,
                color: "#ffffff",
                fontSize: 18,
                fontWeight: 900,
                width: 38,
                height: 38,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 4px 12px rgba(0,0,0,0.6)",
                border: "2px solid rgba(255,255,255,0.4)",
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
                  background: "linear-gradient(0deg, rgba(7, 10, 18, 0.95) 0%, rgba(7, 10, 18, 0.4) 80%, transparent 100%)",
                  padding: isVertical ? "20px 14px 12px" : "16px 12px 8px",
                  color: "#ffffff",
                  fontSize: isVertical ? 22 : 18,
                  fontWeight: 800,
                  textAlign: "center",
                  textShadow: "0 2px 8px rgba(0,0,0,0.8)",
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

