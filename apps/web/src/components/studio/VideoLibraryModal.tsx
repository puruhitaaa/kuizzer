import React from "react"
import { Button } from "@kuizzer/ui/components/button"
import { Badge } from "@kuizzer/ui/components/badge"
import {
  Film,
  Download,
  Trash2,
  Play,
  X,
} from "lucide-react"
import type { SavedVideoItem } from "../../types/api"

interface VideoLibraryModalProps {
  isOpen: boolean
  onClose: () => void
  videos: SavedVideoItem[]
  onDeleteVideo: (id: string) => void
}

export const VideoLibraryModal: React.FC<VideoLibraryModalProps> = ({
  isOpen,
  onClose,
  videos,
  onDeleteVideo,
}) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl rounded-2xl border border-border/60 bg-card p-6 shadow-2xl space-y-4 max-h-[85vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border/40 pb-3">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-primary/20 text-primary">
              <Film className="size-5" />
            </div>
            <div>
              <h3 className="text-base font-bold">Generated Video Library</h3>
              <p className="text-xs text-muted-foreground">Manage and download your exported MP4 videos</p>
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

        {/* Video List */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-1">
          {videos.length === 0 ? (
            <div className="flex flex-col items-center justify-center p-12 text-center text-muted-foreground">
              <Film className="size-12 stroke-1 text-muted-foreground/40 mb-3" />
              <p className="text-sm font-semibold">No Rendered Videos Yet</p>
              <p className="text-xs text-muted-foreground mt-1 max-w-xs">
                Generate a quiz and click "Export Video" to render your first video.
              </p>
            </div>
          ) : (
            videos.map((vid) => (
              <div
                key={vid.id}
                className="flex items-center justify-between p-3 rounded-xl bg-muted/20 border border-border/40 hover:border-border transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="size-12 rounded-lg bg-black/40 border border-border/60 flex items-center justify-center text-primary flex-shrink-0 overflow-hidden">
                    {vid.thumbnailUrl ? (
                      <img src={vid.thumbnailUrl} alt="" className="size-full object-cover" />
                    ) : (
                      <Play className="size-5 fill-current" />
                    )}
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-foreground line-clamp-1">{vid.title}</h4>
                    <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                      <Badge variant="outline" className="text-[10px] px-1.5 py-0">
                        {vid.aspectRatio}
                      </Badge>
                      <span>{vid.category}</span>
                      <span>•</span>
                      <span>{vid.createdAt}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <a
                    href={vid.videoUrl}
                    download
                    className="inline-flex h-8 items-center gap-1 rounded-lg bg-emerald-600 px-3 text-xs font-semibold text-white hover:bg-emerald-500 transition-colors shadow-xs"
                  >
                    <Download className="size-3.5" /> Download
                  </a>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDeleteVideo(vid.id)}
                    className="h-8 text-xs text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="size-3.5" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-end pt-2 border-t border-border/30">
          <Button variant="outline" onClick={onClose} className="rounded-xl">
            Close
          </Button>
        </div>
      </div>
    </div>
  )
}
