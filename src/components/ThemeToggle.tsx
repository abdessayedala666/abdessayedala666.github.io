import { ui } from '../content/ui'
import { useT } from '../lib/i18n'
import { Icon } from './Icon'

type Theme = 'light' | 'dark'
const KEY = 'theme'
const THEME_COLOR: Record<Theme, string> = { light: '#f4f2ec', dark: '#131312' }

function apply(theme: Theme) {
  const root = document.documentElement
  root.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme])
  document.querySelector('meta[name="color-scheme"]')?.setAttribute('content', theme)
}

/**
 * Light by default. The initial theme is set by an inline script in index.html
 * before first paint; labels are switched by CSS from [data-theme], so the
 * prerendered markup never disagrees with the client.
 */
export function ThemeToggle() {
  const t = useT()

  const toggle = () => {
    const next: Theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
    try {
      localStorage.setItem(KEY, next)
    } catch {
      /* private mode: the choice simply isn't remembered */
    }
    // Cross-fade the whole page where the View Transitions API is available.
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (document.startViewTransition && !reduce) {
      document.startViewTransition(() => apply(next))
    } else {
      apply(next)
    }
  }

  return (
    <button type="button" className="theme-toggle" onClick={toggle}>
      <Icon name="contrast" />
      <span className="theme-toggle__to-dark">
        <span aria-hidden="true">{t(ui.theme.toDark)}</span>
        <span className="sr-only">{t(ui.theme.labelToDark)}</span>
      </span>
      <span className="theme-toggle__to-light">
        <span aria-hidden="true">{t(ui.theme.toLight)}</span>
        <span className="sr-only">{t(ui.theme.labelToLight)}</span>
      </span>
    </button>
  )
}
