import React from "react"
import { Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion"
import { VIDEO_THEME, type ClueItemProps } from "../types"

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

  // Find index of most recently unveiled clue for spotlighting
  let activeIndex = -1
  for (let i = 0; i < clues.length; i++) {
    const clue = clues[i]
    if (clue && frame >= clue.appearFrameOffset) {
      activeIndex = i
    }
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: isVertical ? "column" : "row",
        justifyContent: "center",
        alignItems: "center",
        gap: isVertical ? 24 : 28,
        width: "100%",
        maxWidth: isVertical ? 960 : 1600,
        padding: isVertical ? "8px 0" : "16px 0",
      }}
    >
      {clues.map((clue, index) => {
        const clueFrame = Math.max(0, frame - clue.appearFrameOffset)
        const isVisible = frame >= clue.appearFrameOffset

        if (!isVisible) {
          return null
        }

        const enterScale = spring({
          frame: clueFrame,
          fps,
          config: { damping: 12, mass: 0.5, stiffness: 140 },
        })

        const opacity = interpolate(clueFrame, [0, 10], [0, 1], {
          extrapolateRight: "clamp",
        })

        const isActive = index === activeIndex
        // Spotlight pulse for active clue in the first 25 frames of its arrival
        const spotlightGlow = isActive
          ? interpolate(clueFrame, [0, 15, 30], [0.8, 1, 0.4], {
              extrapolateRight: "clamp",
            })
          : 0.2

        const widthCalc = isVertical
          ? "100%"
          : `${Math.max(22, Math.floor(100 / Math.max(clues.length, 1)) - 3)}%`

        return (
          <div
            key={clue.id || index}
            style={{
              opacity,
              transform: `scale(${enterScale * (isActive ? 1.02 : 1)})`,
              display: "flex",
              flexDirection: isVertical ? "row" : "column",
              alignItems: "center",
              gap: isVertical ? 24 : 16,
              background: isActive
                ? "rgba(15, 23, 42, 0.94)"
                : "rgba(15, 23, 42, 0.78)",
              backdropFilter: "blur(20px)",
              border: isActive
                ? `3px solid rgba(245, 158, 11, ${spotlightGlow + 0.4})`
                : `2px solid ${VIDEO_THEME.colors.borderSubtle}`,
              borderRadius: 28,
              padding: isVertical ? "20px 24px" : "22px",
              width: widthCalc,
              boxShadow: isActive
                ? `0 16px 36px rgba(0, 0, 0, 0.6), 0 0 24px rgba(245, 158, 11, ${spotlightGlow * 0.5})`
                : "0 12px 28px rgba(0, 0, 0, 0.45)",
              boxSizing: "border-box",
            }}
          >
            {/* Clue Image Container */}
            <div
              style={{
                position: "relative",
                width: isVertical ? 170 : "100%",
                height: isVertical ? 170 : 260,
                borderRadius: 20,
                overflow: "hidden",
                flexShrink: 0,
                boxShadow: "0 8px 24px rgba(0, 0, 0, 0.6)",
                border: `2px solid ${VIDEO_THEME.colors.borderHighlight}`,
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
                  top: 10,
                  left: 10,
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
                  color: isActive ? "#fbbf24" : VIDEO_THEME.colors.textMuted,
                  fontSize: isVertical ? 18 : 15,
                  fontWeight: 800,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  marginBottom: 6,
                }}
              >
                Clue {clue.clueNumber}
              </span>
              <p
                style={{
                  color: VIDEO_THEME.colors.textPrimary,
                  fontSize: isVertical ? 34 : 22,
                  fontWeight: 800,
                  lineHeight: 1.28,
                  margin: 0,
                  textShadow: "0 2px 10px rgba(0,0,0,0.7)",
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

