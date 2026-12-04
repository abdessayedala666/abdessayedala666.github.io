import { createContext, useContext, type ReactNode } from 'react'
import type { L, Lang } from '../content/types'

const NBSP = ' '
const NNBSP = ' '

/**
 * Typographic clean-up applied to every translated string, so content can be
 * written with plain spaces ("86 %") in both languages:
 * - English: "86 %" becomes "86%";
 * - French: narrow no-break space before high punctuation and %;
 * - both: numbers stay attached to their unit (no "520 / MB" line breaks).
 */
export function typeset(text: string, lang: Lang): string {
  let out = text
  if (lang === 'fr') {
    out = out.replace(/ ([:;?!%»])/g, `${NNBSP}$1`).replace(/« /g, `«${NNBSP}`)
  } else {
    out = out.replace(/(\d) %/g, '$1%').replace(/end-of-studies/g, 'end\u2011of\u2011studies')
  }
  return out.replace(/(\d) (MB|Mo|ms|s\b|req\/s|mo\b|mois\b|months\b)/g, `$1${NBSP}$2`)
}

const LangContext = createContext<Lang>('en')

export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>
}

export function useLang(): Lang {
  return useContext(LangContext)
}

/** Returns a translator bound to the current language. */
export function useT() {
  const lang = useLang()
  return function t(value: L): string {
    return typeset(value[lang], lang)
  }
}

/** Untyped-language helper for non-React code (head tags, prerender). */
export function translate(value: L, lang: Lang): string {
  return typeset(value[lang], lang)
}
