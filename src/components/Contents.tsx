import { profile } from '../content/profile'
import { sections, ui, type SectionId } from '../content/ui'
import { useLang, useT } from '../lib/i18n'
import { formatBytes, pad2 } from '../lib/format'
import { Icon } from './Icon'
import './Contents.css'

function useCounts(): Partial<Record<SectionId, string>> {
  const t = useT()
  const tools = profile.skills.reduce((n, g) => n + g.items.length, 0)
  const channels = 1 + (profile.contact.phone ? 1 : 0) + profile.contact.links.length
  const pad = pad2
  return {
    overview: '2021–2027',
    experience: `${pad(profile.experience.length)} ${t(ui.entries)}`,
    projects: `${pad(profile.projects.length)} ${t(ui.projectsCount)}`,
    toolkit: `${pad(tools)} ${t(ui.toolsCount)}`,
    education: `${pad(profile.education.length)} ${t(ui.schoolsCount)}`,
    contact: `${pad(channels)} ${t(ui.channels)}`,
  }
}

/** A table of contents with dotted leaders, as in a printed report. */
export function Contents() {
  const t = useT()
  const lang = useLang()
  const counts = useCounts()
  const cv = __BUILD__.cv
  const base = import.meta.env.BASE_URL

  return (
    <nav className="row contents" aria-labelledby="contents-title">
      <h2 className="m label contents__title" id="contents-title">
        {t(ui.contents)}
      </h2>
      <ol className="c contents__list">
        {sections.map((s) => (
          <li key={s.id}>
            <a href={`#${s.id}`}>
              <span className="contents__num">{s.number}</span>
              <span className="contents__name">{t(s.title)}</span>
              <span className="contents__leader" aria-hidden="true" />
              <span className="contents__count">{counts[s.id]}</span>
            </a>
          </li>
        ))}
      </ol>
      {cv && (
        <div className="a contents__cv">
          <a className="file-link" href={`${base}${cv.file}`} download>
            <span className="file-link__icon">
              <Icon name="arrow-down" />
            </span>
            <span>
              <span className="file-link__title">{t(ui.contact.cvLabel)}</span>
              <span className="file-link__meta">
                {t(ui.contact.cvLang)} · {formatBytes(cv.bytes, lang)}
              </span>
            </span>
          </a>
        </div>
      )}
    </nav>
  )
}
