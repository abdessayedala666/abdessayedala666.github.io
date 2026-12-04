# Ala Abdessayed — Logbook

Personal site of **Ala Abdessayed**, DevOps & Cloud engineering student at IMT Atlantique and SUP’COM.

The site is laid out like an engineering logbook rather than a résumé template: numbered sections in an editorial three-column grid, a chronology chart, experience written as log entries, projects documented as short case studies with architecture figures, and a toolkit indexed back to the entries where each tool was used.

- **Bilingual**: French at `/` (the default), English at `/en/`, with switching that keeps your place on the page.
- **Static and fast**: every page is prerendered to HTML at build time and then hydrated, so content shows before any JavaScript runs.
- **Light by default**, with a dark theme one click away. The choice is remembered and applied with no flash on load.
- **Quiet motion**: the masthead settles in on load, sections and figures draw in as you scroll, the section you jump to is marked briefly, and the language switch cross-fades. All of it is turned off when the system asks for reduced motion.
- **Accessible**: semantic landmarks, a skip link, visible focus, figures with text alternatives, reduced-motion support.
- **No backend, trackers or cookies.** Fonts are self-hosted.

## Stack

| | |
|---|---|
| UI | React 19, TypeScript |
| Build | Vite, plus a small prerender step (`scripts/`) |
| Type | Newsreader (text) and IBM Plex Mono (labels), self-hosted via Fontsource, Latin subset |
| Hosting | GitHub Pages, deployed by GitHub Actions |

## Getting started

Requirements: **Node.js 22.12 or newer** (see `.nvmrc`) and npm.

```bash
git clone https://github.com/<your-user>/<your-repo>.git
cd <your-repo>
npm install
npm run dev        # http://localhost:5173 (English version at /en/)
```

| Command | What it does |
|---|---|
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Type-check, build, and prerender every page into `dist/` |
| `npm run preview` | Serve `dist/` locally, as it will be served in production |
| `npm run typecheck` | TypeScript only |

## Deploying to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`. It reads the correct base path for your repository automatically, so there is nothing to edit.

1. **Create a repository** on GitHub. Pick the name according to the URL you want:
   - `<your-user>.github.io` → the site is served at `https://<your-user>.github.io/`
   - any other name, e.g. `portfolio` → served at `https://<your-user>.github.io/portfolio/`
2. **Push this project** to the `main` branch:
   ```bash
   git init -b main          # skip if the folder is already a git repository
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/<your-user>/<your-repo>.git
   git push -u origin main
   ```
3. **Enable Pages**: on GitHub, open *Settings → Pages* and under *Build and deployment → Source*, choose **GitHub Actions**. Do not leave it on *Deploy from a branch*: GitHub would then publish the raw source files (`index.html` pointing at `/src/main.tsx`) instead of the build, and every other page, such as `/en/`, would return a 404.
4. **Run it**: open the *Actions* tab. If the first run started before Pages was enabled, re-run it with *Run workflow*. When it finishes, the URL is shown on the run and under *Settings → Pages*.

From then on, every push to `main` redeploys the site.

**Custom domain**: add it under *Settings → Pages → Custom domain* and set up the DNS records GitHub lists there. The workflow picks up the new URL on the next run.

### How the base path works

GitHub Pages serves project sites from a sub-path (`/<repo>/`). In CI, `actions/configure-pages` provides the right path and public URL, and the workflow passes them to the build as:

- `BASE_PATH`: `/` or `/<repo>/`, used for every asset and link
- `SITE_URL`: e.g. `https://<your-user>.github.io/<repo>`, used for canonical URLs, `hreflang`, the social card and `sitemap.xml`

To reproduce a production build locally:

```bash
BASE_PATH=/portfolio/ SITE_URL=https://<your-user>.github.io/portfolio npm run build
BASE_PATH=/portfolio/ npm run preview   # then open http://localhost:4173/portfolio/
```

## Editing the content

All content lives in **`src/content/profile.ts`**: identity, introduction, experience, projects, skills, education and contact details. Each piece of text is written once per language (`{ en: '…', fr: '…' }`). French typography (narrow no-break spaces before `:` `;` `%` and so on) is applied automatically, so write plain spaces.

| To change… | Edit |
|---|---|
| Any content | `src/content/profile.ts` |
| Section titles, labels, metadata text | `src/content/ui.ts` |
| The downloadable CV | Replace the PDF in `public/cv/`. The first PDF in that folder is linked and its size is shown automatically. |
| Hide the phone number | Set `contact.phone` to `null` in `profile.ts` |
| Project repository or demo links | Fill `links: [{ label: { en, fr }, href }]` on a project |
| Toolkit cross-references | A tool links to every entry whose `stack` list contains exactly its name |
| Colours, type scale, grid | `src/styles/tokens.css` |
| Social preview image | `scripts/assets/og-image.html`. The regeneration command is in the file header. |

“Last updated” and the revision shown on the page come from the latest git commit, so they update on every deploy.

## Project structure

```
.github/workflows/deploy.yml   Build and deploy to GitHub Pages
public/                        Favicons, social card, CV (copied as-is)
scripts/
  build.mjs                    Client build → SSR build → prerender
  prerender.mjs                Writes index.html, en/index.html, 404.html, sitemap, robots
  assets/og-image.html         Template for the social preview card
src/
  content/                     profile.ts (content), ui.ts (interface copy), types.ts
  components/                  One component per section, each with its stylesheet
    figures/                   Architecture diagrams and their small SVG kit
  lib/                         i18n, dates, formatting, hooks, scroll reveal
  styles/                      Tokens, base, grid, shared pieces, motion
  App.tsx                      Page assembly and route list
  entry-server.tsx             Server renderer used by the prerender step
  main.tsx                     Browser entry (hydration)
  head.ts                      <head> tags: SEO, Open Graph, hreflang, JSON-LD
```

## How it works

- **Prerendering.** `npm run build` builds the client bundle, then a server bundle of the same components, and renders each route (`/`, `/en/`, `/404.html`) to static HTML. The browser hydrates that HTML. Values that depend on the visitor's clock (local time, the "today" marker) start from the build time and update after hydration, so the markup always matches.
- **Theme.** Light unless the visitor chose dark. A tiny inline script in `index.html` applies the saved choice before first paint. Colours use CSS `light-dark()`.
- **Motion.** `src/styles/motion.css` holds every animation, gated on `prefers-reduced-motion: no-preference`. `src/lib/reveal.ts` marks blocks below the fold and reveals them once with an `IntersectionObserver`, so content is never hidden without JavaScript. Page-to-page changes use cross-document View Transitions where the browser supports them.
- **Reading progress.** The hairline under the running head is a CSS scroll-driven animation, with no JavaScript. Browsers without support simply don't show it.
- **404.** GitHub Pages serves `404.html` for unknown URLs. It is prerendered in the same style.

---

Content © Ala Abdessayed. All rights reserved.
