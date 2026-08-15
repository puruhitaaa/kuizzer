import React, { useState } from "react"
import { Badge } from "@kuizzer/ui/components/badge"
import { Button } from "@kuizzer/ui/components/button"
import { Card } from "@kuizzer/ui/components/card"
import { Input } from "@kuizzer/ui/components/input"
import { Label } from "@kuizzer/ui/components/label"
import { Textarea } from "@kuizzer/ui/components/textarea"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@kuizzer/ui/components/tooltip"
import {
  Edit3,
  CheckCircle2,
  HelpCircle,
  LayoutGrid,
  Plus,
  Trash2,
  Image as ImageIcon,
  ArrowUpDown,
  Sparkles,
  AlertTriangle,
  PanelRightClose,
} from "lucide-react"
import type { VideoProps, QuizRoundProps, ClueItemProps, LayoutType } from "@kuizzer/video-engine/types"

interface QuizRoundEditorProps {
  videoProps: VideoProps
  onChange: (updatedProps: VideoProps) => void
  onCollapse?: () => void
}

const LAYOUT_OPTIONS: { id: LayoutType; label: string }[] = [
  { id: "sequential-clues", label: "Sequential 3-Clues" },
  { id: "four-pics-grid", label: "4-Pics 1-Word Grid" },
  { id: "zoom-blur", label: "Zoom & Blur Uncover" },
  { id: "trivia-card", label: "Trivia Card Show" },
]

const QUICK_IMAGE_PRESETS = [
  { label: "Landmark", url: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&auto=format&fit=crop&q=80" },
  { label: "Nature", url: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80" },
  { label: "Wildlife", url: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80" },
  { label: "Cinema", url: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&auto=format&fit=crop&q=80" },
]

export const QuizRoundEditor: React.FC<QuizRoundEditorProps> = ({
  videoProps,
  onChange,
  onCollapse,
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

  const handleSwapClues = (idx1: number, idx2: number) => {
    if (idx2 < 0 || idx2 >= currentRound.clues.length) return
    const updatedClues = [...currentRound.clues]
    const temp = updatedClues[idx1]
    updatedClues[idx1] = { ...updatedClues[idx2], clueNumber: idx1 + 1 }
    updatedClues[idx2] = { ...temp, clueNumber: idx2 + 1 }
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

  // Add a new round
  const handleAddRound = () => {
    const newRoundNum = videoProps.rounds.length + 1
    const newRound: QuizRoundProps = {
      roundNumber: newRoundNum,
      totalRounds: newRoundNum,
      questionText: `Guess the item from these 3 clues! (#${newRoundNum})`,
      categoryBadge: currentRound.categoryBadge || "Trivia",
      layoutType: currentRound.layoutType || "sequential-clues",
      durationInFrames: 330,
      clues: [
        {
          id: `clue-${newRoundNum}-1`,
          clueNumber: 1,
          text: "Primary distinctive physical characteristic",
          imageUrl: QUICK_IMAGE_PRESETS[0].url,
          appearFrameOffset: 30,
        },
        {
          id: `clue-${newRoundNum}-2`,
          clueNumber: 2,
          text: "Found naturally in various habitats around the world",
          imageUrl: QUICK_IMAGE_PRESETS[1].url,
          appearFrameOffset: 80,
        },
        {
          id: `clue-${newRoundNum}-3`,
          clueNumber: 3,
          text: "Famous representation in literature and culture",
          imageUrl: QUICK_IMAGE_PRESETS[2].url,
          appearFrameOffset: 130,
        },
      ],
      countdown: {
        durationInSeconds: 5,
        startFrameOffset: 180,
      },
      answer: {
        title: `Answer #${newRoundNum}`,
        explanation: "Fascinating discovery and rich historical context!",
        imageUrl: QUICK_IMAGE_PRESETS[0].url,
        revealFrameOffset: 330,
      },
    }

    const updatedRounds = [...videoProps.rounds, newRound].map((r, i) => ({
      ...r,
      roundNumber: i + 1,
      totalRounds: videoProps.rounds.length + 1,
    }))

    onChange({
      ...videoProps,
      rounds: updatedRounds,
    })
    setActiveRoundIndex(updatedRounds.length - 1)
  }

  // Delete current round (if > 1)
  const handleDeleteRound = () => {
    if (videoProps.rounds.length <= 1) return
    const updatedRounds = videoProps.rounds
      .filter((_, idx) => idx !== activeRoundIndex)
      .map((r, i) => ({
        ...r,
        roundNumber: i + 1,
        totalRounds: videoProps.rounds.length - 1,
      }))

    onChange({
      ...videoProps,
      rounds: updatedRounds,
    })
    setActiveRoundIndex(Math.max(0, activeRoundIndex - 1))
  }

  return (
    <Card className="flex flex-col h-full overflow-hidden border-border/50 bg-card/60 backdrop-blur-xl p-4 sm:p-5 shadow-2xl">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-border/40 mb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">
            <Edit3 className="size-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold tracking-tight">Round Customizer</h3>
            <p className="text-[11px] text-muted-foreground">Storyboard & visual fine-tuning</p>
          </div>
        </div>

        {/* Round Switcher & Add Button */}
        <div className="flex items-center gap-1.5">
          <div role="tablist" aria-label="Quiz Rounds" className="flex items-center gap-1">
            {videoProps.rounds.map((r, idx) => (
              <button
                type="button"
                role="tab"
                key={r.roundNumber}
                aria-selected={activeRoundIndex === idx}
                onClick={() => setActiveRoundIndex(idx)}
                className={`size-7 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeRoundIndex === idx
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "bg-muted/40 text-muted-foreground hover:bg-muted"
                }`}
              >
                R{r.roundNumber}
              </button>
            ))}
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={handleAddRound}
            title="Add new round"
            className="size-7 p-0 rounded-lg border-border/60 hover:bg-muted cursor-pointer"
          >
            <Plus className="size-3.5 text-primary" />
          </Button>

          {videoProps.rounds.length > 1 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDeleteRound}
              title="Delete this round"
              className="size-7 p-0 rounded-lg text-destructive hover:bg-destructive/10 cursor-pointer"
            >
              <Trash2 className="size-3.5" />
            </Button>
          )}

          {onCollapse && (
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={onCollapse}
                    aria-label="Collapse Round Customizer sidebar (])"
                    className="size-7 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors ml-1 cursor-pointer"
                  >
                    <PanelRightClose className="size-4" />
                  </Button>
                }
              />
              <TooltipContent side="left">
                <span>Collapse sidebar (<kbd className="font-mono text-[10px]">{"]"}</kbd>)</span>
              </TooltipContent>
            </Tooltip>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-4 flex-1 overflow-y-auto pr-1">
        {/* Layout Template Switcher for this round */}
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
            <LayoutGrid className="size-3.5 text-primary" /> Visual Template for Round {currentRound.roundNumber}
          </Label>
          <div className="grid grid-cols-2 gap-1.5">
            {LAYOUT_OPTIONS.map((opt) => (
              <button
                type="button"
                key={opt.id}
                onClick={() => handleLayoutChange(opt.id)}
                className={`px-2 py-1.5 rounded-lg border text-[11px] font-semibold text-left transition-all cursor-pointer ${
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
          <div className="flex items-center justify-between">
            <Label htmlFor="question-input" className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
              <HelpCircle className="size-3.5 text-primary" /> Question / Prompt
            </Label>
            <span className={`text-[10px] ${currentRound.questionText.length > 60 ? "text-amber-500 font-semibold" : "text-muted-foreground"}`}>
              {currentRound.questionText.length}/70 chars
            </span>
          </div>
          <Input
            id="question-input"
            value={currentRound.questionText}
            onChange={(e) => handleQuestionTextChange(e.target.value)}
            className="text-xs h-8.5 bg-background/50"
          />
          {currentRound.questionText.length > 65 && (
            <p className="text-[10px] text-amber-500 flex items-center gap-1">
              <AlertTriangle className="size-3" /> Text may wrap closely near video margin boundaries
            </p>
          )}
        </div>

        {/* Clues Section */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Clues & Visuals ({currentRound.clues.length})
            </Label>
            <span className="text-[10px] text-muted-foreground">
              Duration: {Math.round(currentRound.durationInFrames / 30)}s ({currentRound.durationInFrames}f)
            </span>
          </div>

          <div className="space-y-3">
            {currentRound.clues.map((clue, idx) => {
              const appearSeconds = (clue.appearFrameOffset / 30).toFixed(1)
              return (
                <div
                  key={clue.id || idx}
                  className="p-3 rounded-xl bg-muted/20 border border-border/40 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <Badge variant="outline" className="text-[10px] font-mono font-bold bg-background/60">
                        Clue #{clue.clueNumber}
                      </Badge>
                      <span className="text-[10px] font-mono text-muted-foreground">
                        Reveals at {appearSeconds}s (+{clue.appearFrameOffset}f)
                      </span>
                    </div>

                    {/* Swap clues up/down */}
                    <div className="flex items-center gap-1">
                      {idx > 0 && (
                        <button
                          type="button"
                          onClick={() => handleSwapClues(idx, idx - 1)}
                          title="Move Clue Up"
                          className="text-[10px] text-muted-foreground hover:text-foreground px-1.5 py-0.5 rounded bg-muted/50 hover:bg-muted cursor-pointer"
                        >
                          ↑
                        </button>
                      )}
                      {idx < currentRound.clues.length - 1 && (
                        <button
                          type="button"
                          onClick={() => handleSwapClues(idx, idx + 1)}
                          title="Move Clue Down"
                          className="text-[10px] text-muted-foreground hover:text-foreground px-1.5 py-0.5 rounded bg-muted/50 hover:bg-muted cursor-pointer"
                        >
                          ↓
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <Input
                      placeholder="Clue hint text..."
                      value={clue.text}
                      onChange={(e) => handleClueChange(idx, "text", e.target.value)}
                      className="text-xs h-8 bg-background/60"
                    />
                  </div>

                  {/* Interactive Media Thumbnail & Presets */}
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <div className="size-11 rounded-lg border border-border/60 bg-muted/30 flex items-center justify-center flex-shrink-0 overflow-hidden relative">
                        {clue.imageUrl ? (
                          <img
                            src={clue.imageUrl}
                            alt={`Clue ${idx + 1}`}
                            className="size-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLElement).style.display = "none"
                            }}
                          />
                        ) : (
                          <ImageIcon className="size-4 text-muted-foreground/50" />
                        )}
                      </div>

                      <div className="flex-1 space-y-1">
                        <Input
                          placeholder="Paste image URL or select preset..."
                          value={clue.imageUrl}
                          onChange={(e) => handleClueChange(idx, "imageUrl", e.target.value)}
                          className="text-[11px] h-7 bg-background/60 font-mono"
                        />
                        <div className="flex items-center gap-1">
                          <span className="text-[9px] text-muted-foreground">Presets:</span>
                          {QUICK_IMAGE_PRESETS.map((preset) => (
                            <button
                              type="button"
                              key={preset.label}
                              onClick={() => handleClueChange(idx, "imageUrl", preset.url)}
                              className="text-[9px] px-1.5 py-0.5 rounded bg-muted/60 hover:bg-primary/20 hover:text-primary transition-colors text-muted-foreground cursor-pointer"
                            >
                              {preset.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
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
              <Label className="text-[11px] text-muted-foreground">Answer Image Visual</Label>
              <div className="flex items-center gap-2">
                <div className="size-10 rounded-lg border border-emerald-500/40 bg-muted/30 flex items-center justify-center flex-shrink-0 overflow-hidden">
                  {currentRound.answer.imageUrl ? (
                    <img
                      src={currentRound.answer.imageUrl}
                      alt="Answer"
                      className="size-full object-cover"
                    />
                  ) : (
                    <ImageIcon className="size-4 text-muted-foreground/50" />
                  )}
                </div>
                <Input
                  value={currentRound.answer.imageUrl}
                  onChange={(e) =>
                    handleAnswerChange("imageUrl", e.target.value)
                  }
                  placeholder="Answer image URL..."
                  className="text-[11px] h-7 bg-background/70 flex-1 font-mono"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}

