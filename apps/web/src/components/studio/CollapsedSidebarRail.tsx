import React from "react"
import { Button } from "@kuizzer/ui/components/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@kuizzer/ui/components/tooltip"
import { PanelLeftOpen, PanelRightOpen, ChevronDown } from "lucide-react"

export interface CollapsedSidebarRailProps {
  side: "left" | "right"
  title: string
  subtitle?: string
  badge?: string
  icon: React.ReactNode
  shortcutKey: string
  onExpand: () => void
}

export const CollapsedSidebarRail: React.FC<CollapsedSidebarRailProps> = ({
  side,
  title,
  subtitle,
  badge,
  icon,
  shortcutKey,
  onExpand,
}) => {
  const isLeft = side === "left"
  const ExpandIcon = isLeft ? PanelLeftOpen : PanelRightOpen

  return (
    <TooltipProvider delay={150}>
      {/* Desktop Collapsed Vertical Rail (lg+) */}
      <div
        role="button"
        tabIndex={0}
        onClick={onExpand}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault()
            onExpand()
          }
        }}
        aria-label={`Expand ${title} (${shortcutKey})`}
        className="hidden lg:flex flex-col items-center justify-between h-full w-full py-3 px-1 rounded-2xl border border-border/40 bg-card/60 backdrop-blur-xl hover:bg-card/85 hover:border-primary/40 shadow-md transition-all duration-300 group cursor-pointer select-none"
      >
        {/* Top: Expand Action Button */}
        <div className="flex flex-col items-center gap-1.5">
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={(e) => {
                    e.stopPropagation()
                    onExpand()
                  }}
                  aria-label={`Expand ${title} (${shortcutKey})`}
                  className="size-8 rounded-xl text-muted-foreground group-hover:text-primary group-hover:bg-primary/10 transition-colors cursor-pointer"
                >
                  <ExpandIcon className="size-4" />
                </Button>
              }
            />
            <TooltipContent side={isLeft ? "right" : "left"}>
              <span>
                Expand {title} (<kbd className="font-mono text-[10px]">{shortcutKey}</kbd>)
              </span>
            </TooltipContent>
          </Tooltip>

          <div className="p-1 rounded-lg bg-muted/40 text-muted-foreground group-hover:text-primary transition-colors">
            {icon}
          </div>
        </div>

        {/* Center: Vertical Rotated Label */}
        <div className="flex-1 flex items-center justify-center my-4 overflow-hidden">
          <div className="flex items-center gap-2 [writing-mode:vertical-rl] rotate-180">
            <span className="text-[11px] font-bold tracking-wider uppercase text-muted-foreground/80 group-hover:text-foreground transition-colors whitespace-nowrap">
              {title}
            </span>
            {badge && (
              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded-full bg-muted/60 text-muted-foreground border border-border/40 whitespace-nowrap">
                {badge}
              </span>
            )}
          </div>
        </div>

        {/* Bottom: Quick Expand Pill Indicator */}
        <div className="pt-2 flex flex-col items-center">
          <span className="text-[10px] font-mono text-muted-foreground/60 group-hover:text-primary transition-colors bg-muted/30 group-hover:bg-primary/10 px-1.5 py-0.5 rounded-md border border-border/30">
            {shortcutKey}
          </span>
        </div>
      </div>

      {/* Mobile / Small screen Collapsed Horizontal Banner (<lg) */}
      <div
        role="button"
        tabIndex={0}
        onClick={onExpand}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault()
            onExpand()
          }
        }}
        aria-label={`Expand ${title}`}
        className="lg:hidden flex items-center justify-between p-3 rounded-xl border border-border/50 bg-card/70 backdrop-blur-xl hover:border-primary/40 shadow-sm transition-all cursor-pointer group select-none"
      >
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-primary/10 text-primary border border-primary/20">
            {icon}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-foreground">{title}</span>
              {badge && (
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-md bg-muted text-muted-foreground border border-border/40">
                  {badge}
                </span>
              )}
            </div>
            {subtitle && (
              <span className="text-[10px] text-muted-foreground">{subtitle}</span>
            )}
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={(e) => {
            e.stopPropagation()
            onExpand()
          }}
          className="h-7 px-2.5 text-xs font-semibold rounded-lg gap-1 border-border/60 hover:bg-primary/10 hover:text-primary transition-colors"
        >
          <span>Expand</span>
          <ChevronDown className="size-3.5" />
        </Button>
      </div>
    </TooltipProvider>
  )
}
