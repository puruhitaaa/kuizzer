import { Loader2 } from "lucide-react";

interface LoaderProps {
  text?: string;
  className?: string;
}

export default function Loader({ text = "Loading Kuizzer Studio...", className = "" }: LoaderProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex min-h-[200px] h-full w-full flex-col items-center justify-center gap-3 p-6 text-muted-foreground ${className}`}
    >
      <Loader2 className="size-6 animate-spin text-primary" />
      <span className="text-xs font-medium tracking-wide animate-pulse">{text}</span>
      <span className="sr-only">{text}</span>
    </div>
  );
}
