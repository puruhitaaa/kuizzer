import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import Header from "../components/header"
import { QuizGeneratorForm } from "../components/studio/QuizGeneratorForm"
import { RenderExportModal } from "../components/studio/RenderExportModal"
import { VideoLibraryModal } from "../components/studio/VideoLibraryModal"
import { DEFAULT_QUIZ_PROPS } from "@kuizzer/video-engine/types"

describe("Studio Components Unit Tests", () => {
  it("renders Header with branding and action buttons", () => {
    render(<Header onOpenExport={() => {}} onOpenLibrary={() => {}} />)
    expect(screen.getByText("Kuizzer")).toBeDefined()
    expect(screen.getByText("Export MP4")).toBeDefined()
    expect(screen.getByText("Library")).toBeDefined()
  })

  it("renders QuizGeneratorForm with presets and submit button", () => {
    const handleGenerate = vi.fn()
    render(
      <QuizGeneratorForm
        onGenerate={handleGenerate}
        isGenerating={false}
        generationStep=""
        aspectRatio="9:16"
      />
    )
    expect(screen.getByText("AI Quiz Studio")).toBeDefined()
    expect(screen.getByText("Geography & Flags")).toBeDefined()
    expect(screen.getByText("Animals & Wildlife")).toBeDefined()
    expect(screen.getByText("Generate Video Quiz with AI")).toBeDefined()
  })

  it("renders RenderExportModal when open", () => {
    render(
      <RenderExportModal
        isOpen={true}
        onClose={() => {}}
        videoProps={DEFAULT_QUIZ_PROPS}
        onStartRender={async () => {}}
        renderJob={null}
        isRendering={false}
      />
    )
    expect(screen.getByText("Export Video (MP4)")).toBeDefined()
    expect(screen.getByText("1080p (Full HD)")).toBeDefined()
  })

  it("renders VideoLibraryModal with empty state when no videos", () => {
    render(
      <VideoLibraryModal
        isOpen={true}
        onClose={() => {}}
        videos={[]}
        onDeleteVideo={() => {}}
      />
    )
    expect(screen.getByText("Generated Video Library")).toBeDefined()
    expect(screen.getByText("No Rendered Videos Yet")).toBeDefined()
  })
})
