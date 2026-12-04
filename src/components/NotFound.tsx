import { ui } from '../content/ui'
import { translate } from '../lib/i18n'
import { Icon } from './Icon'
import { RunningHead } from './RunningHead'
import './NotFound.css'

/** GitHub Pages serves this for any unknown URL. Bilingual (French first), since we can't know which was meant. */
export function NotFound() {
  const base = import.meta.env.BASE_URL
  return (
    <>
      <RunningHead showSection={false} />
      <main className="page not-found" id="content">
        <div className="row">
          <p className="m mono not-found__code">
            ERR <span>404</span>
          </p>
          <div className="c">
            <h1 className="not-found__title">{translate(ui.notFound.title, 'fr')}</h1>
            <p className="prose">{translate(ui.notFound.text, 'fr')}</p>
            <p>
              <a className="arrow-link" href={base}>
                {translate(ui.notFound.back, 'fr')}
                <Icon name="arrow-right" />
              </a>
            </p>
            <hr className="not-found__rule" />
            <div lang="en">
              <p className="not-found__title not-found__title--second">{translate(ui.notFound.title, 'en')}</p>
              <p className="prose">{translate(ui.notFound.text, 'en')}</p>
              <p>
                <a className="arrow-link" href={`${base}en/`}>
                  {translate(ui.notFound.back, 'en')}
                  <Icon name="arrow-right" />
                </a>
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
