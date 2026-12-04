/**
 * Hairline icons drawn on a 16-unit grid. The web fonts are subset to Latin,
 * so arrows and symbols are drawn rather than typed.
 */
const paths = {
  'arrow-right': 'M2.5 8h11M9.5 4l4 4-4 4',
  'arrow-up-right': 'M4.5 11.5l7-7M5.5 4.5h6v6',
  'arrow-down': 'M8 2.5v11M4 9.5l4 4 4-4',
  'arrow-up': 'M8 13.5v-11M4 6.5l4-4 4 4',
  check: 'M3 8.5l3 3 7-7',
  copy: 'M5.5 5.5V2.5h8v8h-3M2.5 5.5h8v8h-8z',
} as const

export type IconName = keyof typeof paths | 'contrast'

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg
      className={className ? `icon ${className}` : 'icon'}
      viewBox="0 0 16 16"
      width="16"
      height="16"
      aria-hidden="true"
      focusable="false"
    >
      {name === 'contrast' ? (
        <>
          <circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.25" />
          <path d="M8 2.5a5.5 5.5 0 0 1 0 11z" fill="currentColor" />
        </>
      ) : (
        <path
          d={paths[name]}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      )}
    </svg>
  )
}
