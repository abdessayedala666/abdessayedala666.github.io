export type Lang = 'en' | 'fr'

/** A value written once per language. */
export type L<T = string> = Record<Lang, T>

/** Year and month, e.g. "2026-04". */
export type YearMonth = `${number}-${number}${number}`

export interface Point {
  /** Short heading for the bullet. */
  label: L
  text: L
}

export interface Result {
  metric: L
  /** What the metric was measured on. */
  scope: L
  /** Relative change in percent: -91 means "reduced by 91 %". */
  change: number
  /** Extra figure reported next to the change, as written in the CV. */
  detail?: L
}

export interface Experience {
  id: string
  anchor: string
  org: string
  orgNote: L
  role: L
  kind: L
  location: L
  start: YearMonth
  /** null = ongoing. */
  end: YearMonth | null
  points: Point[]
  results?: Result[]
  pipeline?: { stages: L<string[]>; note: L }
  /** Tools used — cross-referenced by the toolkit index. */
  stack: string[]
}

export interface Spec {
  key: L
  value: L
}

export interface Project {
  id: string
  anchor: string
  title: L
  shortTitle: L
  kind: L
  summary: L
  specs: Spec[]
  points: Point[]
  stack: string[]
  figure: 'cluster' | 'cloud'
  /** Add repository or demo URLs here; nothing is rendered when empty. */
  links: { label: L; href: string }[]
}

export interface SkillGroup {
  group: L
  note?: L
  items: { name: string; detail?: string }[]
}

export interface Education {
  anchor: string
  school: string
  schoolShort: string
  degree: L
  country: L
  start: YearMonth
  end: YearMonth
  note?: L
}

export interface Credential {
  name: string
  value: L
  note: L
}

export interface Language {
  name: L
  code: string
  /** CEFR level, or "native". */
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2' | 'native'
  note?: L
}

export interface Profile {
  name: string
  givenName: string
  familyName: string
  role: L
  location: {
    city: string
    country: L
    countryCode: string
    coords: string
    timeZone: string
  }
  status: {
    label: L
    seeking: L
    duration: L
    from: YearMonth
    /** Approximate end of the internship window, used by the chronology. */
    until: YearMonth
  }
  intro: { lede: L; body: L[] }
  contact: {
    email: string
    /** Set to null to hide the phone number from the site. */
    phone: { display: string; href: string } | null
    links: { label: string; handle: string; href: string }[]
  }
  experience: Experience[]
  projects: Project[]
  skills: SkillGroup[]
  education: Education[]
  credentials: Credential[]
  languages: Language[]
}
