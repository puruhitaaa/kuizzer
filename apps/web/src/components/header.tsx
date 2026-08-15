import { Button } from "@kuizzer/ui/components/button"
import { Badge } from "@kuizzer/ui/components/badge"
import { Film, Library, PlaySquare } from "lucide-react"

interface HeaderProps {
  onOpenExport?: () => void
  onOpenLibrary?: () => void
  aspectRatio?: "9:16" | "16:9"
}

export default function Header({
  onOpenExport,
  onOpenLibrary,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl">
      <div className="flex h-14 items-center justify-between px-6">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center size-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 text-white shadow-md shadow-indigo-500/20">
            <PlaySquare className="size-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-base tracking-tight bg-gradient-to-r from-foreground via-foreground/90 to-foreground/70 bg-clip-text">
                Kuizzer
              </span>
              <Badge variant="secondary" className="px-1.5 py-0 text-[10px] font-semibold">
                Studio v1.0
              </Badge>
            </div>
            <p className="text-[10px] text-muted-foreground hidden sm:block">
              AI-Powered Automated Video Quiz Creator
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5">
          <Button
            variant="outline"
            size="sm"
            onClick={onOpenLibrary}
            className="h-8 gap-1.5 text-xs rounded-xl border-border/60 hover:bg-muted"
          >
            <Library className="size-3.5 text-primary" />
            <span className="hidden sm:inline">Library</span>
          </Button>

          <Button
            size="sm"
            onClick={onOpenExport}
            className="h-8 gap-1.5 text-xs font-bold bg-gradient-to-r from-emerald-600 to-teal-600 hover:opacity-90 text-white rounded-xl shadow-sm"
          >
            <Film className="size-3.5" />
            <span>Export MP4</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
