import type { Lang } from '../content/types'

export const pad2 = (n: number): string => String(n).padStart(2, '0')

export function formatBytes(bytes: number, lang: Lang): string {
  const kb = Math.round(bytes / 1024)
  return lang === 'fr' ? `${kb} ko` : `${kb} KB`
}

/** "+225 %" / "−91 %" with a true minus sign, localised decimal separator. */
export function formatChange(change: number, lang: Lang): string {
  const sign = change > 0 ? '+' : '−'
  const abs = Math.abs(change).toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-GB', {
    maximumFractionDigits: 1,
  })
  return lang === 'fr' ? `${sign}${abs} %` : `${sign}${abs}%`
}
