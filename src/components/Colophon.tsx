import { profile } from '../content/profile'
import { ui } from '../content/ui'
import { useT } from '../lib/i18n'
import { Icon } from './Icon'
import './Colophon.css'

export function Colophon() {
  const t = useT()
  const year = __BUILD__.updated.slice(0, 4)

  return (
    <footer className="colophon">
      <div className="row">
        <p className="m label">{t(ui.colophon.title)}</p>
        <div className="c">
          <p className="colophon__text">{t(ui.colophon.text)}</p>
          <p className="colophon__copy small muted">
            © {year} {profile.name}
          </p>
        </div>
        <dl className="a facts colophon__build">
          <div>
            <dt>{t(ui.colophon.build)}</dt>
            <dd className="mono small">
              <span>rev {__BUILD__.commit}</span>
              <span className="muted">{__BUILD__.time.slice(0, 16).replace('T', ' ')} UTC</span>
            </dd>
          </div>
        </dl>
      </div>
      <div className="row colophon__end">
        <p className="m mono small muted">EOF</p>
        <p className="c mono small muted">— {t(ui.colophon.end)} —</p>
        <p className="a colophon__top">
          <a href="#top" className="mono small">
            {t(ui.colophon.top)}
            <Icon name="arrow-up" />
          </a>
        </p>
      </div>
    </footer>
  )
}
