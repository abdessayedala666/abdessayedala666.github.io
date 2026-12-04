/**
 * Production build:
 *   1. client bundle            → dist/
 *   2. server bundle (SSR)      → dist-ssr/   (temporary)
 *   3. prerender every page     → dist/index.html, dist/en/index.html, dist/404.html
 *
 * Environment (all optional):
 *   BASE_PATH  "/" or "/<repo>/"                 — set by the GitHub Pages workflow
 *   SITE_URL   "https://<user>.github.io/<repo>" — enables canonical URLs, og:image, sitemap
 */
import { rm } from 'node:fs/promises'
import { build } from 'vite'
import { prerender } from './prerender.mjs'

// One timestamp for both bundles, so the prerendered HTML matches what hydrates it.
process.env.BUILD_TIME ??= new Date().toISOString()

await build({ logLevel: 'warn' })
await build({
  logLevel: 'warn',
  build: {
    ssr: 'src/entry-server.tsx',
    outDir: 'dist-ssr',
    emptyOutDir: true,
    copyPublicDir: false,
  },
})

await prerender({ dist: 'dist', ssrEntry: 'dist-ssr/entry-server.js' })
await rm('dist-ssr', { recursive: true, force: true })
