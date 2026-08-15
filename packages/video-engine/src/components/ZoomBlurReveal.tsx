import React from "react"
import { Img, interpolate, useCurrentFrame } from "remotion"
import type { ClueItemProps } from "../types"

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

  // Animate zoom scale from 3.5x to 1.1x across the round
  const zoomScale = interpolate(frame, [0, totalRoundFrames * 0.75], [3.2, 1.05], {
    extrapolateRight: "clamp",
  })

  // Animate blur from 24px down to 0px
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
        maxWidth: isVertical ? 850 : 1100,
        padding: isVertical ? "16px 32px" : "16px 48px",
        flex: 1,
        zIndex: 20,
      }}
    >
      <div
        style={{
          position: "relative",
          width: isVertical ? "100%" : 720,
          height: isVertical ? 650 : 420,
          borderRadius: 28,
          overflow: "hidden",
          border: "4px solid rgba(255, 255, 255, 0.25)",
          boxShadow: "0 24px 48px rgba(0,0,0,0.6)",
          background: "#0b0f19",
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
            transition: "filter 0.1s linear",
          }}
        />

        {/* Clue Hint Banner */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            background: "linear-gradient(0deg, rgba(15, 23, 42, 0.95) 0%, rgba(15, 23, 42, 0.6) 70%, transparent 100%)",
            padding: "24px 20px 16px",
            textAlign: "center",
          }}
        >
          <span
            style={{
              display: "inline-block",
              background: "linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)",
              color: "#ffffff",
              fontSize: 14,
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              padding: "4px 16px",
              borderRadius: 9999,
              marginBottom: 8,
            }}
          >
            Zoom-Out Mystery
          </span>
          <p
            style={{
              color: "#ffffff",
              fontSize: isVertical ? 24 : 20,
              fontWeight: 700,
              margin: 0,
            }}
          >
            {mainClue.text || "Watch the image unblur and zoom out!"}
          </p>
        </div>
      </div>
    </div>
  )
}
