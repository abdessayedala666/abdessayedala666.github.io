import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

function normaliseBase(raw) {
  const trimmed = (raw ?? '').trim().replace(/^\/+|\/+$/g, '')
  return trimmed ? `/${trimmed}/` : '/'
}

/** Preload the two fonts used above the fold, so text settles in one paint. */
async function fontPreloads(dist, base) {
  const assets = await readdir(path.join(dist, 'assets'))
  const wanted = [/^newsreader-latin-wght-normal-.*\.woff2$/, /^ibm-plex-mono-latin-400-normal-.*\.woff2$/]
  return wanted
    .map((re) => assets.find((f) => re.test(f)))
    .filter(Boolean)
    .map((f) => `<link rel="preload" href="${base}assets/${f}" as="font" type="font/woff2" crossorigin />`)
    .join('\n    ')
}

export async function prerender({ dist, ssrEntry }) {
  const base = normaliseBase(process.env.BASE_PATH)
  const siteUrl = (process.env.SITE_URL ?? '').trim().replace(/\/+$/, '')
  const template = await readFile(path.join(dist, 'index.html'), 'utf8')
  const { render, pages } = await import(pathToFileURL(path.resolve(ssrEntry)).href)
  const preloads = await fontPreloads(dist, base)

  for (const page of pages) {
    const { html, head, lang } = render(page.id, { siteUrl, base })
    const out = template
      .replace(/<html lang="[a-z-]+"/, `<html lang="${lang}"`)
      .replace(/<title>[\s\S]*?<\/title>/, '')
      .replace('<!--app-head-->', `${head}\n    ${preloads}`)
      .replace('<div id="root"><!--app-html--></div>', `<div id="root" data-page="${page.id}">${html}</div>`)

    const file = path.join(dist, page.file)
    await mkdir(path.dirname(file), { recursive: true })
    await writeFile(file, out)
    console.log(`  prerendered  ${page.file.padEnd(16)} ${(out.length / 1024).toFixed(1)} kB`)
  }

  // Search-engine hints. A sitemap needs absolute URLs, so only when SITE_URL is known.
  const indexable = pages.filter((p) => p.id !== '404')
  let robots = 'User-agent: *\nAllow: /\n'
  if (siteUrl) {
    const updated = new Date().toISOString().slice(0, 10)
    const urls = indexable
      .map((p) => {
        const alternates = indexable
          .map((a) => `    <xhtml:link rel="alternate" hreflang="${a.lang}" href="${siteUrl}/${a.path}"/>`)
          .join('\n')
        return `  <url>\n    <loc>${siteUrl}/${p.path}</loc>\n    <lastmod>${updated}</lastmod>\n${alternates}\n  </url>`
      })
      .join('\n')
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`
    await writeFile(path.join(dist, 'sitemap.xml'), sitemap)
    robots += `\nSitemap: ${siteUrl}/sitemap.xml\n`
    console.log('  wrote        sitemap.xml')
  }
  await writeFile(path.join(dist, 'robots.txt'), robots)
}
