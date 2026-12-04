import { sections, ui } from '../content/ui'
import { profile } from '../content/profile'
import { useActiveSection } from '../lib/hooks'
import { useLang, useT } from '../lib/i18n'
import { ThemeToggle } from './ThemeToggle'
import './RunningHead.css'

const ids = sections.map((s) => s.id)

/**
 * A book-style running head rather than a navbar: who this is, where you are,
 * and two switches. The hairline underneath doubles as a reading-progress rule.
 */
export function RunningHead({ showSection = true }: { showSection?: boolean }) {
  const t = useT()
  const lang = useLang()
  const active = useActiveSection(ids)
  const section = sections.find((s) => s.id === active)
  const base = import.meta.env.BASE_URL
  // Keep the reader's place when switching language.
  const hash = active ? `#${active}` : ''

  return (
    <header className="running-head">
      <div className="page running-head__inner">
        <a className="running-head__name" href={`#top`}>
          <span>{profile.name}</span>
          <span className="running-head__sub" aria-hidden="true">
            / {t(ui.portfolio)}
          </span>
        </a>

        {showSection && (
          <p className="running-head__section" aria-hidden="true">
            <span className="running-head__current" key={section?.id ?? 'index'}>
              {section ? (
                <>
                  <span className="running-head__num">§{section.number}</span>
                  <span className="running-head__title">{t(section.title)}</span>
                </>
              ) : (
                <span className="running-head__title">{t(ui.intro)}</span>
              )}
            </span>
          </p>
        )}

        <div className="running-head__controls">
          <nav className="lang-switch" aria-label={t(ui.language)}>
            <a
              href={`${base}${hash}`}
              hrefLang="fr"
              lang="fr"
              aria-current={lang === 'fr' ? 'page' : undefined}
            >
              FR<span className="sr-only"> — Français</span>
            </a>
            <span aria-hidden="true">/</span>
            <a
              href={`${base}en/${hash}`}
              hrefLang="en"
              lang="en"
              aria-current={lang === 'en' ? 'page' : undefined}
            >
              EN<span className="sr-only"> — English</span>
            </a>
          </nav>
          <ThemeToggle />
        </div>
      </div>
      <div className="running-head__progress" aria-hidden="true" />
    </header>
  )
}
