import { describe, it, expect, vi } from "vitest"
import { render, screen, fireEvent } from "@testing-library/react"
import Header from "../components/header"
import { QuizGeneratorForm } from "../components/studio/QuizGeneratorForm"
import { QuizRoundEditor } from "../components/studio/QuizRoundEditor"
import { CollapsedSidebarRail } from "../components/studio/CollapsedSidebarRail"
import { RenderExportModal } from "../components/studio/RenderExportModal"
import { VideoLibraryModal } from "../components/studio/VideoLibraryModal"
import { DEFAULT_QUIZ_PROPS } from "@kuizzer/video-engine/types"
import { Sparkles } from "lucide-react"

describe("Studio Components Unit Tests", () => {
  it("renders Header with branding, action buttons, and sidebar toggles", () => {
    const handleToggleLeft = vi.fn()
    const handleToggleRight = vi.fn()
    const handleToggleFocus = vi.fn()

    render(
      <Header
        onOpenExport={() => {}}
        onOpenLibrary={() => {}}
        isLeftSidebarOpen={true}
        isRightSidebarOpen={true}
        onToggleLeftSidebar={handleToggleLeft}
        onToggleRightSidebar={handleToggleRight}
        onToggleFocusMode={handleToggleFocus}
      />
    )
    expect(screen.getByText("Kuizzer")).toBeDefined()
    expect(screen.getByText("Export MP4")).toBeDefined()
    expect(screen.getByText("Library")).toBeDefined()

    const collapseLeftBtn = screen.getByLabelText(/Collapse left sidebar/i)
    expect(collapseLeftBtn).toBeDefined()
    fireEvent.click(collapseLeftBtn)
    expect(handleToggleLeft).toHaveBeenCalledTimes(1)

    const collapseRightBtn = screen.getByLabelText(/Collapse right sidebar/i)
    expect(collapseRightBtn).toBeDefined()
    fireEvent.click(collapseRightBtn)
    expect(handleToggleRight).toHaveBeenCalledTimes(1)
  })

  it("renders QuizGeneratorForm with presets, submit button, and collapse trigger", () => {
    const handleGenerate = vi.fn()
    const handleCollapse = vi.fn()
    render(
      <QuizGeneratorForm
        onGenerate={handleGenerate}
        isGenerating={false}
        generationStep=""
        aspectRatio="9:16"
        onCollapse={handleCollapse}
      />
    )
    expect(screen.getByText("AI Quiz Studio")).toBeDefined()
    expect(screen.getByText("Geography & Flags")).toBeDefined()
    expect(screen.getByText("Animals & Wildlife")).toBeDefined()
    expect(screen.getByText("Generate Video Quiz")).toBeDefined()

    const collapseBtn = screen.getByLabelText(/Collapse Generator sidebar/i)
    expect(collapseBtn).toBeDefined()
    fireEvent.click(collapseBtn)
    expect(handleCollapse).toHaveBeenCalledTimes(1)
  })

  it("renders QuizRoundEditor with round tools and collapse trigger", () => {
    const handleChange = vi.fn()
    const handleCollapse = vi.fn()
    render(
      <QuizRoundEditor
        videoProps={DEFAULT_QUIZ_PROPS}
        onChange={handleChange}
        onCollapse={handleCollapse}
      />
    )
    expect(screen.getByText("Round Customizer")).toBeDefined()
    const collapseBtn = screen.getByLabelText(/Collapse Round Customizer sidebar/i)
    expect(collapseBtn).toBeDefined()
    fireEvent.click(collapseBtn)
    expect(handleCollapse).toHaveBeenCalledTimes(1)
  })

  it("renders CollapsedSidebarRail and handles expand on click", () => {
    const handleExpand = vi.fn()
    render(
      <CollapsedSidebarRail
        side="left"
        title="AI Quiz Studio"
        subtitle="Generate & Presets"
        badge="Active"
        icon={<Sparkles className="size-4" />}
        shortcutKey="["
        onExpand={handleExpand}
      />
    )
    const rails = screen.getAllByLabelText(/Expand AI Quiz Studio/i)
    expect(rails.length).toBeGreaterThan(0)
    fireEvent.click(rails[0])
    expect(handleExpand).toHaveBeenCalled()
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

