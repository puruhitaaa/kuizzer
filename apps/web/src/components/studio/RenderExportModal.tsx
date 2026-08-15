import React, { useState } from "react"
import { Button } from "@kuizzer/ui/components/button"
import { Progress } from "@kuizzer/ui/components/progress"
import {
  Download,
  Film,
  Loader2,
  CheckCircle2,
  AlertCircle,
  X,
  Sparkles,
} from "lucide-react"
import type { VideoProps } from "@kuizzer/video-engine/types"
import type { RenderJobResponse } from "../../types/api"

interface RenderExportModalProps {
  isOpen: boolean
  onClose: () => void
  videoProps: VideoProps
  onStartRender: (resolution: "1080p" | "720p") => Promise<void>
  renderJob: RenderJobResponse | null
  isRendering: boolean
}

export const RenderExportModal: React.FC<RenderExportModalProps> = ({
  isOpen,
  onClose,
  videoProps,
  onStartRender,
  renderJob,
  isRendering,
}) => {
  const [resolution, setResolution] = useState<"1080p" | "720p">("1080p")

  if (!isOpen) return null

  const isCompleted = renderJob?.status === "completed"
  const isFailed = renderJob?.status === "failed"
  const progressPercent = Math.round((renderJob?.progress || 0) * 100)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="relative w-full max-w-md rounded-2xl border border-border/60 bg-card p-6 shadow-2xl space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border/40 pb-3">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-primary/20 text-primary">
              <Film className="size-5" />
            </div>
            <div>
              <h3 className="text-base font-bold">Export Video (MP4)</h3>
              <p className="text-xs text-muted-foreground">High-performance Remotion Chromium renderer</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Video Specs Summary */}
        <div className="rounded-xl bg-muted/30 p-3 border border-border/30 space-y-2 text-xs">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Title:</span>
            <span className="font-semibold text-foreground truncate max-w-[240px]">
              {videoProps.title}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Format:</span>
            <span className="font-mono font-medium">
              {videoProps.aspectRatio === "9:16" ? "9:16 Vertical (1080x1920)" : "16:9 Landscape (1920x1080)"}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Rounds / Questions:</span>
            <span className="font-medium">{videoProps.rounds.length} Rounds</span>
          </div>
        </div>

        {/* Resolution Selection */}
        {!isRendering && !isCompleted && (
          <div className="space-y-2">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Output Resolution
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setResolution("1080p")}
                className={`p-3 rounded-xl border text-left transition-all ${
                  resolution === "1080p"
                    ? "border-primary bg-primary/10 ring-1 ring-primary/30"
                    : "border-border/40 bg-muted/20 hover:bg-muted/40"
                }`}
              >
                <div className="text-xs font-bold">1080p (Full HD)</div>
                <div className="text-[10px] text-muted-foreground">Crisp & optimal for YouTube/Reels</div>
              </button>
              <button
                type="button"
                onClick={() => setResolution("720p")}
                className={`p-3 rounded-xl border text-left transition-all ${
                  resolution === "720p"
                    ? "border-primary bg-primary/10 ring-1 ring-primary/30"
                    : "border-border/40 bg-muted/20 hover:bg-muted/40"
                }`}
              >
                <div className="text-xs font-bold">720p (Draft Fast)</div>
                <div className="text-[10px] text-muted-foreground">Faster rendering preview</div>
              </button>
            </div>
          </div>
        )}

        {/* Rendering Progress View */}
        {isRendering && (
          <div className="space-y-3 p-4 rounded-xl bg-primary/5 border border-primary/20 text-center">
            <div className="flex items-center justify-center gap-2 text-primary font-semibold text-sm">
              <Loader2 className="size-4 animate-spin" />
              Rendering Video Frames ({progressPercent}%)
            </div>
            <Progress value={progressPercent} max={100} className="h-2.5" />
            <p className="text-[11px] text-muted-foreground">
              Compositing audio, spring physics, and high-res visuals...
            </p>
          </div>
        )}

        {/* Success View */}
        {isCompleted && (
          <div className="space-y-3 p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/40 text-center">
            <div className="flex items-center justify-center gap-2 text-emerald-400 font-bold text-sm">
              <CheckCircle2 className="size-5" /> Video Successfully Rendered!
            </div>
            <p className="text-xs text-muted-foreground">
              Ready for download or sharing to YouTube Shorts/TikTok.
            </p>
            {renderJob?.outputUrl && (
              <a
                href={renderJob.outputUrl}
                download={`${videoProps.id || "quiz"}.mp4`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-bold text-white hover:bg-emerald-500 transition-colors shadow-md"
              >
                <Download className="size-4" /> Download MP4 Video
              </a>
            )}
          </div>
        )}

        {/* Failure View */}
        {isFailed && (
          <div className="space-y-2 p-4 rounded-xl bg-destructive/10 border border-destructive/30 text-center">
            <div className="flex items-center justify-center gap-2 text-destructive font-bold text-sm">
              <AlertCircle className="size-5" /> Render Encountered an Error
            </div>
            <p className="text-xs text-muted-foreground">
              {renderJob?.error || "Check backend logs for details."}
            </p>
          </div>
        )}

        {/* Actions */}
        <div className="flex justify-end gap-2 pt-2">
          {!isRendering && !isCompleted && (
            <Button
              onClick={() => onStartRender(resolution)}
              className="w-full bg-primary font-bold gap-2 text-white h-10 rounded-xl"
            >
              <Sparkles className="size-4" /> Start MP4 Render
            </Button>
          )}
          {isCompleted && (
            <Button variant="outline" onClick={onClose} className="w-full">
              Close
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
