import { describe, expect, it } from 'vitest'
import { formatDate, formatDay, formatMonth, formatMonthName, yearMonthIn } from './formatDate'
import { SITE_TIME_ZONE } from './profile'

describe('formatDate', () => {
  // A fixed instant. The timezone is pinned to UTC in vitest.config.ts —
  // formatDate formats in local time, so this instant is 15 September at
  // UTC+12 and the assertions below would fail there.
  const iso = '2026-09-14T12:00:00.000Z'

  it('formats English as month-day-year', () => {
    expect(formatDate(iso, 'en')).toBe('Sep 14, 2026')
  })

  it('formats Chinese with the zh-CN calendar', () => {
    expect(formatDate(iso, 'zh')).toBe('2026年9月14日')
  })

  it('defaults to English when no locale is given', () => {
    expect(formatDate(iso)).toBe(formatDate(iso, 'en'))
  })

  it('formats in a given time zone instead of the local one', () => {
    // 01:30 UTC on the 15th is still the 14th in California.
    const late = '2026-09-15T01:30:00.000Z'
    expect(formatDate(late, 'en')).toBe('Sep 15, 2026')
    expect(formatDate(late, 'en', 'UTC')).toBe('Sep 15, 2026')
    expect(formatDate(late, 'en', 'America/Los_Angeles')).toBe('Sep 14, 2026')
    expect(formatDate(late, 'zh', 'America/Los_Angeles')).toBe('2026年9月14日')
  })

  it("dates the footer's deploy in the site's zone, not the runtime's UTC", () => {
    // An evening deploy in California is already the next day in UTC.
    const deploy = '2026-12-14T03:48:00.000Z'
    expect(formatDate(deploy, 'en')).toBe('Dec 14, 2026')
    expect(formatDate(deploy, 'en', SITE_TIME_ZONE)).toBe('Dec 13, 2026')
    expect(formatDate(deploy, 'zh', SITE_TIME_ZONE)).toBe('2026年12月13日')
  })

  it('treats an unknown locale as English', () => {
    // The implementation only branches on 'zh', so anything else must not
    // silently produce a third format.
    expect(formatDate(iso, 'de')).toBe(formatDate(iso, 'en'))
  })
})

describe('formatMonth', () => {
  it('formats a month and year in each language', () => {
    expect(formatMonth(2026, 9, 'en')).toBe('September 2026')
    expect(formatMonth(2026, 9, 'zh')).toBe('2026年9月')
  })

  it('does not slip into the previous month west of UTC', () => {
    // The first of the month at local midnight is still August in the US.
    const tz = process.env.TZ
    process.env.TZ = 'America/Los_Angeles'
    try {
      expect(formatMonth(2026, 9, 'en')).toBe('September 2026')
    } finally {
      process.env.TZ = tz
    }
  })
})

describe('formatMonthName', () => {
  it('names the month alone', () => {
    expect(formatMonthName(9, 'en')).toBe('September')
    expect(formatMonthName(9, 'zh')).toBe('九月')
  })
})

describe('formatDay', () => {
  it('formats a calendar day in both languages', () => {
    expect(formatDay('2026-09-22', 'en')).toBe('Sep 22, 2026')
    expect(formatDay('2026-09-22', 'zh')).toBe('2026年9月22日')
  })

  // A bare date parses as UTC midnight, which is still the day before west of
  // Greenwich; formatDate would print 21 September in California.
  it('keeps the day west of Greenwich', () => {
    const tz = process.env.TZ
    process.env.TZ = 'America/Los_Angeles'
    try {
      expect(formatDate('2026-09-22', 'en')).toBe('Sep 21, 2026')
      expect(formatDay('2026-09-22', 'en')).toBe('Sep 22, 2026')
    } finally {
      process.env.TZ = tz
    }
  })
})

describe('yearMonthIn', () => {
  // 21:30 on New Year's Eve in California is 05:30 on 1 January in UTC, the
  // zone Vercel renders in. The archive and the sidebar group by this.
  const newYearsEve = '2027-01-01T05:30:00.000Z'

  it("groups a Pacific New Year's Eve post under December of that year", () => {
    expect(yearMonthIn(newYearsEve, SITE_TIME_ZONE)).toEqual({ year: 2026, month: 12 })
    expect(formatDate(newYearsEve, 'en', SITE_TIME_ZONE)).toBe('Dec 31, 2026')
    expect(formatDate(newYearsEve, 'zh', SITE_TIME_ZONE)).toBe('2026年12月31日')
  })

  it('would have put it in January of the next year in UTC', () => {
    expect(yearMonthIn(newYearsEve, 'UTC')).toEqual({ year: 2027, month: 1 })
  })

  it('does not depend on the runtime zone', () => {
    const tz = process.env.TZ
    process.env.TZ = 'Asia/Shanghai'
    try {
      expect(yearMonthIn(newYearsEve, SITE_TIME_ZONE)).toEqual({ year: 2026, month: 12 })
    } finally {
      process.env.TZ = tz
    }
  })

  it('keeps the month across a daylight-saving change', () => {
    // 1 April 06:59 UTC is still 31 March in California (PDT, UTC-7).
    expect(yearMonthIn('2026-04-01T06:59:00.000Z', SITE_TIME_ZONE)).toEqual({ year: 2026, month: 3 })
    expect(yearMonthIn('2026-04-01T07:00:00.000Z', SITE_TIME_ZONE)).toEqual({ year: 2026, month: 4 })
  })
})
