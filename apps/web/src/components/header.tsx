import { Badge } from "@kuizzer/ui/components/badge"
import { Button } from "@kuizzer/ui/components/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@kuizzer/ui/components/tooltip"
import {
  Clapperboard,
  Film,
  Library,
  PanelLeftClose,
  PanelLeftOpen,
  PanelRightClose,
  PanelRightOpen,
  Maximize2,
  Minimize2,
} from "lucide-react"

export interface HeaderProps {
  onOpenExport?: () => void
  onOpenLibrary?: () => void
  aspectRatio?: "9:16" | "16:9"
  onToggleAspectRatio?: (ratio: "9:16" | "16:9") => void
  projectTitle?: string
  isRendering?: boolean
  isLeftSidebarOpen?: boolean
  isRightSidebarOpen?: boolean
  onToggleLeftSidebar?: () => void
  onToggleRightSidebar?: () => void
  onToggleFocusMode?: () => void
}

export default function Header({
  onOpenExport,
  onOpenLibrary,
  aspectRatio = "9:16",
  onToggleAspectRatio,
  projectTitle,
  isRendering = false,
  isLeftSidebarOpen = true,
  isRightSidebarOpen = true,
  onToggleLeftSidebar,
  onToggleRightSidebar,
  onToggleFocusMode,
}: HeaderProps) {
  return (
    <TooltipProvider delay={200}>
      <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/90 backdrop-blur-xl transition-colors">
        <div className="flex h-14 items-center justify-between px-4 sm:px-6">
          {/* Left: Brand & Studio Identity */}
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center size-8 rounded-lg bg-primary text-primary-foreground shadow-sm">
              <Clapperboard className="size-4" />
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm tracking-tight text-foreground">
                Kuizzer
              </span>
              <Badge variant="secondary" className="px-1.5 py-0 text-[10px] font-medium text-muted-foreground">
                Studio
              </Badge>
            </div>
          </div>

          {/* Center: Context & Active Project State */}
          <div className="hidden md:flex items-center gap-3">
            {projectTitle && (
              <span className="max-w-[220px] truncate text-xs font-medium text-muted-foreground/90 bg-muted/40 px-2.5 py-1 rounded-md border border-border/40">
                {projectTitle}
              </span>
            )}

            {/* Live Studio Status */}
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-medium bg-muted/30 px-2.5 py-1 rounded-md border border-border/40">
              {isRendering ? (
                <>
                  <span className="size-2 rounded-full bg-amber-500 animate-pulse" />
                  <span className="text-amber-500 font-semibold">Rendering Active...</span>
                </>
              ) : (
                <>
                  <span className="size-1.5 rounded-full bg-emerald-500" />
                  <span>Studio Ready</span>
                </>
              )}
            </div>
          </div>

          {/* Right: Action Controls */}
          <div className="flex items-center gap-2">
            {/* Sidebar View Toggles Group */}
            <div className="flex items-center rounded-xl bg-muted/40 p-0.5 border border-border/50">
              {/* Left Sidebar Toggle */}
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Button
                      variant={isLeftSidebarOpen ? "secondary" : "ghost"}
                      size="icon"
                      onClick={onToggleLeftSidebar}
                      aria-label={isLeftSidebarOpen ? "Collapse left sidebar" : "Expand left sidebar"}
                      className={`size-7.5 rounded-lg cursor-pointer ${
                        isLeftSidebarOpen
                          ? "bg-background text-foreground shadow-xs"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {isLeftSidebarOpen ? (
                        <PanelLeftClose className="size-3.5" />
                      ) : (
                        <PanelLeftOpen className="size-3.5" />
                      )}
                    </Button>
                  }
                />
                <TooltipContent side="bottom">
                  <span>{isLeftSidebarOpen ? "Collapse generator" : "Expand generator"} (<kbd className="font-mono text-[10px]">[</kbd>)</span>
                </TooltipContent>
              </Tooltip>

              {/* Focus / Theater Mode Toggle */}
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Button
                      variant={!isLeftSidebarOpen && !isRightSidebarOpen ? "secondary" : "ghost"}
                      size="icon"
                      onClick={onToggleFocusMode}
                      aria-label={!isLeftSidebarOpen && !isRightSidebarOpen ? "Exit focus mode" : "Enter focus mode"}
                      className={`size-7.5 rounded-lg cursor-pointer hidden md:inline-flex ${
                        !isLeftSidebarOpen && !isRightSidebarOpen
                          ? "bg-primary text-primary-foreground shadow-xs"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {!isLeftSidebarOpen && !isRightSidebarOpen ? (
                        <Minimize2 className="size-3.5" />
                      ) : (
                        <Maximize2 className="size-3.5" />
                      )}
                    </Button>
                  }
                />
                <TooltipContent side="bottom">
                  <span>{!isLeftSidebarOpen && !isRightSidebarOpen ? "Exit Focus Mode" : "Focus Mode (Hide sidebars)"} (<kbd className="font-mono text-[10px]">\</kbd>)</span>
                </TooltipContent>
              </Tooltip>

              {/* Right Sidebar Toggle */}
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Button
                      variant={isRightSidebarOpen ? "secondary" : "ghost"}
                      size="icon"
                      onClick={onToggleRightSidebar}
                      aria-label={isRightSidebarOpen ? "Collapse right sidebar" : "Expand right sidebar"}
                      className={`size-7.5 rounded-lg cursor-pointer ${
                        isRightSidebarOpen
                          ? "bg-background text-foreground shadow-xs"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {isRightSidebarOpen ? (
                        <PanelRightClose className="size-3.5" />
                      ) : (
                        <PanelRightOpen className="size-3.5" />
                      )}
                    </Button>
                  }
                />
                <TooltipContent side="bottom">
                  <span>{isRightSidebarOpen ? "Collapse round editor" : "Expand round editor"} (<kbd className="font-mono text-[10px]">{"]"}</kbd>)</span>
                </TooltipContent>
              </Tooltip>
            </div>

            <div className="h-4 w-px bg-border/60 mx-0.5 hidden sm:block" />

            {/* Library Action */}
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={onOpenLibrary}
                    aria-label="Open Saved Videos Library (Ctrl+L or Cmd+L)"
                    className="h-8 gap-1.5 text-xs rounded-lg border-border/60 hover:bg-muted font-medium cursor-pointer"
                  >
                    <Library className="size-3.5 text-primary" />
                    <span className="hidden sm:inline">Library</span>
                  </Button>
                }
              />
              <TooltipContent side="bottom">
                <span>Open saved video library (<kbd className="font-mono text-[10px]">⌘L</kbd> / <kbd className="font-mono text-[10px]">Ctrl+L</kbd>)</span>
              </TooltipContent>
            </Tooltip>

            {/* Export MP4 Action */}
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    size="sm"
                    onClick={onOpenExport}
                    aria-label="Export Video as MP4 (Ctrl+E or Cmd+E)"
                    className="h-8 gap-1.5 text-xs font-semibold rounded-lg shadow-sm cursor-pointer"
                  >
                    <Film className="size-3.5" />
                    <span>Export MP4</span>
                  </Button>
                }
              />
              <TooltipContent side="bottom">
                <span>Export current quiz video (<kbd className="font-mono text-[10px]">⌘E</kbd> / <kbd className="font-mono text-[10px]">Ctrl+E</kbd>)</span>
              </TooltipContent>
            </Tooltip>
          </div>
        </div>
      </header>
    </TooltipProvider>
  )
}
