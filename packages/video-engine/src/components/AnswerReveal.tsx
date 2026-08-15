import React from "react"
import { Audio, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion"
import { VIDEO_THEME, type AnswerProps } from "../types"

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

  // Camera punch-in scale entrance
  const enterScale = spring({
    frame: relativeFrame,
    fps,
    config: { damping: 11, mass: 0.6, stiffness: 140 },
  })

  const enterOpacity = interpolate(relativeFrame, [0, 8], [0, 1], {
    extrapolateRight: "clamp",
  })

  // Immediate white screen flash burst on reveal frame
  const flashOpacity = interpolate(relativeFrame, [0, 2, 10], [0.75, 0.9, 0], {
    extrapolateRight: "clamp",
  })

  // Pulsing victory glow
  const glow = Math.sin((relativeFrame / fps) * Math.PI * 2) * 12 + 28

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
        padding: isVertical ? "160px 48px 240px" : "48px 64px",
        background: "rgba(5, 8, 16, 0.95)",
        backdropFilter: "blur(24px)",
        zIndex: 50,
        boxSizing: "border-box",
      }}
    >
      {/* Dynamic Screen Flash Burst */}
      {flashOpacity > 0 && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "#ffffff",
            opacity: flashOpacity,
            pointerEvents: "none",
            zIndex: 60,
          }}
        />
      )}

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
          maxWidth: isVertical ? 960 : 1300,
          width: "100%",
          background: "radial-gradient(ellipse at 50% 0%, rgba(16, 185, 129, 0.15) 0%, rgba(15, 23, 42, 0.96) 70%)",
          border: `3px solid ${VIDEO_THEME.colors.success}`,
          borderRadius: 36,
          padding: isVertical ? "36px 28px" : "32px 48px",
          boxShadow: `0 0 ${glow}px rgba(16, 185, 129, 0.7), 0 28px 56px rgba(0,0,0,0.85)`,
          boxSizing: "border-box",
        }}
      >
        {/* Banner Tag */}
        <div
          style={{
            background: VIDEO_THEME.colors.successGradient,
            color: "#ffffff",
            fontSize: isVertical ? 24 : 18,
            fontWeight: 900,
            textTransform: "uppercase",
            letterSpacing: "0.12em",
            padding: isVertical ? "10px 32px" : "6px 24px",
            borderRadius: 9999,
            marginBottom: isVertical ? 20 : 14,
            boxShadow: "0 8px 20px rgba(16, 185, 129, 0.5)",
            border: "2px solid rgba(255,255,255,0.4)",
          }}
        >
          ✨ Correct Answer
        </div>

        {/* Big Answer Title */}
        <h2
          style={{
            color: "#ffffff",
            fontSize: isVertical ? 64 : 48,
            fontWeight: 900,
            lineHeight: 1.12,
            letterSpacing: "-0.02em",
            margin: isVertical ? "0 0 28px 0" : "0 0 18px 0",
            textShadow: "0 6px 28px rgba(0,0,0,0.9), 0 0 20px rgba(16, 185, 129, 0.5)",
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
              width: isVertical ? "100%" : "46%",
              height: isVertical ? 380 : 360,
              borderRadius: 28,
              overflow: "hidden",
              border: `3px solid ${VIDEO_THEME.colors.borderHighlight}`,
              boxShadow: "0 14px 32px rgba(0, 0, 0, 0.7)",
              flexShrink: 0,
              background: VIDEO_THEME.colors.bgDark,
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
              background: "rgba(255, 255, 255, 0.07)",
              backdropFilter: "blur(16px)",
              padding: isVertical ? "24px" : "24px 32px",
              borderRadius: 24,
              border: `1px solid ${VIDEO_THEME.colors.borderSubtle}`,
            }}
          >
            <span
              style={{
                color: "#34d399",
                fontSize: isVertical ? 20 : 16,
                fontWeight: 900,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginBottom: 8,
              }}
            >
              💡 Did You Know?
            </span>
            <p
              style={{
                color: "#f1f5f9",
                fontSize: isVertical ? 30 : 20,
                fontWeight: 700,
                lineHeight: 1.35,
                margin: 0,
                textShadow: "0 2px 8px rgba(0,0,0,0.7)",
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

