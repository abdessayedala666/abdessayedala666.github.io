import { useEffect, useState, type CSSProperties } from 'react'
import { profile } from '../content/profile'
import { ui } from '../content/ui'
import type { L, YearMonth } from '../content/types'
import { buildDate, monthIndex, monthIndexOfDate } from '../lib/dates'
import { useT } from '../lib/i18n'
import './Timeline.css'

const START_YEAR = 2021
const END_YEAR = 2028 // exclusive: the axis runs to 1 January 2028
const DOMAIN = [START_YEAR * 12, END_YEAR * 12] as const

const pct = (m: number) =>
  ((Math.min(Math.max(m, DOMAIN[0]), DOMAIN[1]) - DOMAIN[0]) / (DOMAIN[1] - DOMAIN[0])) * 100

interface Row {
  key: string
  href: string
  label: string
  detail: L
  start: YearMonth
  /** null = ongoing (ends today). */
  end: YearMonth | null
  open?: boolean
}

interface Group {
  key: string
  title: L
  rows: Row[]
}

function useGroups(): Group[] {
  const edu = [...profile.education].sort((a, b) => monthIndex(a.start) - monthIndex(b.start))
  const work = [...profile.experience].sort((a, b) => monthIndex(a.start) - monthIndex(b.start))
  return [
    {
      key: 'education',
      title: ui.timeline.groups.education,
      rows: edu.map((e) => ({
        key: e.anchor,
        href: `#${e.anchor}`,
        label: e.schoolShort,
        detail: e.degree,
        start: e.start,
        end: e.end,
      })),
    },
    {
      key: 'work',
      title: ui.timeline.groups.work,
      rows: work.map((x) => ({
        key: x.anchor,
        href: `#${x.anchor}`,
        label: x.org,
        detail: x.role,
        start: x.start,
        end: x.end,
      })),
    },
    {
      key: 'next',
      title: ui.timeline.groups.next,
      rows: [
        {
          key: 'pfe',
          href: '#contact',
          label: 'PFE',
          detail: ui.timeline.pfeNote,
          start: profile.status.from,
          end: profile.status.until,
          open: true,
        },
      ],
    },
  ]
}

function Bar({ row, today }: { row: Row; today: number }) {
  const start = monthIndex(row.start)
  // Inclusive end month: a period ending "2026-08" runs to the end of August.
  const end = row.end ? monthIndex(row.end) + 1 : today
  const left = pct(start)
  const width = pct(end) - left

  if (row.open) {
    return <span className="tl-bar tl-bar--open" style={{ left: `${left}%`, width: `${width}%` }} />
  }

  // Split at today: solid for what is done, light for what is scheduled.
  const split = Math.min(Math.max(today, start), end)
  const done = ((split - start) / (end - start)) * 100
  const style = { left: `${left}%`, width: `${width}%`, '--done': `${done}%` } as CSSProperties
  return <span className="tl-bar" style={style} />
}

/** Fig. 1 — a Gantt-style overview of studies and work. */
export function Timeline() {
  const t = useT()
  const groups = useGroups()

  // Server and first client render use the build date; then switch to the real date.
  const [now, setNow] = useState(buildDate)
  useEffect(() => setNow(new Date()), [])
  const today = monthIndexOfDate(now)
  const years = Array.from({ length: END_YEAR - START_YEAR }, (_, i) => START_YEAR + i)
  // Row index across all groups, used to stagger the bars as they draw in.
  const rowOffset = groups.map((_, gi) => groups.slice(0, gi).reduce((n, g) => n + g.rows.length, 0))
  const todayLabel = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`

  return (
    <div className="row timeline">
      <figure className="w figure">
        <div className="tl" style={{ '--t': pct(today) / 100 } as CSSProperties}>
          <div className="tl-axis" aria-hidden="true">
            <span className="tl-axis__spacer" />
            <span className="tl-axis__track">
              {years.map((y) => (
                <span key={y} className="tl-axis__year" style={{ left: `${pct(y * 12)}%` }}>
                  {y}
                </span>
              ))}
            </span>
          </div>

          {groups.map((g, gi) => (
            <div className="tl-group" key={g.key} role="group" aria-labelledby={`tl-${g.key}`}>
              <p className="tl-group__title label" id={`tl-${g.key}`}>
                {t(g.title)}
              </p>
              <ol className="tl-rows">
                {g.rows.map((row, ri) => (
                  <li
                    className={`tl-row${row.open ? ' tl-row--open' : ''}`}
                    key={row.key}
                    style={{ '--row': rowOffset[gi] + ri } as CSSProperties}
                  >
                    <a className="tl-row__label" href={row.href}>
                      <span className="tl-row__name">{row.label}</span>
                      <span className="tl-row__dates mono">
                        {row.start} – {row.end ?? t(ui.present)}
                      </span>
                      <span className="sr-only">{t(row.detail)}</span>
                    </a>
                    <span className="tl-row__track" aria-hidden="true">
                      <Bar row={row} today={today} />
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          ))}

          <div className="tl-foot" aria-hidden="true">
            <span className="tl-axis__spacer" />
            <span className="tl-foot__track">
              <span className="tl-today__label">
                {t(ui.timeline.today)} · {todayLabel}
              </span>
            </span>
          </div>
        </div>

        <figcaption className="caption">
          <span className="caption__fig">{t(ui.fig)} 1</span>
          <span>{t(ui.timeline.caption)}</span>
          <span className="tl-legend" aria-hidden="true">
            <span><i className="tl-key tl-key--done" />{t(ui.timeline.done)}</span>
            <span><i className="tl-key tl-key--planned" />{t(ui.timeline.planned)}</span>
            <span><i className="tl-key tl-key--open" />{t(ui.timeline.open)}</span>
          </span>
        </figcaption>
      </figure>
    </div>
  )
}
