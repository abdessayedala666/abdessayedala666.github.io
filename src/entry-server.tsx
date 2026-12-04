/**
 * Server entry, used only at build time by scripts/prerender.mjs.
 * Each page is rendered to static HTML, then hydrated by src/main.tsx.
 */
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { App, pages, type PageId } from './App'
import { renderHead } from './head'

export { pages }

export function render(page: PageId, opts: { siteUrl: string; base: string }) {
  const meta = pages.find((p) => p.id === page)!
  const html = renderToString(
    <StrictMode>
      <App page={page} />
    </StrictMode>,
  )
  const head = renderHead({ page, lang: meta.lang, ...opts })
  return { html, head, lang: meta.lang }
}
