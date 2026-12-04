import type { CSSProperties } from 'react'
import type { Result } from '../content/types'
import { ui } from '../content/ui'
import { formatChange } from '../lib/format'
import { useLang, useT } from '../lib/i18n'
import './Results.css'

/** Index scale: before = 100, so every metric shares one honest axis. */
const MAX = 350
const TICKS = [0, 100, 200, 300]
const x = (v: number) => `${(v / MAX) * 100}%`

/**
 * Before → after dumbbells. Hollow marker = before (100), filled = after.
 * Every value is also printed as text in the row, so nothing depends on the chart.
 */
export function Results({ results, fig }: { results: Result[]; fig: number }) {
  const t = useT()
  const lang = useLang()

  return (
    <figure className="figure results">
      <div className="results__head" aria-hidden="true">
        <span className="label">{t(ui.results.metric)}</span>
        <span className="results__axis">
          {TICKS.map((tick) => (
            <span key={tick} style={{ left: x(tick) }}>
              {tick}
            </span>
          ))}
        </span>
        <span className="label results__num">{t(ui.results.change)}</span>
        <span className="label results__detail">{t(ui.results.detail)}</span>
      </div>

      <ul className="results__list">
        {results.map((r, i) => {
          const after = 100 + r.change
          const lo = Math.min(100, after)
          const hi = Math.max(100, after)
          const style = {
            '--lo': x(lo),
            '--hi': x(hi),
            '--before': x(100),
            '--after': x(after),
            '--i': i,
          } as CSSProperties
          return (
            <li className="results__row" key={i}>
              <span className="results__metric">
                <span className="results__name">{t(r.metric)}</span>
                <span className="results__scope">{t(r.scope)}</span>
              </span>
              <span className="results__plot" style={style} aria-hidden="true">
                <span className="results__grid" />
                <span className="results__span" />
                <span className="results__dot results__dot--before" />
                <span className="results__dot results__dot--after" />
              </span>
              <span className={`results__num mono ${r.change > 0 ? 'is-up' : 'is-down'}`}>
                {formatChange(r.change, lang)}
              </span>
              <span className="results__detail mono">{r.detail ? t(r.detail) : ''}</span>
            </li>
          )
        })}
      </ul>

      <figcaption className="caption">
        <span className="caption__fig">
          {t(ui.fig)} {fig}
        </span>
        <span>{t(ui.results.caption)}</span>
        <span className="results__legend" aria-hidden="true">
          <span>
            <i className="results__key results__key--before" />
            {t(ui.results.before)}
          </span>
          <span>
            <i className="results__key results__key--after" />
            {t(ui.results.after)}
          </span>
        </span>
      </figcaption>
    </figure>
  )
}
