import { execSync } from 'node:child_process'
import { readdirSync, statSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Base path.
 * - GitHub Actions passes BASE_PATH from `actions/configure-pages`
 *   ("/" for <user>.github.io or a custom domain, "/<repo>/" for project sites).
 * - Locally it defaults to "/".
 */
function normaliseBase(raw: string | undefined): string {
  const trimmed = (raw ?? '').trim().replace(/^\/+|\/+$/g, '')
  return trimmed ? `/${trimmed}/` : '/'
}

function git(args: string): string | null {
  try {
    const out = execSync(`git ${args}`, { stdio: ['ignore', 'pipe', 'ignore'] })
    return out.toString().trim() || null
  } catch {
    return null
  }
}

/** First PDF found in public/cv — so replacing the CV never needs a code change. */
function findCv(): { file: string; bytes: number } | null {
  try {
    const name = readdirSync('public/cv').find((f) => f.toLowerCase().endsWith('.pdf'))
    return name ? { file: `cv/${name}`, bytes: statSync(`public/cv/${name}`).size } : null
  } catch {
    return null
  }
}

// BUILD_TIME is set once by scripts/build.mjs so the client and SSR bundles agree.
const buildTime = process.env.BUILD_TIME ?? new Date().toISOString()

const build = {
  time: buildTime,
  commit: (process.env.GITHUB_SHA ?? git('rev-parse HEAD') ?? '').slice(0, 7) || 'local',
  /** Date of the last commit: a more honest "last updated" than the build date. */
  updated: git('log -1 --format=%cs') ?? buildTime.slice(0, 10),
  cv: findCv(),
}

export default defineConfig({
  base: normaliseBase(process.env.BASE_PATH),
  plugins: [react()],
  define: {
    __BUILD__: JSON.stringify(build),
  },
  build: {
    target: 'es2022',
    assetsInlineLimit: 0,
  },
})
