import type { YearMonth } from '../content/types'

/** Months since year 0 — a simple linear scale for periods. */
export function monthIndex(ym: YearMonth): number {
  const [y, m] = ym.split('-').map(Number)
  return y * 12 + (m - 1)
}

export function monthIndexOfDate(date: Date): number {
  return date.getFullYear() * 12 + date.getMonth() + date.getDate() / 31
}

/** Inclusive length of a period, in months (04 → 08 = 5). */
export function durationMonths(start: YearMonth, end: YearMonth): number {
  return monthIndex(end) - monthIndex(start) + 1
}

/** The build timestamp, as a Date — identical on the server and on first client render. */
export function buildDate(): Date {
  return new Date(__BUILD__.time)
}

export function isFuture(ym: YearMonth, now: Date): boolean {
  return monthIndex(ym) + 1 > monthIndexOfDate(now)
}
