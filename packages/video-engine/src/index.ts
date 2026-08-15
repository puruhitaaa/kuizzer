import { registerRoot } from "remotion"
import { RemotionRoot } from "./Root"

export * from "./types"
export * from "./QuizComposition"
export * from "./QuizRound"
export * from "./Root"

// Register Remotion entry point for CLI and bundler
try {
  registerRoot(RemotionRoot)
} catch {
  // Gracefully skip if executed in a browser player context where registerRoot is not needed
}
