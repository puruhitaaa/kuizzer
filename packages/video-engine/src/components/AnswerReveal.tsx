import React from "react"
import { Audio, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion"
import type { AnswerProps } from "../types"

interface AnswerRevealProps {
  answer: AnswerProps
  aspectRatio: "9:16" | "16:9"
}

export const AnswerReveal: React.FC<AnswerRevealProps> = ({
  answer,
  aspectRatio,
}) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const isVertical = aspectRatio === "9:16"

  const relativeFrame = frame - answer.revealFrameOffset
  if (relativeFrame < 0) {
    return null
  }

  const enterScale = spring({
    frame: relativeFrame,
    fps,
    config: { damping: 10, mass: 0.5, stiffness: 150 },
  })

  const enterOpacity = interpolate(relativeFrame, [0, 8], [0, 1], {
    extrapolateRight: "clamp",
  })

  // Pulsing glow effect
  const glow = Math.sin((relativeFrame / fps) * Math.PI * 2) * 8 + 24

  return (
    <div
      style={{
        opacity: enterOpacity,
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: isVertical ? "40px 32px" : "32px 64px",
        background: "rgba(10, 15, 30, 0.92)",
        backdropFilter: "blur(20px)",
        zIndex: 50,
      }}
    >
      {/* Sound Effects & Voiceover */}
      {answer.revealSfxUrl && <Audio src={answer.revealSfxUrl} volume={0.9} />}
      {answer.voiceoverUrl && <Audio src={answer.voiceoverUrl} volume={1.0} />}

      {/* Main Container Card */}
      <div
        style={{
          transform: `scale(${enterScale})`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          maxWidth: isVertical ? 900 : 1200,
          width: "100%",
          background: "linear-gradient(180deg, rgba(30, 41, 59, 0.9) 0%, rgba(15, 23, 42, 0.95) 100%)",
          border: "3px solid #10b981",
          borderRadius: 32,
          padding: isVertical ? "32px 24px" : "28px 48px",
          boxShadow: `0 0 ${glow}px rgba(16, 185, 129, 0.6), 0 24px 48px rgba(0,0,0,0.7)`,
        }}
      >
        {/* Banner Tag */}
        <div
          style={{
            background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
            color: "#ffffff",
            fontSize: isVertical ? 22 : 18,
            fontWeight: 900,
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            padding: isVertical ? "8px 28px" : "6px 20px",
            borderRadius: 9999,
            marginBottom: 20,
            boxShadow: "0 8px 16px rgba(16, 185, 129, 0.4)",
          }}
        >
          ✨ Correct Answer
        </div>

        {/* Big Answer Title */}
        <h2
          style={{
            color: "#ffffff",
            fontSize: isVertical ? 52 : 44,
            fontWeight: 900,
            lineHeight: 1.15,
            margin: "0 0 24px 0",
            textShadow: "0 4px 20px rgba(0,0,0,0.8)",
          }}
        >
          {answer.title}
        </h2>

        {/* Content Layout (Photo + Trivia Fact) */}
        <div
          style={{
            display: "flex",
            flexDirection: isVertical ? "column" : "row",
            alignItems: "center",
            gap: isVertical ? 24 : 32,
            width: "100%",
            justifyContent: "center",
          }}
        >
          {/* Main Full Image */}
          <div
            style={{
              position: "relative",
              width: isVertical ? "100%" : "45%",
              height: isVertical ? 320 : 340,
              borderRadius: 24,
              overflow: "hidden",
              border: "2px solid rgba(255, 255, 255, 0.2)",
              boxShadow: "0 12px 28px rgba(0, 0, 0, 0.6)",
              flexShrink: 0,
            }}
          >
            <Img
              src={answer.imageUrl}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>

          {/* Explanation / Fun Fact */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              textAlign: isVertical ? "center" : "left",
              flex: 1,
              background: "rgba(255, 255, 255, 0.06)",
              padding: isVertical ? "20px" : "24px 32px",
              borderRadius: 20,
              border: "1px solid rgba(255, 255, 255, 0.1)",
            }}
          >
            <span
              style={{
                color: "#10b981",
                fontSize: 16,
                fontWeight: 800,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                marginBottom: 8,
              }}
            >
              💡 Did You Know?
            </span>
            <p
              style={{
                color: "#e2e8f0",
                fontSize: isVertical ? 24 : 20,
                fontWeight: 600,
                lineHeight: 1.4,
                margin: 0,
              }}
            >
              {answer.explanation}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
