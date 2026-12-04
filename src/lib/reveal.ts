import { useEffect } from 'react'

/** Blocks that slide in as they enter the viewport. */
const SELECTOR = [
  '.section__head',
  '.timeline',
  '.entry',
  '.results',
  '.pipeline',
  '.case__head',
  '.case__figure',
  '.case__notes',
  '.toolkit__group',
  '.credentials',
  '.contact',
  '.colophon > .row',
].join(',')

/**
 * Scroll-reveal, progressive and one-shot:
 * - only blocks that start *below* the fold are hidden, and only once JS runs,
 *   so prerendered content above the fold is never blanked and no-JS shows everything;
 * - each block animates once, when it enters the viewport;
 * - blocks entering together are staggered slightly;
 * - nothing happens when the visitor prefers reduced motion.
 */
export function useReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!('IntersectionObserver' in window)) return

    const fold = window.innerHeight * 0.9
    const targets = [...document.querySelectorAll<HTMLElement>(SELECTOR)].filter(
      (el) => el.getBoundingClientRect().top > fold,
    )

    const io = new IntersectionObserver(
      (entries) => {
        let k = 0
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const el = entry.target as HTMLElement
          el.style.setProperty('--reveal-delay', `${Math.min(k++, 4) * 80}ms`)
          el.classList.add('is-in')
          io.unobserve(el)
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.06 },
    )

    for (const el of targets) {
      el.classList.add('reveal')
      io.observe(el)
    }
    return () => io.disconnect()
  }, [])
}
