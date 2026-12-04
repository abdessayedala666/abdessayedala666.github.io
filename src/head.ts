import { profile } from './content/profile'
import { ui } from './content/ui'
import type { Lang } from './content/types'
import { translate } from './lib/i18n'
import type { PageId } from './App'

interface HeadOptions {
  page: PageId
  lang: Lang
  /** Public URL of the site root without trailing slash, e.g. https://user.github.io/repo. */
  siteUrl: string
  /** Vite base path, e.g. "/repo/". */
  base: string
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** <head> tags for one prerendered page: title, description, social cards, hreflang, JSON-LD. */
export function renderHead({ page, lang, siteUrl, base }: HeadOptions): string {
  const title = page === '404' ? `404 — ${profile.name}` : translate(ui.meta.title, lang)
  const description = translate(ui.meta.description, lang)
  // Absolute when the public URL is known (CI), root-relative otherwise.
  const abs = (path: string) => (siteUrl ? `${siteUrl}/${path}` : `${base}${path}`)
  const path = lang === 'fr' ? 'fr/' : ''

  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<meta name="author" content="${esc(profile.name)}" />`,
    `<meta name="color-scheme" content="light dark" />`,
    `<meta name="theme-color" content="#f4f2ec" media="(prefers-color-scheme: light)" />`,
    `<meta name="theme-color" content="#131312" media="(prefers-color-scheme: dark)" />`,
  ]

  if (page === '404') {
    tags.push(`<meta name="robots" content="noindex" />`)
    return tags.join('\n    ')
  }

  const url = abs(path)
  // Canonical, hreflang and og:url must be absolute: only emitted when the public URL is known.
  if (siteUrl) {
    tags.push(
      `<link rel="canonical" href="${url}" />`,
      `<link rel="alternate" hreflang="en" href="${abs('')}" />`,
      `<link rel="alternate" hreflang="fr" href="${abs('fr/')}" />`,
      `<link rel="alternate" hreflang="x-default" href="${abs('')}" />`,
      `<meta property="og:url" content="${url}" />`,
    )
  }
  tags.push(
    `<meta property="og:type" content="profile" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:image" content="${abs('og-image.png')}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(`${profile.name} — ${translate(profile.role, lang)}`)}" />`,
    `<meta property="og:locale" content="${lang === 'fr' ? 'fr_FR' : 'en_GB'}" />`,
    `<meta property="og:locale:alternate" content="${lang === 'fr' ? 'en_GB' : 'fr_FR'}" />`,
    `<meta property="profile:first_name" content="${esc(profile.givenName)}" />`,
    `<meta property="profile:last_name" content="${esc(profile.familyName)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${JSON.stringify(jsonLd(lang, url)).replace(/</g, '\\u003c')}</script>`,
  )
  return tags.join('\n    ')
}

function jsonLd(lang: Lang, url: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    givenName: profile.givenName,
    familyName: profile.familyName,
    jobTitle: translate(profile.role, lang),
    url,
    email: `mailto:${profile.contact.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: profile.location.city,
      addressCountry: profile.location.countryCode,
    },
    affiliation: profile.education
      .filter((e) => e.end >= __BUILD__.updated.slice(0, 7))
      .map((e) => ({ '@type': 'CollegeOrUniversity', name: e.school })),
    knowsLanguage: profile.languages.map((l) => l.code.toLowerCase()),
    knowsAbout: profile.skills.flatMap((g) => g.items.map((i) => i.name)),
    sameAs: profile.contact.links.map((l) => l.href),
  }
}
