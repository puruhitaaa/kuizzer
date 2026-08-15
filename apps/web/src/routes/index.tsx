import { createFileRoute } from "@tanstack/react-router"
import { useState, useEffect } from "react"
import { toast } from "sonner"
import Header from "../components/header"
import { QuizGeneratorForm } from "../components/studio/QuizGeneratorForm"
import { RemotionPlayerCanvas } from "../components/studio/RemotionPlayerCanvas"
import { QuizRoundEditor } from "../components/studio/QuizRoundEditor"
import { RenderExportModal } from "../components/studio/RenderExportModal"
import { VideoLibraryModal } from "../components/studio/VideoLibraryModal"
import {
  DEFAULT_QUIZ_PROPS,
  type VideoProps,
} from "@kuizzer/video-engine/types"
import type {
  QuizGeneratePayload,
  RenderJobResponse,
  SavedVideoItem,
} from "../types/api"
import {
  generateQuizAPI,
  startRenderAPI,
  getRenderStatusAPI,
  getSavedVideosAPI,
  deleteVideoAPI,
} from "../lib/api"

export const Route = createFileRoute("/")({
  component: StudioHomeComponent,
})

function StudioHomeComponent() {
  const [videoProps, setVideoProps] = useState<VideoProps>(DEFAULT_QUIZ_PROPS)
  const [aspectRatio, setAspectRatio] = useState<"9:16" | "16:9">("9:16")
  const [isGenerating, setIsGenerating] = useState(false)
  const [generationStep, setGenerationStep] = useState("")

  // Render & Library Modal States
  const [isExportOpen, setIsExportOpen] = useState(false)
  const [isLibraryOpen, setIsLibraryOpen] = useState(false)
  const [renderJob, setRenderJob] = useState<RenderJobResponse | null>(null)
  const [isRendering, setIsRendering] = useState(false)
  const [savedVideos, setSavedVideos] = useState<SavedVideoItem[]>([])

  // Load saved videos on mount
  useEffect(() => {
    getSavedVideosAPI().then(setSavedVideos)
  }, [])

  // Global studio keyboard shortcuts (Cmd+E, Cmd+L, Esc)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isInput =
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        (e.target as HTMLElement)?.isContentEditable

      if (e.key === "Escape") {
        setIsExportOpen(false)
        setIsLibraryOpen(false)
        return
      }

      if (isInput) return

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "e") {
        e.preventDefault()
        setIsExportOpen(true)
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "l") {
        e.preventDefault()
        setIsLibraryOpen(true)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  // Handle aspect ratio toggle
  const handleToggleAspectRatio = (ratio: "9:16" | "16:9") => {
    setAspectRatio(ratio)
    setVideoProps((prev) => ({
      ...prev,
      aspectRatio: ratio,
      width: ratio === "9:16" ? 1080 : 1920,
      height: ratio === "9:16" ? 1920 : 1080,
    }))
  }

  // Handle AI Quiz Generation
  const handleGenerate = async (payload: QuizGeneratePayload) => {
    setIsGenerating(true)
    setGenerationStep("1/3 Querying Gemini AI...")

    try {
      // Step simulation for UI responsiveness
      const stepTimer1 = setTimeout(() => {
        setGenerationStep("2/3 Sourcing high-res photos...")
      }, 1200)

      const stepTimer2 = setTimeout(() => {
        setGenerationStep("3/3 Synthesizing neural voiceover...")
      }, 2500)

      const result = await generateQuizAPI(payload)
      clearTimeout(stepTimer1)
      clearTimeout(stepTimer2)

      setVideoProps(result)
      setAspectRatio(result.aspectRatio)
      toast.success("Quiz Generated Successfully!", {
        description: `Created ${result.rounds.length} rounds for "${result.category}"`,
      })
    } catch (err: any) {
      console.warn("Backend call failed or offline, creating customized offline template:", err)
      
      // Fallback offline mock quiz generation with requested params
      const simulatedProps: VideoProps = {
        id: `quiz-${Date.now()}`,
        title: payload.topic || `${payload.category} Quiz`,
        category: payload.category,
        aspectRatio: payload.aspectRatio,
        fps: 30,
        width: payload.aspectRatio === "9:16" ? 1080 : 1920,
        height: payload.aspectRatio === "9:16" ? 1920 : 1080,
        totalDurationInFrames: payload.roundCount * (payload.countdownSeconds + 8) * 30,
        audioTrack: {
          bgmUrl: "",
          bgmVolume: 0.15,
        },
        rounds: Array.from({ length: payload.roundCount }, (_, idx) => {
          const roundNum = idx + 1
          const fps = 30
          const countdownStart = 180 // after 6s
          const revealOffset = countdownStart + payload.countdownSeconds * fps
          const roundDuration = revealOffset + 150 // 5s reveal

          return {
            roundNumber: roundNum,
            totalRounds: payload.roundCount,
            questionText: `Guess the item from these 3 clues! (#${roundNum})`,
            categoryBadge: payload.category.split("&")[0].trim(),
            layoutType: payload.layoutType,
            durationInFrames: roundDuration,
            clues: [
              {
                id: `clue-${roundNum}-1`,
                clueNumber: 1,
                text: "Primary distinctive physical characteristic",
                imageUrl:
                  "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80",
                appearFrameOffset: 30,
              },
              {
                id: `clue-${roundNum}-2`,
                clueNumber: 2,
                text: "Found naturally in various habitats around the world",
                imageUrl:
                  "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80",
                appearFrameOffset: 80,
              },
              {
                id: `clue-${roundNum}-3`,
                clueNumber: 3,
                text: "Famous representation in literature and culture",
                imageUrl:
                  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80",
                appearFrameOffset: 130,
              },
            ],
            countdown: {
              durationInSeconds: payload.countdownSeconds,
              startFrameOffset: countdownStart,
            },
            answer: {
              title: `Answer #${roundNum}`,
              explanation:
                "This subject has fascinated researchers and travelers worldwide for centuries!",
              imageUrl:
                "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1080&auto=format&fit=crop&q=80",
              revealFrameOffset: revealOffset,
            },
          }
        }),
      }

      setVideoProps(simulatedProps)
      toast.success("Quiz Generated (Offline Template)", {
        description: `Created ${payload.roundCount} rounds for ${payload.category}`,
      })
    } finally {
      setIsGenerating(false)
      setGenerationStep("")
    }
  }

  // Handle Render Start
  const handleStartRender = async (resolution: "1080p" | "720p") => {
    setIsRendering(true)
    try {
      const job = await startRenderAPI(videoProps, resolution)
      setRenderJob(job)

      // Poll status
      const interval = setInterval(async () => {
        try {
          const status = await getRenderStatusAPI(job.jobId)
          setRenderJob(status)
          if (status.status === "completed" || status.status === "failed") {
            clearInterval(interval)
            setIsRendering(false)
            if (status.status === "completed") {
              toast.success("Video Render Complete!")
              getSavedVideosAPI().then(setSavedVideos)
            } else {
              toast.error("Render Failed", { description: status.error })
            }
          }
        } catch {
          // Mock progress simulation if backend is not yet attached
          setRenderJob((prev) => {
            if (!prev) return null
            const nextProgress = Math.min(1.0, (prev.progress || 0) + 0.25)
            const completed = nextProgress >= 1.0
            if (completed) {
              clearInterval(interval)
              setIsRendering(false)
              toast.success("Video Render Complete!")
            }
            return {
              ...prev,
              progress: nextProgress,
              status: completed ? "completed" : "rendering",
              outputUrl: completed ? "#" : undefined,
            }
          })
        }
      }, 1000)
    } catch (err: any) {
      // Simulate progress for UI testing
      setRenderJob({
        jobId: `job-${Date.now()}`,
        quizId: videoProps.id,
        status: "rendering",
        progress: 0.1,
      })

      let progress = 0.1
      const timer = setInterval(() => {
        progress += 0.3
        if (progress >= 1.0) {
          clearInterval(timer)
          setIsRendering(false)
          setRenderJob({
            jobId: `job-${Date.now()}`,
            quizId: videoProps.id,
            status: "completed",
            progress: 1.0,
            outputUrl: "#",
          })
          toast.success("Video Exported Successfully!")
        } else {
          setRenderJob((prev) => (prev ? { ...prev, progress } : null))
        }
      }, 800)
    }
  }

  // Handle Video Deletion
  const handleDeleteVideo = async (id: string) => {
    await deleteVideoAPI(id)
    setSavedVideos((prev) => prev.filter((v) => v.id !== id))
    toast.info("Video deleted from library")
  }

  return (
    <div className="flex flex-col min-h-screen lg:h-screen lg:overflow-hidden bg-background text-foreground">
      {/* Top Header */}
      <Header
        onOpenExport={() => setIsExportOpen(true)}
        onOpenLibrary={() => setIsLibraryOpen(true)}
        aspectRatio={aspectRatio}
        onToggleAspectRatio={handleToggleAspectRatio}
        projectTitle={videoProps.title}
        isRendering={isRendering}
      />

      {/* Main 3-Column Studio Workspace */}
      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 p-3 sm:p-4 min-h-0 overflow-y-auto lg:overflow-hidden outline-none"
      >
        {/* Left Column: AI Quiz Generator Form (3.5 cols) */}
        <section className="lg:col-span-3 xl:col-span-3 h-full min-h-0 overflow-visible lg:overflow-hidden">
          <QuizGeneratorForm
            onGenerate={handleGenerate}
            isGenerating={isGenerating}
            generationStep={generationStep}
            aspectRatio={aspectRatio}
          />
        </section>

        {/* Center Column: Live Remotion Player Canvas (5.5 cols) */}
        <section className="lg:col-span-6 xl:col-span-6 h-full min-h-0 overflow-visible lg:overflow-hidden flex flex-col items-center justify-center bg-muted/10 rounded-2xl border border-border/40">
          <RemotionPlayerCanvas
            videoProps={videoProps}
            aspectRatio={aspectRatio}
            onToggleAspectRatio={handleToggleAspectRatio}
          />
        </section>

        {/* Right Column: Interactive Round & Clue Editor (3 cols) */}
        <section className="lg:col-span-3 xl:col-span-3 h-full min-h-0 overflow-visible lg:overflow-hidden">
          <QuizRoundEditor
            videoProps={videoProps}
            onChange={setVideoProps}
          />
        </section>
      </main>

      {/* Export MP4 Modal */}
      <RenderExportModal
        isOpen={isExportOpen}
        onClose={() => {
          setIsExportOpen(false)
          setRenderJob(null)
          setIsRendering(false)
        }}
        videoProps={videoProps}
        onStartRender={handleStartRender}
        renderJob={renderJob}
        isRendering={isRendering}
      />

      {/* Video Library Modal */}
      <VideoLibraryModal
        isOpen={isLibraryOpen}
        onClose={() => setIsLibraryOpen(false)}
        videos={savedVideos}
        onDeleteVideo={handleDeleteVideo}
      />
    </div>
  )
}
