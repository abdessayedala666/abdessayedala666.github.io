import type { Point } from '../content/types'
import { useT } from '../lib/i18n'

/** Bulleted notes with a mono label: "Model compression — …". */
export function Points({ points }: { points: Point[] }) {
  const t = useT()
  return (
    <ul className="points">
      {points.map((p, i) => (
        <li key={i}>
          <span className="points__label">{t(p.label)}</span>
          <span className="points__text">{t(p.text)}</span>
        </li>
      ))}
    </ul>
  )
}

/** A comma-free list of tool names, as small mono tags. */
export function StackList({ items }: { items: string[] }) {
  return (
    <ul className="stack">
      {items.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ul>
  )
}
