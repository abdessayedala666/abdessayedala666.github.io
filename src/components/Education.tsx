import { profile } from '../content/profile'
import { ui } from '../content/ui'
import { buildDate, isFuture } from '../lib/dates'
import { pad2 } from '../lib/format'
import { useT } from '../lib/i18n'
import { Section } from './Section'
import './Education.css'

export function Education() {
  const t = useT()
  const now = buildDate()

  return (
    <Section id="education" meta={`${pad2(profile.education.length)} ${t(ui.schoolsCount)}`}>
      <div className="entries">
        {profile.education.map((e) => {
          const current = isFuture(e.end, now)
          return (
            <article className="row entry entry--edu" id={e.anchor} key={e.anchor}>
              <div className="m entry__margin">
                <p className="entry__dates mono">
                  <span>{e.start}</span>
                  <span className="entry__to">{e.end}</span>
                </p>
                {current && <p className="mono small muted">{t(ui.inProgress)}</p>}
              </div>
              <div className="c">
                <h3 className="entry__role">{e.schoolShort === e.school ? e.school : e.schoolShort}</h3>
                {e.schoolShort !== e.school && <p className="entry__full muted">{e.school}</p>}
                <p className="entry__degree">{t(e.degree)}</p>
                {e.note && <p className="entry__note">{t(e.note)}</p>}
              </div>
              <dl className="a facts">
                <div>
                  <dt>{t(ui.country)}</dt>
                  <dd>{t(e.country)}</dd>
                </div>
              </dl>
            </article>
          )
        })}
      </div>

      <div className="row credentials">
        <p className="m label">{t(ui.education.credentials)}</p>
        <div className="c credentials__body">
          <ul className="credentials__list">
            {profile.credentials.map((c) => (
              <li key={c.name}>
                <span className="credentials__name">{c.name}</span>
                <span className="credentials__value mono">{t(c.value)}</span>
                <span className="credentials__note muted">{t(c.note)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
