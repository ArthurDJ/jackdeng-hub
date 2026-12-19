import { describe, expect, it } from 'vitest'
import {
  SNOW_FRAME_MS,
  snowFrameDue,
  isSnowSeason,
  parseSnowOverride,
  resolveSnow,
  snowFlakeCount,
  snowSeasonYear,
  snowStorageKey,
} from './snowSeason'

// Local-time constructors (month is 0-based): the window is read in the
// visitor's local time, and vitest pins TZ to UTC, so these are exact.
const at = (y: number, m: number, d: number, h = 0, min = 0) => new Date(y, m - 1, d, h, min)

describe('isSnowSeason', () => {
  it('starts at midnight on 20 December', () => {
    expect(isSnowSeason(at(2026, 12, 19, 23, 59))).toBe(false)
    expect(isSnowSeason(at(2026, 12, 20, 0, 0))).toBe(true)
  })

  it('runs through 1 January and stops on the 2nd', () => {
    expect(isSnowSeason(at(2026, 12, 31, 23, 59))).toBe(true)
    expect(isSnowSeason(at(2027, 1, 1, 0, 0))).toBe(true)
    expect(isSnowSeason(at(2027, 1, 1, 23, 59))).toBe(true)
    expect(isSnowSeason(at(2027, 1, 2, 0, 0))).toBe(false)
  })

  it('is off the rest of the year', () => {
    for (const d of [at(2026, 12, 13), at(2026, 7, 1), at(2027, 1, 20), at(2026, 11, 30)]) {
      expect(isSnowSeason(d)).toBe(false)
    }
  })

  it('recurs every year', () => {
    expect(isSnowSeason(at(2030, 12, 25))).toBe(true)
    expect(isSnowSeason(at(2031, 1, 1))).toBe(true)
  })

  it('handles a window that does not wrap', () => {
    const season = { start: { month: 3, day: 1 }, end: { month: 3, day: 5 } }
    expect(isSnowSeason(at(2026, 3, 3), season)).toBe(true)
    expect(isSnowSeason(at(2026, 3, 6), season)).toBe(false)
    expect(isSnowSeason(at(2026, 2, 28), season)).toBe(false)
  })
})

describe('snowSeasonYear', () => {
  it('is the year the season started', () => {
    expect(snowSeasonYear(at(2026, 12, 20))).toBe(2026)
    expect(snowSeasonYear(at(2026, 12, 31, 23, 59))).toBe(2026)
    expect(snowSeasonYear(at(2027, 1, 1, 23, 59))).toBe(2026)
  })

  it('is the current year outside the season (the ?snow=1 override)', () => {
    expect(snowSeasonYear(at(2026, 12, 13))).toBe(2026)
    expect(snowSeasonYear(at(2027, 6, 1))).toBe(2027)
  })
})

describe('parseSnowOverride', () => {
  it('reads ?snow=1 and ?snow=0', () => {
    expect(parseSnowOverride('?snow=1')).toBe(true)
    expect(parseSnowOverride('?snow=0')).toBe(false)
    expect(parseSnowOverride('?a=b&snow=1')).toBe(true)
  })

  it('ignores anything else', () => {
    expect(parseSnowOverride('')).toBeNull()
    expect(parseSnowOverride('?snow=true')).toBeNull()
    expect(parseSnowOverride('?snow')).toBeNull()
  })
})

describe('resolveSnow', () => {
  const never = () => false
  const base = { search: '', reducedMotion: false, storedOff: never }

  it('is unavailable outside the season', () => {
    expect(resolveSnow({ ...base, now: at(2026, 12, 13) })).toMatchObject({ available: false, enabled: false })
  })

  it('is on by default in the season', () => {
    expect(resolveSnow({ ...base, now: at(2026, 12, 24) })).toEqual({ available: true, enabled: true, persist: true, seasonYear: 2026 })
  })

  it('stays off for the season once switched off, keyed by the season year', () => {
    const keys: string[] = []
    const storedOff = (k: string) => { keys.push(k); return k === snowStorageKey(2026) }
    expect(resolveSnow({ ...base, storedOff, now: at(2027, 1, 1) })).toMatchObject({ available: true, enabled: false })
    expect(keys).toEqual(['jd-snow-off-2026'])
    // Next season the old flag no longer matches.
    expect(resolveSnow({ ...base, storedOff, now: at(2027, 12, 20) })).toMatchObject({ available: true, enabled: true })
  })

  it('lets ?snow=1 and ?snow=0 override the date', () => {
    expect(resolveSnow({ ...base, search: '?snow=1', now: at(2026, 12, 13) })).toMatchObject({ available: true, enabled: true })
    expect(resolveSnow({ ...base, search: '?snow=0', now: at(2026, 12, 25) })).toMatchObject({ available: false, enabled: false })
  })

  it('keeps the stored choice under ?snow=1 in the season', () => {
    const storedOff = (k: string) => k === 'jd-snow-off-2026'
    expect(resolveSnow({ ...base, storedOff, search: '?snow=1', now: at(2026, 12, 24) })).toMatchObject({ available: true, enabled: false, persist: true })
  })

  it('keeps a ?snow=1 choice outside the season in memory, never in storage', () => {
    const keys: string[] = []
    const storedOff = (k: string) => { keys.push(k); return true }
    // 13 December: the 2026 key belongs to the real season a week later.
    expect(resolveSnow({ ...base, storedOff, search: '?snow=1', now: at(2026, 12, 13) })).toMatchObject({ available: true, enabled: true, persist: false })
    expect(keys).toEqual([])
    expect(resolveSnow({ ...base, storedOff, search: '?snow=1', sessionOff: true, now: at(2026, 12, 13) })).toMatchObject({ available: true, enabled: false, persist: false })
  })

  it('ignores an in-memory choice once the season itself has started', () => {
    expect(resolveSnow({ ...base, search: '?snow=1', sessionOff: true, now: at(2026, 12, 20) })).toMatchObject({ enabled: true, persist: true })
  })

  it('shows nothing with reduced motion, even when forced', () => {
    expect(resolveSnow({ ...base, reducedMotion: true, now: at(2026, 12, 24) })).toMatchObject({ available: false, enabled: false })
    expect(resolveSnow({ ...base, reducedMotion: true, search: '?snow=1', now: at(2026, 12, 13) })).toMatchObject({ available: false, enabled: false })
  })
})

describe('snowFlakeCount', () => {
  it('scales with the viewport and stays sparse', () => {
    expect(snowFlakeCount(375, 812)).toBe(11)
    expect(snowFlakeCount(1440, 900)).toBe(46)
    expect(snowFlakeCount(2560, 1440)).toBe(48)
    expect(snowFlakeCount(200, 200)).toBe(8)
    expect(snowFlakeCount(0, 0)).toBe(8)
  })
})

describe('snowFrameDue', () => {
  /** Runs the loop's pacing over `seconds` of a `hz` display; returns draws per second and the gaps seen. */
  function pace(hz: number, seconds = 10, jitter: (i: number) => number = () => 0) {
    let drawn = -Infinity
    let draws = 0
    const gaps = new Set<string>()
    const ticks = Math.round(hz * seconds)
    for (let i = 0; i < ticks; i++) {
      const now = (i * 1000) / hz + jitter(i)
      if (!snowFrameDue(now - drawn)) continue
      if (draws) gaps.add((now - drawn).toFixed(2))
      drawn = now
      draws++
    }
    return { fps: draws / seconds, gaps }
  }

  it.each([
    [60, 60],
    [75, 37.5],
    [90, 45],
    [100, 50],
    [120, 60],
    [144, 48],
    [165, 55],
    [240, 60],
  ])('a %i Hz display draws %d frames a second', (hz, fps) => {
    expect(pace(hz).fps).toBeCloseTo(fps, 0)
  })

  it('never draws more than 60 a second on fast displays', () => {
    for (const hz of [120, 144, 165, 240, 360]) expect(pace(hz).fps).toBeLessThanOrEqual(60.5)
  })

  it('keeps an even cadence: one gap length per display rate', () => {
    for (const hz of [60, 100, 120, 144, 165, 240]) expect(pace(hz).gaps.size).toBe(1)
  })

  it('still draws every frame on 60 Hz when ticks land up to 1.5 ms early or late', () => {
    expect(pace(60, 10, (i) => (i % 2 ? 0.75 : -0.75)).fps).toBe(60)
    expect(pace(120, 10, (i) => (i % 2 ? 0.75 : -0.75)).fps).toBeCloseTo(60, 0)
  })

  it('sits under a 60 Hz frame', () => {
    expect(SNOW_FRAME_MS).toBeLessThan(1000 / 60)
    expect(SNOW_FRAME_MS).toBeGreaterThan(1000 / 72)
  })
})
