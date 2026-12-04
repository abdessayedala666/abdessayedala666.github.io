/// <reference types="vite/client" />

/** Injected at build time by vite.config.ts. */
declare const __BUILD__: {
  /** ISO timestamp of the build. */
  time: string
  /** Short commit SHA, or "local". */
  commit: string
  /** YYYY-MM-DD of the last commit (falls back to the build date). */
  updated: string
  /** The CV found in public/cv, if any. */
  cv: { file: string; bytes: number } | null
}
