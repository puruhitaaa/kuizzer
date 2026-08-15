import React from "react"
import { Composition } from "remotion"
import { QuizComposition } from "./QuizComposition"
import { DEFAULT_QUIZ_PROPS } from "./types"

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* 9:16 Vertical Video (TikTok / Shorts / Reels) */}
      <Composition<any, any>
        id="QuizVideoVertical"
        component={QuizComposition}
        durationInFrames={DEFAULT_QUIZ_PROPS.totalDurationInFrames}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={DEFAULT_QUIZ_PROPS}
      />

      {/* 16:9 Landscape Video (YouTube Standard) */}
      <Composition<any, any>
        id="QuizVideoLandscape"
        component={QuizComposition}
        durationInFrames={DEFAULT_QUIZ_PROPS.totalDurationInFrames}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          ...DEFAULT_QUIZ_PROPS,
          aspectRatio: "16:9",
          width: 1920,
          height: 1080,
        }}
      />
    </>
  )
}
