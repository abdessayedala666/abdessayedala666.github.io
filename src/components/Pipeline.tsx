import type { CSSProperties } from 'react'
import type { L } from '../content/types'
import { ui } from '../content/ui'
import { useLang, useT } from '../lib/i18n'
import { Icon } from './Icon'
import './Pipeline.css'

/** A CI run, drawn as a row of passed stages. Wraps naturally on small screens. */
export function Pipeline({ stages, note, fig }: { stages: L<string[]>; note: L; fig: number }) {
  const t = useT()
  const lang = useLang()
  const list = stages[lang]

  return (
    <figure className="figure pipeline">
      <ol className="pipeline__stages" style={{ '--stages': list.length } as CSSProperties}>
        {list.map((stage, i) => (
          <li key={stage} className="pipeline__stage" style={{ '--i': i } as CSSProperties}>
            <span className="pipeline__check" aria-hidden="true">
              <Icon name="check" />
            </span>
            <span className="pipeline__index mono" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className="pipeline__name mono">{stage}</span>
          </li>
        ))}
      </ol>
      <figcaption className="caption">
        <span className="caption__fig">
          {t(ui.fig)} {fig}
        </span>
        <span>
          {t(ui.pipeline.caption)} — {t(note)}.
        </span>
      </figcaption>
    </figure>
  )
}
