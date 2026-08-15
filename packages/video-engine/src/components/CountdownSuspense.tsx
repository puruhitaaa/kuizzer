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

  const size = isVertical ? 160 : 130
  const radius = isVertical ? 66 : 54
  const strokeWidth = isVertical ? 10 : 8

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: isVertical ? 16 : 12,
        padding: "12px",
        zIndex: 30,
        margin: isVertical ? "16px 0 8px" : "12px 0 6px",
      }}
    >
      {countdown.tickSfxUrl && <Audio src={countdown.tickSfxUrl} volume={0.8} />}

      <div
        style={{
          position: "relative",
          width: size,
          height: size,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* SVG Circular Progress Bar */}
        <svg
          width={size}
          height={size}
          style={{ transform: "rotate(-90deg)" }}
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="rgba(15, 23, 42, 0.9)"
            stroke="rgba(255, 255, 255, 0.15)"
            strokeWidth={strokeWidth}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="url(#kuizzerCountdownGradient)"
            strokeWidth={strokeWidth}
            strokeDasharray={2 * Math.PI * radius}
            strokeDashoffset={2 * Math.PI * radius * (1 - progress)}
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="kuizzerCountdownGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="60%" stopColor="#ef4444" />
              <stop offset="100%" stopColor="#f43f5e" />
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
              fontSize: isVertical ? 68 : 52,
              fontWeight: 900,
              textShadow: "0 0 28px rgba(239, 68, 68, 0.9), 0 4px 12px rgba(0,0,0,0.8)",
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
          fontSize: isVertical ? 26 : 20,
          fontWeight: 900,
          textTransform: "uppercase",
          letterSpacing: "0.14em",
          textShadow: "0 4px 16px rgba(0,0,0,0.8), 0 0 20px rgba(245, 158, 11, 0.4)",
        }}
      >
        Lock in your answer!
      </span>
    </div>
  )
}

