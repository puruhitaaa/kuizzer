import React from "react"
import { Audio, Series } from "remotion"
import { QuizRound } from "./QuizRound"
import type { VideoProps } from "./types"

export const QuizComposition: React.FC<VideoProps> = ({
  rounds,
  aspectRatio,
  audioTrack,
}) => {
  return (
    <div style={{ flex: 1, position: "relative", width: "100%", height: "100%" }}>
      {/* Background Music Loop */}
      {audioTrack?.bgmUrl && (
        <Audio
          src={audioTrack.bgmUrl}
          volume={audioTrack.bgmVolume ?? 0.15}
          loop
        />
      )}

      {/* Sequential Quiz Rounds */}
      <Series>
        {rounds.map((round) => (
          <Series.Sequence
            key={round.roundNumber}
            durationInFrames={round.durationInFrames}
          >
            <QuizRound round={round} aspectRatio={aspectRatio} />
          </Series.Sequence>
        ))}
      </Series>
    </div>
  )
}

