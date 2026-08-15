import React from "react"
import { Img, interpolate, useCurrentFrame } from "remotion"
import { VIDEO_THEME, type ClueItemProps } from "../types"

interface ZoomBlurRevealProps {
  clues: ClueItemProps[]
  aspectRatio: "9:16" | "16:9"
  totalRoundFrames: number
}

export const ZoomBlurReveal: React.FC<ZoomBlurRevealProps> = ({
  clues,
  aspectRatio,
  totalRoundFrames,
}) => {
  const frame = useCurrentFrame()
  const isVertical = aspectRatio === "9:16"

  const mainClue = clues[0] || {
    id: "clue-main",
    clueNumber: 1,
    text: "Can you guess what this is?",
    imageUrl: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=1080&auto=format&fit=crop&q=80",
    appearFrameOffset: 0,
  }

  // Animate zoom scale from 3.2x to 1.05x across the round
  const zoomScale = interpolate(frame, [0, totalRoundFrames * 0.75], [3.2, 1.05], {
    extrapolateRight: "clamp",
  })

  // Animate blur from 20px down to 0px
  const blurAmount = interpolate(frame, [0, totalRoundFrames * 0.75], [20, 0], {
    extrapolateRight: "clamp",
  })

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        maxWidth: isVertical ? 900 : 1100,
        padding: "8px 0",
        zIndex: 20,
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          position: "relative",
          width: isVertical ? "100%" : 760,
          height: isVertical ? 680 : 440,
          borderRadius: 32,
          overflow: "hidden",
          border: `3px solid ${VIDEO_THEME.colors.borderHighlight}`,
          boxShadow: "0 24px 52px rgba(0,0,0,0.7)",
          background: VIDEO_THEME.colors.bgDark,
        }}
      >
        <Img
          src={mainClue.imageUrl}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${zoomScale})`,
            filter: `blur(${blurAmount}px)`,
          }}
        />

        {/* Clue Hint Banner */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            background: "linear-gradient(0deg, rgba(7, 10, 18, 0.96) 0%, rgba(7, 10, 18, 0.6) 70%, transparent 100%)",
            padding: isVertical ? "28px 24px 20px" : "20px 24px 16px",
            textAlign: "center",
          }}
        >
          <span
            style={{
              display: "inline-block",
              background: VIDEO_THEME.colors.cyanGradient,
              color: "#ffffff",
              fontSize: isVertical ? 18 : 15,
              fontWeight: 900,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              padding: isVertical ? "6px 20px" : "4px 16px",
              borderRadius: 9999,
              marginBottom: 10,
              boxShadow: "0 4px 14px rgba(6, 182, 212, 0.4)",
              border: "1px solid rgba(255,255,255,0.3)",
            }}
          >
            🔍 Mystery Zoom Reveal
          </span>
          <p
            style={{
              color: VIDEO_THEME.colors.textPrimary,
              fontSize: isVertical ? 32 : 22,
              fontWeight: 800,
              lineHeight: 1.25,
              margin: 0,
              textShadow: "0 2px 10px rgba(0,0,0,0.8)",
            }}
          >
            {mainClue.text || "Watch the image unblur and zoom out!"}
          </p>
        </div>
      </div>
    </div>
  )
}

