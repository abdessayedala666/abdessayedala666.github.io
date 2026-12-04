import type { ReactNode } from 'react'
import './figures.css'

/**
 * Tiny drawing kit for architecture figures: boxes, dashed groups and arrows
 * on a dot grid. Everything strokes with currentColor, so themes just work.
 */
export function Diagram({
  id,
  width,
  height,
  title,
  desc,
  children,
}: {
  /** Unique, URL-safe id used for the title, pattern and marker references. */
  id: string
  width: number
  height: number
  title: string
  desc: string
  children: ReactNode
}) {
  return (
    <svg
      className="diagram"
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-labelledby={`${id}-t ${id}-d`}
      preserveAspectRatio="xMidYMid meet"
    >
      <title id={`${id}-t`}>{title}</title>
      <desc id={`${id}-d`}>{desc}</desc>
      <defs>
        <pattern id={`${id}-grid`} width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.7" className="diagram__grid-dot" />
        </pattern>
        <marker
          id={`${id}-arrow`}
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M1 1.5 9 5 1 8.5" className="diagram__arrowhead" />
        </marker>
      </defs>
      <rect width={width} height={height} fill={`url(#${id}-grid)`} />
      <g style={{ ['--arrow' as string]: `url(#${id}-arrow)` }}>{children}</g>
    </svg>
  )
}

export function Box({
  x,
  y,
  w,
  h,
  label,
  sub,
  tone = 'default',
}: {
  x: number
  y: number
  w: number
  h: number
  label: string
  sub?: string
  tone?: 'default' | 'strong'
}) {
  const cx = x + w / 2
  const cy = y + h / 2
  return (
    <g className={`diagram__box diagram__box--${tone}`}>
      <rect x={x + 0.5} y={y + 0.5} width={w} height={h} />
      <text x={cx} y={sub ? cy - 4 : cy + 4} className="diagram__label" textAnchor="middle">
        {label}
      </text>
      {sub && (
        <text x={cx} y={cy + 13} className="diagram__sub" textAnchor="middle">
          {sub}
        </text>
      )}
    </g>
  )
}

export function Group({
  x,
  y,
  w,
  h,
  label,
}: {
  x: number
  y: number
  w: number
  h: number
  label: string
}) {
  // Mono at 10px: 6px advance + 0.6px tracking per character.
  const labelWidth = label.length * 6.6 + 10
  return (
    <g className="diagram__group">
      <rect x={x + 0.5} y={y + 0.5} width={w} height={h} />
      <rect x={x + 5} y={y - 6} width={labelWidth} height={13} className="diagram__label-bg" />
      <text x={x + 10} y={y + 0.5} className="diagram__group-label">
        {label}
      </text>
    </g>
  )
}

export function Arrow({
  d,
  label,
  lx,
  ly,
  anchor = 'middle',
  head = true,
}: {
  d: string
  label?: string
  lx?: number
  ly?: number
  anchor?: 'start' | 'middle' | 'end'
  head?: boolean
}) {
  return (
    <g className="diagram__edge">
      <path d={d} style={head ? { markerEnd: 'var(--arrow)' } : undefined} />
      {label && lx !== undefined && ly !== undefined && (
        <text x={lx} y={ly} className="diagram__edge-label" textAnchor={anchor}>
          {label}
        </text>
      )}
    </g>
  )
}

export function Note({ x, y, children }: { x: number; y: number; children: string }) {
  return (
    <text x={x} y={y} className="diagram__note">
      {children}
    </text>
  )
}
