import { profile } from '../content/profile'
import { ui } from '../content/ui'
import type { Experience as Exp } from '../content/types'
import { durationMonths } from '../lib/dates'
import { pad2 } from '../lib/format'
import { useT } from '../lib/i18n'
import { Pipeline } from './Pipeline'
import { Results } from './Results'
import { Section } from './Section'
import { Points, StackList } from './shared'
import './Experience.css'

function Entry({ exp, figs }: { exp: Exp; figs: { results: number; pipeline: number } }) {
  const t = useT()
  const ongoing = exp.end === null

  return (
    <article className={`row entry${ongoing ? ' entry--ongoing' : ''}`} id={exp.anchor}>
      <div className="m entry__margin">
        <p className="entry__dates mono">
          <span>{exp.start}</span>
          <span className="entry__to">{exp.end ?? t(ui.present)}</span>
        </p>
        <p className="entry__duration mono small muted">
          {ongoing ? (
            <span className="entry__live">
              <span className="status__dot status__dot--small" aria-hidden="true" />
              {t(ui.ongoing)}
            </span>
          ) : (
            `${durationMonths(exp.start, exp.end!)} ${t(ui.months)}`
          )}
        </p>
        <p className="entry__id mono small muted">{exp.id}</p>
      </div>

      <div className="c">
        <header className="entry__head">
          <p className="entry__org">
            <span>{exp.org}</span>
            <span className="muted"> — {t(exp.orgNote)}</span>
          </p>
          <h3 className="entry__role">{t(exp.role)}</h3>
        </header>

        <Points points={exp.points} />

        {exp.results && <Results results={exp.results} fig={figs.results} />}
        {exp.pipeline && (
          <Pipeline stages={exp.pipeline.stages} note={exp.pipeline.note} fig={figs.pipeline} />
        )}
      </div>

      <dl className="a facts">
        <div>
          <dt>{t(ui.location)}</dt>
          <dd>{t(exp.location)}</dd>
        </div>
        <div>
          <dt>{t(ui.type)}</dt>
          <dd>{t(exp.kind)}</dd>
        </div>
        <div>
          <dt>{t(ui.stack)}</dt>
          <dd>
            <StackList items={exp.stack} />
          </dd>
        </div>
      </dl>
    </article>
  )
}

const figuresIn = (e: Exp) => (e.results ? 1 : 0) + (e.pipeline ? 1 : 0)

/** Figure numbers continue from Fig. 1 (the chronology), entry by entry. */
const firstFigure = profile.experience.map(
  (_, i) => 2 + profile.experience.slice(0, i).reduce((n, e) => n + figuresIn(e), 0),
)

/** How many figures the experience section uses — projects continue the numbering. */
export const experienceFigureCount = profile.experience.reduce((n, e) => n + figuresIn(e), 0)

export function Experience() {
  const t = useT()
  return (
    <Section id="experience" meta={`${pad2(profile.experience.length)} ${t(ui.entries)}`}>
      <div className="entries">
        {profile.experience.map((exp, i) => {
          const first = firstFigure[i]
          const figs = { results: first, pipeline: first + (exp.results ? 1 : 0) }
          return <Entry key={exp.id} exp={exp} figs={figs} />
        })}
      </div>
    </Section>
  )
}
