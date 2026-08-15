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
  Monitor,
  Smartphone,
} from "lucide-react"

export interface HeaderProps {
  onOpenExport?: () => void
  onOpenLibrary?: () => void
  aspectRatio?: "9:16" | "16:9"
  onToggleAspectRatio?: (ratio: "9:16" | "16:9") => void
  projectTitle?: string
  isRendering?: boolean
}

export default function Header({
  onOpenExport,
  onOpenLibrary,
  aspectRatio = "9:16",
  onToggleAspectRatio,
  projectTitle,
  isRendering = false,
}: HeaderProps) {
  const nextRatio = aspectRatio === "9:16" ? "16:9" : "9:16"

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

            {/* Aspect Ratio Badge / Toggle */}
            <Tooltip>
              <TooltipTrigger
                render={
                  <button
                    type="button"
                    onClick={() => onToggleAspectRatio?.(nextRatio)}
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-muted/60 hover:bg-muted text-foreground border border-border/50 transition-colors cursor-pointer"
                    aria-label={`Current aspect ratio is ${aspectRatio}. Click to switch to ${nextRatio}.`}
                  />
                }
              >
                {aspectRatio === "9:16" ? (
                  <>
                    <Smartphone className="size-3.5 text-primary" />
                    <span>9:16 Shorts / Reels</span>
                  </>
                ) : (
                  <>
                    <Monitor className="size-3.5 text-primary" />
                    <span>16:9 Landscape</span>
                  </>
                )}
              </TooltipTrigger>
              <TooltipContent side="bottom">
                <span>Switch format to {nextRatio === "9:16" ? "9:16 Vertical" : "16:9 Landscape"}</span>
              </TooltipContent>
            </Tooltip>

            {/* Live Studio Status */}
            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground font-medium pl-1">
              {isRendering ? (
                <>
                  <span className="size-2 rounded-full bg-amber-500 animate-pulse" />
                  <span className="text-amber-500">Rendering...</span>
                </>
              ) : (
                <>
                  <span className="size-1.5 rounded-full bg-emerald-500/80" />
                  <span>Ready</span>
                </>
              )}
            </div>
          </div>

          {/* Right: Action Controls */}
          <div className="flex items-center gap-2">
            {/* Library Action */}
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={onOpenLibrary}
                    aria-label="Open Saved Videos Library"
                    className="h-8 gap-1.5 text-xs rounded-lg border-border/60 hover:bg-muted font-medium"
                  />
                }
              >
                <Library className="size-3.5 text-primary" />
                <span className="hidden sm:inline">Library</span>
              </TooltipTrigger>
              <TooltipContent side="bottom">
                <span>Open saved video library (<kbd className="font-mono text-[10px]">⌘L</kbd>)</span>
              </TooltipContent>
            </Tooltip>

            {/* Export MP4 Action */}
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    size="sm"
                    onClick={onOpenExport}
                    aria-label="Export Video as MP4"
                    className="h-8 gap-1.5 text-xs font-semibold rounded-lg shadow-sm"
                  />
                }
              >
                <Film className="size-3.5" />
                <span>Export MP4</span>
              </TooltipTrigger>
              <TooltipContent side="bottom">
                <span>Export current quiz video (<kbd className="font-mono text-[10px]">⌘E</kbd>)</span>
              </TooltipContent>
            </Tooltip>
          </div>
        </div>
      </header>
    </TooltipProvider>
  )
}
