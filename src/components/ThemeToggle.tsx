import { useEffect } from 'react'
import { ui } from '../content/ui'
import { useT } from '../lib/i18n'
import { Icon } from './Icon'

type Theme = 'light' | 'dark'
const KEY = 'theme'

function stored(): Theme | null {
  try {
    const v = localStorage.getItem(KEY)
    return v === 'light' || v === 'dark' ? v : null
  } catch {
    return null
  }
}

/**
 * The initial theme is set by an inline script in index.html before first paint.
 * Labels are switched by CSS from [data-theme], so the prerendered markup
 * never disagrees with the client.
 */
export function ThemeToggle() {
  const t = useT()

  // Follow the system setting until the visitor makes an explicit choice.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => {
      if (!stored()) document.documentElement.dataset.theme = mq.matches ? 'dark' : 'light'
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const toggle = () => {
    const root = document.documentElement
    const next: Theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
    root.dataset.theme = next
    try {
      localStorage.setItem(KEY, next)
    } catch {
      /* private mode: the choice simply isn't remembered */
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
