import { useState } from "react"
import { Badge } from "@kuizzer/ui/components/badge"
import { Card } from "@kuizzer/ui/components/card"
import { Input } from "@kuizzer/ui/components/input"
import { Label } from "@kuizzer/ui/components/label"
import { Textarea } from "@kuizzer/ui/components/textarea"
import {
  Edit3,
  CheckCircle2,
  HelpCircle,
  LayoutGrid,
} from "lucide-react"
import type { VideoProps, QuizRoundProps, ClueItemProps, LayoutType } from "@kuizzer/video-engine/types"

interface QuizRoundEditorProps {
  videoProps: VideoProps
  onChange: (updatedProps: VideoProps) => void
}

const LAYOUT_OPTIONS: { id: LayoutType; label: string }[] = [
  { id: "sequential-clues", label: "Sequential 3-Clues" },
  { id: "four-pics-grid", label: "4-Pics 1-Word Grid" },
  { id: "zoom-blur", label: "Zoom & Blur Uncover" },
  { id: "trivia-card", label: "Trivia Card Show" },
]

export const QuizRoundEditor: React.FC<QuizRoundEditorProps> = ({
  videoProps,
  onChange,
}) => {
  const [activeRoundIndex, setActiveRoundIndex] = useState(0)

  const currentRound = videoProps.rounds[activeRoundIndex] || videoProps.rounds[0]

  if (!currentRound) {
    return (
      <Card className="p-4 text-center text-muted-foreground text-xs">
        No quiz rounds available to edit. Generate one first!
      </Card>
    )
  }

  const updateCurrentRound = (updatedRound: QuizRoundProps) => {
    const updatedRounds = [...videoProps.rounds]
    updatedRounds[activeRoundIndex] = updatedRound
    onChange({
      ...videoProps,
      rounds: updatedRounds,
    })
  }

  const handleLayoutChange = (layout: LayoutType) => {
    updateCurrentRound({
      ...currentRound,
      layoutType: layout,
    })
  }

  const handleQuestionTextChange = (text: string) => {
    updateCurrentRound({
      ...currentRound,
      questionText: text,
    })
  }

  const handleClueChange = (
    clueIndex: number,
    field: keyof ClueItemProps,
    value: any
  ) => {
    const updatedClues = [...currentRound.clues]
    updatedClues[clueIndex] = {
      ...updatedClues[clueIndex],
      [field]: value,
    }
    updateCurrentRound({
      ...currentRound,
      clues: updatedClues,
    })
  }

  const handleAnswerChange = (field: "title" | "explanation" | "imageUrl", value: string) => {
    updateCurrentRound({
      ...currentRound,
      answer: {
        ...currentRound.answer,
        [field]: value,
      },
    })
  }

  return (
    <Card className="flex flex-col h-full overflow-hidden border-border/50 bg-card/60 backdrop-blur-xl p-4 shadow-xl">
      <div className="flex items-center justify-between pb-3 border-b border-border/40 mb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400">
            <Edit3 className="size-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold tracking-tight">Round Customizer</h3>
            <p className="text-[11px] text-muted-foreground">Fine-tune text, hints, & imagery</p>
          </div>
        </div>

        {/* Round Tabs */}
        <div className="flex items-center gap-1">
          {videoProps.rounds.map((r, idx) => (
            <button
              type="button"
              key={r.roundNumber}
              onClick={() => setActiveRoundIndex(idx)}
              className={`size-7 rounded-lg text-xs font-bold transition-all ${
                activeRoundIndex === idx
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "bg-muted/40 text-muted-foreground hover:bg-muted"
              }`}
            >
              R{r.roundNumber}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-4 flex-1 overflow-y-auto pr-1">
        {/* Layout Template Switcher for this round */}
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
            <LayoutGrid className="size-3.5 text-primary" /> Visual Template
          </Label>
          <div className="grid grid-cols-2 gap-1.5">
            {LAYOUT_OPTIONS.map((opt) => (
              <button
                type="button"
                key={opt.id}
                onClick={() => handleLayoutChange(opt.id)}
                className={`px-2 py-1.5 rounded-lg border text-[11px] font-semibold text-left transition-all ${
                  (currentRound.layoutType || "sequential-clues") === opt.id
                    ? "border-primary bg-primary/15 text-primary ring-1 ring-primary/30"
                    : "border-border/40 bg-muted/20 text-muted-foreground hover:bg-muted/40"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Question Text */}
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
            <HelpCircle className="size-3.5 text-primary" /> Question / Prompt
          </Label>
          <Input
            value={currentRound.questionText}
            onChange={(e) => handleQuestionTextChange(e.target.value)}
            className="text-xs h-9 bg-background/50"
          />
        </div>

        {/* Clues Section */}
        <div className="space-y-2">
          <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Clues & Visuals ({currentRound.clues.length})
          </Label>
          <div className="space-y-3">
            {currentRound.clues.map((clue, idx) => (
              <div
                key={clue.id || idx}
                className="p-2.5 rounded-xl bg-muted/20 border border-border/40 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="text-[10px] font-mono font-bold">
                    Clue #{clue.clueNumber}
                  </Badge>
                  <span className="text-[10px] text-muted-foreground">
                    Frame offset: +{clue.appearFrameOffset}f
                  </span>
                </div>

                <div className="space-y-1">
                  <Input
                    placeholder="Clue hint text..."
                    value={clue.text}
                    onChange={(e) => handleClueChange(idx, "text", e.target.value)}
                    className="text-xs h-8 bg-background/60"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <Input
                    placeholder="Image URL..."
                    value={clue.imageUrl}
                    onChange={(e) =>
                      handleClueChange(idx, "imageUrl", e.target.value)
                    }
                    className="text-[11px] h-7 bg-background/60 flex-1 font-mono"
                  />
                  {clue.imageUrl && (
                    <img
                      src={clue.imageUrl}
                      alt={`Clue ${idx + 1}`}
                      className="size-7 rounded-md object-cover border border-border/60"
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Answer Reveal Section */}
        <div className="space-y-2 pt-2 border-t border-border/30">
          <Label className="text-xs font-semibold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
            <CheckCircle2 className="size-3.5" /> Answer Reveal
          </Label>
          <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/30 space-y-2.5">
            <div className="space-y-1">
              <Label className="text-[11px] text-muted-foreground">Correct Answer Title</Label>
              <Input
                value={currentRound.answer.title}
                onChange={(e) => handleAnswerChange("title", e.target.value)}
                className="text-xs h-8 bg-background/70 font-bold"
              />
            </div>

            <div className="space-y-1">
              <Label className="text-[11px] text-muted-foreground">Trivia Fact / Explanation</Label>
              <Textarea
                value={currentRound.answer.explanation}
                onChange={(e) =>
                  handleAnswerChange("explanation", e.target.value)
                }
                rows={2}
                className="text-xs bg-background/70 resize-none"
              />
            </div>

            <div className="space-y-1">
              <Label className="text-[11px] text-muted-foreground">Answer Image URL</Label>
              <div className="flex items-center gap-2">
                <Input
                  value={currentRound.answer.imageUrl}
                  onChange={(e) =>
                    handleAnswerChange("imageUrl", e.target.value)
                  }
                  className="text-[11px] h-7 bg-background/70 flex-1 font-mono"
                />
                {currentRound.answer.imageUrl && (
                  <img
                    src={currentRound.answer.imageUrl}
                    alt="Answer"
                    className="size-7 rounded-md object-cover border border-emerald-500/40"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}
