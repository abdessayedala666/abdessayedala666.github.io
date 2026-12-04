import type { ReactNode } from 'react'
import { sections, type SectionId } from '../content/ui'
import { useT } from '../lib/i18n'
import './Section.css'

interface Props {
  id: SectionId
  /** Short figure shown at the right of the header, e.g. "2 entries". */
  meta?: ReactNode
  /** Extra content under the section label, in the margin column. */
  margin?: ReactNode
  children: ReactNode
}

/** A numbered section: hairline, margin label, serif title, then content rows. */
export function Section({ id, meta, margin, children }: Props) {
  const t = useT()
  const s = sections.find((x) => x.id === id)!
  const headingId = `${id}-title`

  return (
    <section className="section" id={id} aria-labelledby={headingId}>
      <header className="row section__head">
        <div className="m section__label">
          <span className="section__num">{s.number}</span>
          <span className="label">{t(s.kicker)}</span>
          {margin}
        </div>
        <div className="c">
          <h2 className="section__title" id={headingId}>
            {t(s.title)}
          </h2>
          <p className="section__desc">{t(s.description)}</p>
        </div>
        {meta && <p className="a section__meta mono small muted">{meta}</p>}
      </header>
      {children}
    </section>
  )
}
