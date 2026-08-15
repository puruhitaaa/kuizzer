export type AspectRatio = "9:16" | "16:9"

export type LayoutType =
  | "sequential-clues"
  | "four-pics-grid"
  | "zoom-blur"
  | "trivia-card"

export interface ClueItemProps {
  id: string
  clueNumber: number
  text: string
  imageUrl: string
  appearFrameOffset: number // relative to round start
  sfxUrl?: string
}

export interface CountdownProps {
  durationInSeconds: number
  startFrameOffset: number // relative to round start
  tickSfxUrl?: string
}

export interface AnswerProps {
  title: string
  explanation: string
  imageUrl: string
  revealFrameOffset: number // relative to round start
  revealSfxUrl?: string
  voiceoverUrl?: string
  voiceoverDurationFrames?: number
}

export interface QuizRoundProps {
  roundNumber: number
  totalRounds: number
  questionText: string
  categoryBadge: string
  layoutType: LayoutType
  durationInFrames: number
  clues: ClueItemProps[]
  countdown: CountdownProps
  answer: AnswerProps
  introVoiceoverUrl?: string
  introVoiceoverDurationFrames?: number
}

export interface AudioTrackConfig {
  bgmUrl?: string
  bgmVolume?: number
  duckVolume?: number
}

export interface VideoProps {
  id: string
  title: string
  category: string
  aspectRatio: AspectRatio
  fps: number
  width: number
  height: number
  totalDurationInFrames: number
  audioTrack?: AudioTrackConfig
  rounds: QuizRoundProps[]
}

export const DEFAULT_QUIZ_PROPS: VideoProps = {
  id: "demo-quiz-1",
  title: "Guess the Country!",
  category: "Geography & Landmarks",
  aspectRatio: "9:16",
  fps: 30,
  width: 1080,
  height: 1920,
  totalDurationInFrames: 30 * 14, // 14 seconds demo
  audioTrack: {
    bgmUrl: "",
    bgmVolume: 0.15,
    duckVolume: 0.05,
  },
  rounds: [
    {
      roundNumber: 1,
      totalRounds: 1,
      questionText: "Guess the country from these 3 clues!",
      categoryBadge: "Geography",
      layoutType: "sequential-clues",
      durationInFrames: 30 * 14,
      clues: [
        {
          id: "clue-1",
          clueNumber: 1,
          text: "Famous for the Eiffel Tower & Baguettes",
          imageUrl:
            "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&auto=format&fit=crop&q=80",
          appearFrameOffset: 30,
        },
        {
          id: "clue-2",
          clueNumber: 2,
          text: "Capital city is Paris",
          imageUrl:
            "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=800&auto=format&fit=crop&q=80",
          appearFrameOffset: 90,
        },
        {
          id: "clue-3",
          clueNumber: 3,
          text: "Flag has Blue, White, and Red stripes",
          imageUrl:
            "https://images.unsplash.com/photo-1549144511-f099e773c147?w=800&auto=format&fit=crop&q=80",
          appearFrameOffset: 150,
        },
      ],
      countdown: {
        durationInSeconds: 3,
        startFrameOffset: 210,
      },
      answer: {
        title: "France 🇫🇷",
        explanation:
          "France is the most visited country in the world with over 90 million tourists annually!",
        imageUrl:
          "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1080&auto=format&fit=crop&q=80",
        revealFrameOffset: 300,
      },
    },
  ],
}
