import { profile } from '../content/profile'
import { ui } from '../content/ui'
import type { Language } from '../content/types'
import { pad2 } from '../lib/format'
import { useT } from '../lib/i18n'
import { Section } from './Section'
import './Languages.css'

const CEFR = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const

/** Six cells, filled up to the CEFR level — the text label carries the meaning. */
function LevelMeter({ lang }: { lang: Language }) {
  const t = useT()
  const filled = lang.level === 'native' ? CEFR.length : CEFR.indexOf(lang.level) + 1
  return (
    <span className="level">
      <span className="level__cells" aria-hidden="true">
        {CEFR.map((c, i) => (
          <span key={c} className={i < filled ? 'is-on' : undefined} />
        ))}
      </span>
      <span className="level__text mono">
        {lang.level === 'native' ? t(ui.languageLevel.native) : `${t(ui.languageLevel.cefr)} ${lang.level}`}
      </span>
    </span>
  )
}

export function Languages() {
  const t = useT()
  return (
    <Section id="languages" meta={`${pad2(profile.languages.length)} ${t(ui.languagesCount)}`}>
      <div className="row languages-list">
        <ul className="c languages">
          {profile.languages.map((l) => (
            <li key={l.code}>
              <span className="languages__name">
                {t(l.name)}
                {l.note && <span className="languages__note mono">{t(l.note)}</span>}
              </span>
              <LevelMeter lang={l} />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
