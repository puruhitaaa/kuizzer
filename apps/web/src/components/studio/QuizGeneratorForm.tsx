import React, { useState } from "react"
import { Badge } from "@kuizzer/ui/components/badge"
import { Button } from "@kuizzer/ui/components/button"
import { Card } from "@kuizzer/ui/components/card"
import { Input } from "@kuizzer/ui/components/input"
import { Label } from "@kuizzer/ui/components/label"
import { Slider } from "@kuizzer/ui/components/slider"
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
} from "lucide-react"
import type { QuizGeneratePayload } from "../../types/api"

interface QuizGeneratorFormProps {
  onGenerate: (payload: QuizGeneratePayload) => Promise<void>
  isGenerating: boolean
  generationStep: string
  aspectRatio: "9:16" | "16:9"
}

const CATEGORIES = [
  {
    id: "Geography & Landmarks",
    label: "Geography & Flags",
    icon: Compass,
    color: "from-blue-500 to-cyan-500",
    example: "Guess the country by landmarks & flag colors",
  },
  {
    id: "Animals & Nature",
    label: "Animals & Wildlife",
    icon: PawPrint,
    color: "from-emerald-500 to-green-500",
    example: "Guess the animal by extreme closeups & habitat",
  },
  {
    id: "Movies & Cinema",
    label: "Movies & Stills",
    icon: Film,
    color: "from-amber-500 to-orange-500",
    example: "Guess the movie by iconic items & scenes",
  },
  {
    id: "Logos & Brands",
    label: "Logos & Brands",
    icon: ShieldCheck,
    color: "from-purple-500 to-indigo-500",
    example: "Guess the company from partial logo clues",
  },
  {
    id: "Pop Culture & Gaming",
    label: "Gaming & Anime",
    icon: Gamepad2,
    color: "from-pink-500 to-rose-500",
    example: "Guess the video game or anime character",
  },
  {
    id: "General Trivia",
    label: "General Knowledge",
    icon: BrainCircuit,
    color: "from-violet-500 to-fuchsia-500",
    example: "Science, inventions, and world history trivia",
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
  { id: "en-US-ChristopherNeural", label: "Christopher (US Male - Energetic)" },
  { id: "en-US-JennyNeural", label: "Jenny (US Female - Natural)" },
  { id: "en-GB-RyanNeural", label: "Ryan (UK Male - Authoritative)" },
  { id: "en-AU-NatashaNeural", label: "Natasha (AU Female - Friendly)" },
]

export const QuizGeneratorForm: React.FC<QuizGeneratorFormProps> = ({
  onGenerate,
  isGenerating,
  generationStep,
  aspectRatio,
}) => {
  const [selectedCategory, setSelectedCategory] = useState(CATEGORIES[0].id)
  const [selectedLayout, setSelectedLayout] = useState<
    "sequential-clues" | "four-pics-grid" | "zoom-blur" | "trivia-card"
  >("sequential-clues")
  const [customTopic, setCustomTopic] = useState("")
  const [roundCount, setRoundCount] = useState(3)
  const [countdownSeconds, setCountdownSeconds] = useState(5)
  const [voiceId, setVoiceId] = useState(VOICES[0].id)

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
    <Card className="flex flex-col h-full overflow-hidden border-border/50 bg-card/60 backdrop-blur-xl p-5 shadow-2xl">
      <div className="flex items-center justify-between pb-3 border-b border-border/40 mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-gradient-to-tr from-primary/20 to-primary/40 text-primary">
            <Sparkles className="size-5" />
          </div>
          <div>
            <h2 className="text-base font-bold tracking-tight">AI Quiz Studio</h2>
            <p className="text-xs text-muted-foreground">Configure & synthesize multi-clue video quizzes</p>
          </div>
        </div>
        <Badge variant="secondary" className="px-2.5 py-0.5 text-xs font-semibold">
          {aspectRatio}
        </Badge>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5 flex-1 overflow-y-auto pr-1">
        {/* Categories Selection */}
        <div className="space-y-2">
          <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Quiz Theme & Category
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
                  className={`flex flex-col items-start p-2.5 rounded-xl border text-left transition-all ${
                    isSelected
                      ? "border-primary bg-primary/10 shadow-sm ring-1 ring-primary/30"
                      : "border-border/40 bg-muted/20 hover:bg-muted/40 hover:border-border/80"
                  }`}
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <div className={`p-1 rounded-md bg-gradient-to-br ${cat.color} text-white`}>
                      <Icon className="size-3.5" />
                    </div>
                    <span className="text-xs font-semibold">{cat.label}</span>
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
            Video Layout Template ({LAYOUT_TEMPLATES.length} Styles)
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
                  className={`flex flex-col items-start p-2.5 rounded-xl border text-left transition-all ${
                    isSelected
                      ? "border-primary bg-primary/15 shadow-sm ring-1 ring-primary/40 font-semibold"
                      : "border-border/40 bg-muted/20 hover:bg-muted/40"
                  }`}
                >
                  <div className="flex items-center gap-1.5 mb-1 text-primary">
                    <Icon className="size-3.5" />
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
            Custom Topic / Sub-Theme (Optional)
          </Label>
          <Input
            id="custom-topic"
            placeholder="e.g. European capital cities, 90s animation, Marvel heroes"
            value={customTopic}
            onChange={(e) => setCustomTopic(e.target.value)}
            className="h-9 text-xs bg-background/50"
          />
        </div>

        {/* Round Count Slider */}
        <div className="space-y-2 rounded-xl bg-muted/20 p-3 border border-border/30">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <Layers className="size-3.5 text-primary" /> Questions per Video:
            </span>
            <Badge variant="outline" className="font-mono text-primary font-bold">
              {roundCount} Rounds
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

        {/* Countdown Duration Slider */}
        <div className="space-y-2 rounded-xl bg-muted/20 p-3 border border-border/30">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <Clock className="size-3.5 text-amber-500" /> Countdown Timer:
            </span>
            <Badge variant="outline" className="font-mono text-amber-500 font-bold">
              {countdownSeconds} Seconds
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

        {/* Voiceover Accent Selection */}
        <div className="space-y-2">
          <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
            <Mic className="size-3.5 text-primary" /> Neural Voiceover
          </Label>
          <div className="grid grid-cols-1 gap-1.5">
            {VOICES.map((v) => (
              <button
                type="button"
                key={v.id}
                onClick={() => setVoiceId(v.id)}
                className={`flex items-center justify-between px-3 py-2 rounded-lg border text-xs text-left transition-all ${
                  voiceId === v.id
                    ? "border-primary bg-primary/10 font-medium text-foreground ring-1 ring-primary/20"
                    : "border-border/30 bg-muted/10 text-muted-foreground hover:bg-muted/30"
                }`}
              >
                <span>{v.label}</span>
                {voiceId === v.id && (
                  <Badge variant="success" className="text-[10px] px-1.5 py-0 h-4">
                    Active
                  </Badge>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Submit Generate Button */}
        <div className="pt-2 mt-auto">
          <Button
            type="submit"
            disabled={isGenerating}
            className="w-full h-11 bg-gradient-to-r from-primary via-indigo-500 to-purple-600 hover:opacity-90 font-bold shadow-lg shadow-primary/25 rounded-xl gap-2 text-sm text-white"
          >
            {isGenerating ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                <span>{generationStep || "Synthesizing Quiz..."}</span>
              </>
            ) : (
              <>
                <Sparkles className="size-4" />
                <span>Generate Video Quiz with AI</span>
              </>
            )}
          </Button>
        </div>
      </form>
    </Card>
  )
}
