import React, { useRef } from "react"
import { Player, type PlayerRef } from "@remotion/player"
import { QuizComposition } from "@kuizzer/video-engine"
import type { VideoProps } from "@kuizzer/video-engine/types"
import { Button } from "@kuizzer/ui/components/button"
import { Badge } from "@kuizzer/ui/components/badge"
import {
  RotateCcw,
  Maximize2,
  Tv,
  Smartphone,
} from "lucide-react"

interface RemotionPlayerCanvasProps {
  videoProps: VideoProps
  aspectRatio: "9:16" | "16:9"
  onToggleAspectRatio: (ratio: "9:16" | "16:9") => void
}

export const RemotionPlayerCanvas: React.FC<RemotionPlayerCanvasProps> = ({
  videoProps,
  aspectRatio,
  onToggleAspectRatio,
}) => {
  const playerRef = useRef<PlayerRef>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const isVertical = aspectRatio === "9:16"

  const durationInFrames = Math.max(
    30,
    videoProps.rounds.reduce((sum, r) => sum + r.durationInFrames, 0)
  )

  const handleFullscreen = () => {
    if (containerRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen()
      } else {
        containerRef.current.requestFullscreen().catch(() => {})
      }
    }
  }

  const handleRestart = () => {
    if (playerRef.current) {
      playerRef.current.seekTo(0)
      playerRef.current.play()
    }
  }

  return (
    <div className="flex flex-col h-full items-center justify-between gap-4 p-4">
      {/* Top Format Bar */}
      <div className="flex items-center justify-between w-full max-w-4xl px-2">
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="gap-1.5 px-3 py-1 font-mono text-xs">
            <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
            Live Preview (60 FPS)
          </Badge>
          <span className="text-xs text-muted-foreground">
            {videoProps.rounds.length} {videoProps.rounds.length === 1 ? "Round" : "Rounds"} • {Math.round(durationInFrames / 30)}s total
          </span>
        </div>

        {/* Aspect Ratio Switcher */}
        <div className="inline-flex rounded-lg bg-muted/40 p-1 border border-border/40">
          <button
            type="button"
            onClick={() => onToggleAspectRatio("9:16")}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold transition-all ${
              isVertical
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Smartphone className="size-3.5" />
            9:16 (Shorts/Reels)
          </button>
          <button
            type="button"
            onClick={() => onToggleAspectRatio("16:9")}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold transition-all ${
              !isVertical
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Tv className="size-3.5" />
            16:9 (Landscape)
          </button>
        </div>
      </div>

      {/* Video Player Display Container */}
      <div className="flex-1 flex items-center justify-center w-full min-h-0 relative">
        <div
          ref={containerRef}
          className={`relative overflow-hidden rounded-2xl border-2 border-border/80 shadow-2xl bg-black transition-all duration-300 ${
            isVertical
              ? "h-full aspect-[9/16] max-h-[620px]"
              : "w-full aspect-[16/9] max-w-[850px] max-h-[500px]"
          }`}
        >
          <Player
            ref={playerRef}
            component={QuizComposition}
            inputProps={{
              ...videoProps,
              aspectRatio,
              width: isVertical ? 1080 : 1920,
              height: isVertical ? 1920 : 1080,
            }}
            durationInFrames={durationInFrames}
            fps={30}
            compositionWidth={isVertical ? 1080 : 1920}
            compositionHeight={isVertical ? 1920 : 1080}
            style={{
              width: "100%",
              height: "100%",
            }}
            controls
            autoPlay
            loop
          />
        </div>
      </div>

      {/* Bottom Quick Controls */}
      <div className="flex items-center justify-center gap-3 w-full max-w-md pt-1">
        <Button
          variant="outline"
          size="sm"
          onClick={handleRestart}
          className="gap-1.5 text-xs rounded-xl h-8"
        >
          <RotateCcw className="size-3.5" /> Restart
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={handleFullscreen}
          className="gap-1.5 text-xs rounded-xl h-8"
        >
          <Maximize2 className="size-3.5" /> Fullscreen
        </Button>
      </div>
    </div>
  )
}
