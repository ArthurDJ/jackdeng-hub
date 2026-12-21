import { describe, expect, it } from 'vitest'
import { archiveLinks, sortArchive, yearKey } from './projectArchive'

describe('yearKey', () => {
  it('uses the latest year mentioned', () => {
    expect(yearKey('2024')).toBe(2024)
    expect(yearKey('2022–2023')).toBe(2023)
    expect(yearKey('2021 - 2019')).toBe(2021)
  })
  it('treats an open range as ongoing', () => {
    expect(yearKey('2024–')).toBe(Infinity)
    expect(yearKey('2024–present')).toBe(Infinity)
    expect(yearKey('2024 至今')).toBe(Infinity)
  })
  it('has no key without a year', () => {
    expect(yearKey(null)).toBeNull()
    expect(yearKey('  ')).toBeNull()
    expect(yearKey('someday')).toBeNull()
  })
})

describe('sortArchive', () => {
  const row = (name: string, year: string | null, createdAt: string) => ({ name, year, createdAt })

  it('puts ongoing first, then newest year, then rows with no year', () => {
    const rows = [
      row('none-old', null, '2026-01-01'),
      row('2022', '2022', '2026-02-01'),
      row('ongoing', '2024–', '2026-01-01'),
      row('2023', '2021–2023', '2026-01-01'),
      row('none-new', null, '2026-05-01'),
    ]
    expect(sortArchive(rows).map((r) => r.name)).toEqual(['ongoing', '2023', '2022', 'none-new', 'none-old'])
  })

  it('keeps the newest record first within a year', () => {
    const rows = [row('a', '2024', '2026-01-01'), row('b', '2024', '2026-03-01')]
    expect(sortArchive(rows).map((r) => r.name)).toEqual(['b', 'a'])
  })

  it('orders a year by sortOrder before age, unset last', () => {
    const rows = [
      { name: 'skill', year: '2026–', sortOrder: 10, createdAt: '2026-11-07' },
      { name: 'unset', year: '2026–', sortOrder: null, createdAt: '2026-11-08' },
      { name: 'work-old', year: '2026–', sortOrder: 0, createdAt: '2026-04-01' },
      { name: 'work-new', year: '2026–', sortOrder: 0, createdAt: '2026-11-02' },
      { name: 'older-year', year: '2025', sortOrder: 0, createdAt: '2026-01-01' },
    ]
    expect(sortArchive(rows).map((r) => r.name)).toEqual(['work-new', 'work-old', 'skill', 'unset', 'older-year'])
  })

  it('does not change its input', () => {
    const rows = [row('a', null, '2026-01-01'), row('b', '2024', '2026-01-01')]
    sortArchive(rows)
    expect(rows.map((r) => r.name)).toEqual(['a', 'b'])
  })
})

describe('archiveLinks', () => {
  it('lists the live site before the source', () => {
    expect(archiveLinks({ link: 'https://jackdeng.cc', githubLink: 'https://github.com/ArthurDJ/jackdeng-hub' })).toEqual([
      { kind: 'live', url: 'https://jackdeng.cc' },
      { kind: 'github', url: 'https://github.com/ArthurDJ/jackdeng-hub' },
    ])
  })
  it('skips links that are missing or blank', () => {
    expect(archiveLinks({ link: null, githubLink: 'https://github.com/a/b' })).toEqual([{ kind: 'github', url: 'https://github.com/a/b' }])
    expect(archiveLinks({ link: '  ', githubLink: undefined })).toEqual([])
  })
})
