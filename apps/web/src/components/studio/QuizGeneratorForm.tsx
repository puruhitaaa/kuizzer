import React, { useState } from "react"
import { Badge } from "@kuizzer/ui/components/badge"
import { Button } from "@kuizzer/ui/components/button"
import { Card } from "@kuizzer/ui/components/card"
import { Input } from "@kuizzer/ui/components/input"
import { Label } from "@kuizzer/ui/components/label"
import { Slider } from "@kuizzer/ui/components/slider"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@kuizzer/ui/components/tooltip"
import {
  Sparkles,
  Layers,
  Clock,
  Mic,
  Compass,
  Film,
  PawPrint,
  ShieldCheck,
  BrainCircuit,
  Gamepad2,
  Loader2,
  LayoutGrid,
  ListOrdered,
  ScanEye,
  CreditCard,
  ChevronDown,
  ChevronUp,
  Settings2,
  PanelLeftClose,
} from "lucide-react"
import type { QuizGeneratePayload } from "../../types/api"

interface QuizGeneratorFormProps {
  onGenerate: (payload: QuizGeneratePayload) => Promise<void>
  isGenerating: boolean
  generationStep: string
  aspectRatio: "9:16" | "16:9"
  onCollapse?: () => void
}

const CATEGORIES = [
  {
    id: "Geography & Landmarks",
    label: "Geography & Flags",
    icon: Compass,
    example: "Guess country by landmark & flag",
  },
  {
    id: "Animals & Nature",
    label: "Animals & Wildlife",
    icon: PawPrint,
    example: "Guess animal by closeup & habitat",
  },
  {
    id: "Movies & Cinema",
    label: "Movies & Stills",
    icon: Film,
    example: "Guess movie by iconic props & scenes",
  },
  {
    id: "Logos & Brands",
    label: "Logos & Brands",
    icon: ShieldCheck,
    example: "Guess brand from partial silhouette",
  },
  {
    id: "Pop Culture & Gaming",
    label: "Gaming & Anime",
    icon: Gamepad2,
    example: "Guess character or gaming world",
  },
  {
    id: "General Trivia",
    label: "General Knowledge",
    icon: BrainCircuit,
    example: "Inventions, science, and world history",
  },
]

const LAYOUT_TEMPLATES = [
  {
    id: "sequential-clues" as const,
    label: "Sequential Clues",
    description: "Staggered 3-card progressive reveal",
    icon: ListOrdered,
  },
  {
    id: "four-pics-grid" as const,
    label: "4 Pics 1 Word",
    description: "2x2 grid with pop-in picture clues",
    icon: LayoutGrid,
  },
  {
    id: "zoom-blur" as const,
    label: "Zoom & Blur Reveal",
    description: "Image zooms out and unblurs over time",
    icon: ScanEye,
  },
  {
    id: "trivia-card" as const,
    label: "Trivia Show Card",
    description: "Featured visual with stack options",
    icon: CreditCard,
  },
]

const VOICES = [
  { id: "en-US-ChristopherNeural", label: "Christopher (US Energetic)" },
  { id: "en-US-JennyNeural", label: "Jenny (US Natural)" },
  { id: "en-GB-RyanNeural", label: "Ryan (UK Authoritative)" },
  { id: "en-AU-NatashaNeural", label: "Natasha (AU Friendly)" },
]

export const QuizGeneratorForm: React.FC<QuizGeneratorFormProps> = ({
  onGenerate,
  isGenerating,
  generationStep,
  aspectRatio,
  onCollapse,
}) => {
  const [selectedCategory, setSelectedCategory] = useState(CATEGORIES[0].id)
  const [selectedLayout, setSelectedLayout] = useState<
    "sequential-clues" | "four-pics-grid" | "zoom-blur" | "trivia-card"
  >("sequential-clues")
  const [customTopic, setCustomTopic] = useState("")
  const [roundCount, setRoundCount] = useState(3)
  const [countdownSeconds, setCountdownSeconds] = useState(5)
  const [voiceId, setVoiceId] = useState(VOICES[0].id)
  const [showAdvanced, setShowAdvanced] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onGenerate({
      category: selectedCategory,
      topic: customTopic.trim() || undefined,
      roundCount,
      aspectRatio,
      voiceId,
      countdownSeconds,
      layoutType: selectedLayout,
    })
  }

  return (
    <Card className="flex flex-col h-full min-h-0 overflow-hidden border-border/50 bg-card/60 backdrop-blur-xl p-4 sm:p-5 shadow-2xl">
      {/* Studio Header (Pinned) */}
      <div className="flex-shrink-0 flex items-center justify-between pb-3 border-b border-border/40 mb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-primary/10 text-primary border border-primary/20">
            <Sparkles className="size-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold tracking-tight">AI Quiz Studio</h2>
            <p className="text-[11px] text-muted-foreground">Synthesize multi-clue video quizzes</p>
          </div>
        </div>

        {onCollapse && (
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={onCollapse}
                  aria-label="Collapse Generator sidebar ([)"
                  className="size-7 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors cursor-pointer"
                >
                  <PanelLeftClose className="size-4" />
                </Button>
              }
            />
            <TooltipContent side="bottom">
              <span>Collapse sidebar (<kbd className="font-mono text-[10px]">[</kbd>)</span>
            </TooltipContent>
          </Tooltip>
        )}
      </div>

      {/* Scrollable Form Body */}
      <form
        id="quiz-generator-form"
        onSubmit={handleSubmit}
        className="flex-1 min-h-0 overflow-y-auto space-y-4 pr-1.5 pb-2"
      >
        {/* Categories Selection */}
        <div className="space-y-2">
          <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            1. Quiz Theme & Category
          </Label>
          <div className="grid grid-cols-2 gap-2">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon
              const isSelected = selectedCategory === cat.id
              return (
                <button
                  type="button"
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex flex-col items-start p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? "border-primary bg-primary/10 shadow-xs ring-1 ring-primary/30"
                      : "border-border/40 bg-muted/20 hover:bg-muted/40 hover:border-border/70"
                  }`}
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <div className={`p-1 rounded-md ${isSelected ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                      <Icon className="size-3.5" />
                    </div>
                    <span className={`text-xs font-semibold ${isSelected ? "text-foreground" : "text-muted-foreground"}`}>{cat.label}</span>
                  </div>
                  <span className="text-[10px] text-muted-foreground line-clamp-1">{cat.example}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Video Layout Template Selection */}
        <div className="space-y-2">
          <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            2. Visual Template
          </Label>
          <div className="grid grid-cols-2 gap-2">
            {LAYOUT_TEMPLATES.map((layout) => {
              const Icon = layout.icon
              const isSelected = selectedLayout === layout.id
              return (
                <button
                  type="button"
                  key={layout.id}
                  onClick={() => setSelectedLayout(layout.id)}
                  className={`flex flex-col items-start p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? "border-primary bg-primary/10 shadow-xs ring-1 ring-primary/30 font-semibold"
                      : "border-border/40 bg-muted/20 hover:bg-muted/40"
                  }`}
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <Icon className={`size-3.5 ${isSelected ? "text-primary" : "text-muted-foreground"}`} />
                    <span className="text-xs font-bold text-foreground">{layout.label}</span>
                  </div>
                  <span className="text-[10px] text-muted-foreground line-clamp-1">
                    {layout.description}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Custom Topic Prompt */}
        <div className="space-y-1.5">
          <Label htmlFor="custom-topic" className="text-xs font-semibold text-muted-foreground">
            3. Custom Topic Prompt (Optional)
          </Label>
          <Input
            id="custom-topic"
            placeholder="e.g. European capital cities, 90s animation, Marvel heroes"
            value={customTopic}
            onChange={(e) => setCustomTopic(e.target.value)}
            className="h-8.5 text-xs bg-background/50"
          />
        </div>

        {/* Round Count Slider */}
        <div className="space-y-2 rounded-xl bg-muted/20 p-3 border border-border/30">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <Layers className="size-3.5 text-primary" /> Questions / Rounds:
            </span>
            <Badge variant="outline" className="font-mono text-primary font-bold">
              {roundCount} {roundCount === 1 ? "Round" : "Rounds"}
            </Badge>
          </div>
          <Slider
            min={1}
            max={6}
            step={1}
            value={roundCount}
            onValueChange={setRoundCount}
          />
        </div>

        {/* Progressive Disclosure: Advanced Settings (Timing & Voice) */}
        <div className="border border-border/30 rounded-xl overflow-hidden bg-muted/10">
          <button
            type="button"
            onClick={() => setShowAdvanced((prev) => !prev)}
            className="w-full flex items-center justify-between p-2.5 text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-1.5">
              <Settings2 className="size-3.5 text-primary" />
              Advanced Settings (Voice & Timing)
            </span>
            {showAdvanced ? <ChevronUp className="size-3.5" /> : <ChevronDown className="size-3.5" />}
          </button>

          {showAdvanced && (
            <div className="p-3 border-t border-border/30 space-y-3.5 bg-muted/20">
              {/* Countdown Duration Slider */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <Clock className="size-3.5 text-amber-500" /> Clue Countdown Timer:
                  </span>
                  <Badge variant="outline" className="font-mono text-amber-500 font-bold">
                    {countdownSeconds}s
                  </Badge>
                </div>
                <Slider
                  min={3}
                  max={8}
                  step={1}
                  value={countdownSeconds}
                  onValueChange={setCountdownSeconds}
                />
              </div>

              {/* Voiceover Selection in 2-Col Grid */}
              <div className="space-y-1.5">
                <Label className="text-[11px] font-semibold text-muted-foreground flex items-center gap-1.5">
                  <Mic className="size-3.5 text-primary" /> Neural Voiceover Style
                </Label>
                <div className="grid grid-cols-2 gap-1.5">
                  {VOICES.map((v) => (
                    <button
                      type="button"
                      key={v.id}
                      onClick={() => setVoiceId(v.id)}
                      className={`flex flex-col items-start p-2 rounded-lg border text-[11px] text-left transition-all cursor-pointer ${
                        voiceId === v.id
                          ? "border-primary bg-primary/10 font-semibold text-foreground ring-1 ring-primary/20"
                          : "border-border/30 bg-muted/10 text-muted-foreground hover:bg-muted/30"
                      }`}
                    >
                      <span className="line-clamp-1">{v.label.split(" (")[0]}</span>
                      <span className="text-[9px] text-muted-foreground line-clamp-1">
                        ({v.label.split(" (")[1]?.replace(")", "") || "Natural"}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </form>

      {/* Pinned Action Footer */}
      <div className="flex-shrink-0 pt-3 border-t border-border/40 mt-1">
        <Button
          type="submit"
          form="quiz-generator-form"
          disabled={isGenerating}
          className="w-full h-10 font-bold rounded-xl gap-2 text-xs sm:text-sm bg-primary text-primary-foreground hover:opacity-95 shadow-md shadow-primary/20 cursor-pointer"
        >
          {isGenerating ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              <span>{generationStep || "Synthesizing Quiz..."}</span>
            </>
          ) : (
            <>
              <Sparkles className="size-4" />
              <span>Generate Video Quiz</span>
            </>
          )}
        </Button>
      </div>
    </Card>
  )
}
