import type { Lang } from './content/types'
import { ui } from './content/ui'
import { Contact } from './components/Contact'
import { Education } from './components/Education'
import { Experience } from './components/Experience'
import { Languages } from './components/Languages'
import { Masthead } from './components/Masthead'
import { NotFound } from './components/NotFound'
import { Projects } from './components/Projects'
import { RunningHead } from './components/RunningHead'
import { Toolkit } from './components/Toolkit'
import { LangProvider, useT } from './lib/i18n'
import { useReveal } from './lib/reveal'

export type PageId = 'home-en' | 'home-fr' | '404'

/** French is the default language (served at /), English lives at /en/. */
export const pages: { id: PageId; lang: Lang; file: string; path: string }[] = [
  { id: 'home-fr', lang: 'fr', file: 'index.html', path: '' },
  { id: 'home-en', lang: 'en', file: 'en/index.html', path: 'en/' },
  { id: '404', lang: 'fr', file: '404.html', path: '404.html' },
]

function Home() {
  const t = useT()
  useReveal()
  return (
    <>
      <a className="skip-link" href="#content">
        {t(ui.skip)}
      </a>
      <RunningHead />
      <main className="page" id="content" tabIndex={-1}>
        <Masthead />
        <Education />
        <Experience />
        <Projects />
        <Toolkit />
        <Languages />
        <Contact />
      </main>
    </>
  )
}

export function App({ page }: { page: PageId }) {
  const lang = pages.find((p) => p.id === page)?.lang ?? 'en'
  return <LangProvider lang={lang}>{page === '404' ? <NotFound /> : <Home />}</LangProvider>
}
