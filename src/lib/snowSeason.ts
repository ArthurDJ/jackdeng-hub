/**
 * When the seasonal snowfall runs, and the small decisions around it. Pure,
 * so the edges can be tested; the browser side is src/store/snowStore.ts and
 * src/components/SnowHost.tsx.
 *
 * The window is judged in the visitor's local time, in the browser, after
 * mount. Never on the server: pages are cached (ISR), so a server-side date
 * check would be as old as the cache and would disagree with the client on
 * the day the season starts or ends, which is a hydration mismatch.
 */

export type MonthDay = { month: number; day: number }
export type Season = { start: MonthDay; end: MonthDay }

/** Month is 1–12. Both ends inclusive; the window wraps over New Year. */
export const SNOW_SEASON: Readonly<Season> = {
  start: { month: 12, day: 20 },
  end: { month: 1, day: 1 },
}

/** Whether `date`, read in the runtime's local time zone, is in the window. */
export function isSnowSeason(date: Date, season: Season = SNOW_SEASON): boolean {
  const md = (date.getMonth() + 1) * 100 + date.getDate()
  const start = season.start.month * 100 + season.start.day
  const end = season.end.month * 100 + season.end.day
  return start <= end ? md >= start && md <= end : md >= start || md <= end
}

/**
 * The year the current season started: 1 January 2027 belongs to the 2026
 * season. Keys the "turned off" flag, so a visitor who switched it off in
 * December sees it again next December.
 */
export function snowSeasonYear(date: Date, season: Season = SNOW_SEASON): number {
  const md = (date.getMonth() + 1) * 100 + date.getDate()
  const start = season.start.month * 100 + season.start.day
  const end = season.end.month * 100 + season.end.day
  // Only the January tail of a window that wraps belongs to last year.
  return end < start && md <= end ? date.getFullYear() - 1 : date.getFullYear()
}

/** `?snow=1` forces it on, `?snow=0` off; anything else leaves the date to decide. */
export function parseSnowOverride(search: string): boolean | null {
  const v = new URLSearchParams(search).get('snow')
  return v === '1' ? true : v === '0' ? false : null
}

export const SNOW_STORAGE_PREFIX = 'jd-snow-off-'

/** localStorage key holding "1" while the visitor has it switched off this season. */
export function snowStorageKey(seasonYear: number): string {
  return `${SNOW_STORAGE_PREFIX}${seasonYear}`
}

/**
 * What a page should do, from everything the browser knows.
 *
 * - `available` decides whether the navbar toggle exists at all. Reduced
 *   motion removes it: no snow, and no button for something that would not run.
 * - `enabled` is the visitor's choice, on by default.
 * - `persist` says where that choice lives. In the season it is stored per
 *   season year. When only `?snow=1` makes it available (outside the season)
 *   it stays in memory (`sessionOff`): a tester who switches it off on
 *   13 December must not switch off the real season a week later, which reads
 *   the same key.
 */
export function resolveSnow(input: {
  now: Date
  search: string
  reducedMotion: boolean
  storedOff: (key: string) => boolean
  sessionOff?: boolean
}): { available: boolean; enabled: boolean; persist: boolean; seasonYear: number } {
  const seasonYear = snowSeasonYear(input.now)
  const inSeason = isSnowSeason(input.now)
  const available = !input.reducedMotion && (parseSnowOverride(input.search) ?? inSeason)
  const off = inSeason ? input.storedOff(snowStorageKey(seasonYear)) : (input.sessionOff ?? false)
  return { available, enabled: available && !off, persist: inSeason, seasonYear }
}

/**
 * How many flakes for a viewport, by area: about 11 on a 375×812 phone and
 * the cap of 48 from roughly 1440×900 up. Sparse on purpose; it is a quiet
 * touch on a portfolio, not a snow globe.
 */
export function snowFlakeCount(width: number, height: number): number {
  const n = Math.round((Math.max(0, width) * Math.max(0, height)) / 28_000)
  return Math.min(48, Math.max(8, n))
}

/**
 * Frame pacing for the snowfall loop: at most about 60 frames a second,
 * always on whole display frames. A requestAnimationFrame tick draws when at
 * least `SNOW_FRAME_MS` has passed since the last drawn one.
 *
 * The threshold sits 2 ms under 1000/60 so a tick whose timestamp lands a
 * hair early still counts, and so the loop settles on an even cadence of
 * every 1st, 2nd or 3rd vsync rather than a mix: 60, 120 and 240 Hz draw 60
 * a second, 100 Hz 50, 144 Hz 48, 165 Hz 55, 75 Hz 37.5. A "next due time"
 * accumulator would average 60 everywhere but alternate gaps (10/20 ms on
 * 100 Hz), which reads as judder on slowly falling flakes. Waiting for a
 * full 1000/60 instead would halve 60 Hz screens whenever a tick came early.
 * Motion is time-based (dt), so the rate changes smoothness, not speed.
 */
export const SNOW_FRAME_MS = 1000 / 60 - 2

export function snowFrameDue(sinceLastDraw: number): boolean {
  return sinceLastDraw >= SNOW_FRAME_MS
}
