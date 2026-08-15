import React from "react"
import { Audio, spring, useCurrentFrame, useVideoConfig } from "remotion"
import type { CountdownProps } from "../types"

interface CountdownSuspenseProps {
  countdown: CountdownProps
  aspectRatio: "9:16" | "16:9"
}

export const CountdownSuspense: React.FC<CountdownSuspenseProps> = ({
  countdown,
  aspectRatio,
}) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const isVertical = aspectRatio === "9:16"

  const countdownFrames = countdown.durationInSeconds * fps
  const relativeFrame = frame - countdown.startFrameOffset

  if (relativeFrame < 0 || relativeFrame > countdownFrames) {
    return null
  }

  // Calculate remaining seconds
  const remainingSeconds = Math.max(
    1,
    Math.ceil((countdownFrames - relativeFrame) / fps)
  )

  // Sub-second animation for the number pulsing
  const subSecondFrame = relativeFrame % fps
  const numberScale = spring({
    frame: subSecondFrame,
    fps,
    config: { damping: 10, mass: 0.4, stiffness: 180 },
  })

  // Progress percentage (1 -> 0)
  const progress = Math.max(0, 1 - relativeFrame / countdownFrames)

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        padding: "16px",
        zIndex: 30,
        margin: isVertical ? "16px 0 32px" : "12px 0 24px",
      }}
    >
      {countdown.tickSfxUrl && <Audio src={countdown.tickSfxUrl} volume={0.8} />}

      <div
        style={{
          position: "relative",
          width: isVertical ? 140 : 120,
          height: isVertical ? 140 : 120,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* SVG Circular Progress Bar */}
        <svg
          width={isVertical ? 140 : 120}
          height={isVertical ? 140 : 120}
          style={{ transform: "rotate(-90deg)" }}
        >
          <circle
            cx={isVertical ? 70 : 60}
            cy={isVertical ? 70 : 60}
            r={isVertical ? 58 : 50}
            fill="rgba(15, 23, 42, 0.85)"
            stroke="rgba(255, 255, 255, 0.2)"
            strokeWidth="8"
          />
          <circle
            cx={isVertical ? 70 : 60}
            cy={isVertical ? 70 : 60}
            r={isVertical ? 58 : 50}
            fill="none"
            stroke="url(#timerGradient)"
            strokeWidth="8"
            strokeDasharray={2 * Math.PI * (isVertical ? 58 : 50)}
            strokeDashoffset={
              2 * Math.PI * (isVertical ? 58 : 50) * (1 - progress)
            }
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="timerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="50%" stopColor="#ef4444" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
          </defs>
        </svg>

        {/* Animated Number in Center */}
        <div
          style={{
            position: "absolute",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${numberScale})`,
          }}
        >
          <span
            style={{
              color: "#ffffff",
              fontSize: isVertical ? 54 : 46,
              fontWeight: 900,
              textShadow: "0 0 24px rgba(239, 68, 68, 0.8)",
              lineHeight: 1,
            }}
          >
            {remainingSeconds}
          </span>
        </div>
      </div>

      <span
        style={{
          color: "#fbbf24",
          fontSize: isVertical ? 22 : 18,
          fontWeight: 800,
          textTransform: "uppercase",
          letterSpacing: "0.15em",
          textShadow: "0 2px 10px rgba(0,0,0,0.5)",
        }}
      >
        Lock in your answer!
      </span>
    </div>
  )
}
