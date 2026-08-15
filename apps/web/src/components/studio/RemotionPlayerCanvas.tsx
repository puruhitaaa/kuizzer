import React, { useRef, useEffect, useState } from "react"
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
  Play,
  Pause,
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
  const [isPlaying, setIsPlaying] = useState(true)
  const isVertical = aspectRatio === "9:16"

  const durationInFrames = Math.max(
    30,
    videoProps.rounds.reduce((sum, r) => sum + r.durationInFrames, 0)
  )

  // Track player play/pause state
  useEffect(() => {
    const player = playerRef.current
    if (!player) return

    const handlePlay = () => setIsPlaying(true)
    const handlePause = () => setIsPlaying(false)

    player.addEventListener("play", handlePlay)
    player.addEventListener("pause", handlePause)

    return () => {
      player.removeEventListener("play", handlePlay)
      player.removeEventListener("pause", handlePause)
    }
  }, [])

  // Studio Spacebar shortcut to toggle play/pause when canvas is in view
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isInput =
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        (e.target as HTMLElement)?.isContentEditable

      if (isInput) return

      if (e.code === "Space") {
        e.preventDefault()
        if (playerRef.current) {
          if (playerRef.current.isPlaying()) {
            playerRef.current.pause()
          } else {
            playerRef.current.play()
          }
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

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

  const handleTogglePlay = () => {
    if (playerRef.current) {
      if (playerRef.current.isPlaying()) {
        playerRef.current.pause()
      } else {
        playerRef.current.play()
      }
    }
  }

  return (
    <div className="flex flex-col h-full items-center justify-between gap-3 p-3 sm:p-4 w-full">
      {/* Top Format & Metadata Bar */}
      <div className="flex items-center justify-between w-full max-w-4xl px-1">
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="gap-1.5 px-2.5 py-1 font-mono text-xs border-border/60">
            <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
            Live Preview (60 FPS)
          </Badge>
          <span className="text-xs text-muted-foreground font-medium hidden sm:inline">
            {videoProps.rounds.length} {videoProps.rounds.length === 1 ? "Round" : "Rounds"} • {Math.round(durationInFrames / 30)}s ({durationInFrames}f)
          </span>
        </div>

        {/* Primary Segmented Aspect Ratio Control */}
        <div
          role="tablist"
          aria-label="Video Aspect Ratio"
          className="inline-flex rounded-xl bg-muted/60 p-1 border border-border/50 shadow-inner"
        >
          <button
            type="button"
            role="tab"
            aria-selected={isVertical}
            onClick={() => onToggleAspectRatio("9:16")}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              isVertical
                ? "bg-background text-foreground shadow-sm border border-border/40 ring-1 ring-primary/20"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Smartphone className="size-3.5 text-primary" />
            <span>9:16 Vertical</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={!isVertical}
            onClick={() => onToggleAspectRatio("16:9")}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              !isVertical
                ? "bg-background text-foreground shadow-sm border border-border/40 ring-1 ring-primary/20"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Tv className="size-3.5 text-primary" />
            <span>16:9 Landscape</span>
          </button>
        </div>
      </div>

      {/* Video Player Display Container */}
      <div className="flex-1 flex items-center justify-center w-full min-h-0 relative">
        <div
          ref={containerRef}
          className={`relative overflow-hidden rounded-2xl border-2 border-border/80 shadow-2xl bg-black transition-all duration-300 ${
            isVertical
              ? "h-full aspect-[9/16] max-h-[min(600px,68vh)]"
              : "w-full aspect-[16/9] max-w-[800px] max-h-[min(480px,62vh)]"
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

      {/* Bottom Quick Studio Playback Controls */}
      <div className="flex items-center justify-center gap-2.5 w-full max-w-md pt-0.5">
        <Button
          variant="outline"
          size="sm"
          onClick={handleTogglePlay}
          className="gap-1.5 text-xs rounded-xl h-8 px-3 border-border/60 hover:bg-muted font-medium cursor-pointer"
        >
          {isPlaying ? <Pause className="size-3.5 text-primary" /> : <Play className="size-3.5 text-primary" />}
          <span>{isPlaying ? "Pause" : "Play"}</span>
          <kbd className="font-mono text-[9px] text-muted-foreground bg-muted px-1 rounded">Space</kbd>
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={handleRestart}
          className="gap-1.5 text-xs rounded-xl h-8 px-3 border-border/60 hover:bg-muted font-medium cursor-pointer"
        >
          <RotateCcw className="size-3.5" /> Restart
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={handleFullscreen}
          className="gap-1.5 text-xs rounded-xl h-8 px-3 border-border/60 hover:bg-muted font-medium cursor-pointer"
        >
          <Maximize2 className="size-3.5" /> Fullscreen
        </Button>
      </div>
    </div>
  )
}

