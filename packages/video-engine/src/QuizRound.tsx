import React from "react"
import { Audio, AbsoluteFill } from "remotion"
import { AnswerReveal } from "./components/AnswerReveal"
import { CountdownSuspense } from "./components/CountdownSuspense"
import { QuizHeader } from "./components/QuizHeader"
import { SequentialClues } from "./components/SequentialClues"
import { FourPicsGrid } from "./components/FourPicsGrid"
import { ZoomBlurReveal } from "./components/ZoomBlurReveal"
import { TriviaCard } from "./components/TriviaCard"
import { VIDEO_THEME, type QuizRoundProps } from "./types"

interface QuizRoundComponentProps {
  round: QuizRoundProps
  aspectRatio: "9:16" | "16:9"
}

export const QuizRound: React.FC<QuizRoundComponentProps> = ({
  round,
  aspectRatio,
}) => {
  const layout = round.layoutType || "sequential-clues"
  const isVertical = aspectRatio === "9:16"
  const safeZone = isVertical ? VIDEO_THEME.safeZones.vertical : VIDEO_THEME.safeZones.landscape

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",
        width: "100%",
        height: "100%",
        background: "radial-gradient(ellipse at 50% 20%, #1e1b4b 0%, #090d16 60%, #030712 100%)",
        color: VIDEO_THEME.colors.textPrimary,
        fontFamily: VIDEO_THEME.typography.fontFamily,
        paddingTop: safeZone.top,
        paddingBottom: safeZone.bottom,
        paddingLeft: safeZone.horizontal,
        paddingRight: safeZone.horizontal,
        boxSizing: "border-box",
        overflow: "hidden",
      }}
    >
      {/* Optional Intro Voiceover */}
      {round.introVoiceoverUrl && (
        <Audio src={round.introVoiceoverUrl} volume={1.0} />
      )}

      {/* Header: Round Badge & Question */}
      <QuizHeader
        roundNumber={round.roundNumber}
        totalRounds={round.totalRounds}
        categoryBadge={round.categoryBadge}
        questionText={round.questionText}
        aspectRatio={aspectRatio}
      />

      {/* Dynamic Layout Template Switcher */}
      <div
        style={{
          display: "flex",
          flex: 1,
          width: "100%",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          zIndex: 10,
        }}
      >
        {layout === "four-pics-grid" && (
          <FourPicsGrid clues={round.clues} aspectRatio={aspectRatio} />
        )}
        {layout === "zoom-blur" && (
          <ZoomBlurReveal
            clues={round.clues}
            aspectRatio={aspectRatio}
            totalRoundFrames={round.durationInFrames}
          />
        )}
        {layout === "trivia-card" && (
          <TriviaCard clues={round.clues} aspectRatio={aspectRatio} />
        )}
        {layout === "sequential-clues" && (
          <SequentialClues clues={round.clues} aspectRatio={aspectRatio} />
        )}
      </div>

      {/* Bottom Center: Countdown Timer */}
      <CountdownSuspense
        countdown={round.countdown}
        aspectRatio={aspectRatio}
      />

      {/* Full-Screen Answer Reveal Overlay */}
      <AnswerReveal answer={round.answer} aspectRatio={aspectRatio} />
    </AbsoluteFill>
  )
}

