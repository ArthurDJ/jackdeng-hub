import { describe, expect, it } from 'vitest'
import { initials } from './initials'

describe('initials', () => {
  it.each([
    ['🦊 Fox', '🦊F'],
    ['👩🏽‍💻 Priya', '👩🏽‍💻P'],
    ['  Sam   Lee ', 'SL'],
    ['Jack\u3000Deng', 'JD'],
    ['王秀英', '王'],
    ['𠮷野家', '𠮷'],
    ['Christopher Alexander Montgomery III', 'CM'],
    ['dana', 'D'],
    ['J', 'J'],
  ])('%s → %s', (name, expected) => {
    expect(initials(name)).toBe(expected)
  })

  it('never returns half a surrogate pair', () => {
    for (const name of ['🦊 Fox', '𠮷野家', '👩🏽‍💻 Priya']) {
      expect(initials(name)).not.toMatch(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/)
    }
  })

  it('skips generational suffixes, with or without a dot', () => {
    expect(initials('Martin Luther King Jr.')).toBe('MK')
    expect(initials('John Smith sr')).toBe('JS')
    expect(initials('Henry IV')).toBe('H')
  })

  it('keeps a lone word even if it looks like a suffix', () => {
    expect(initials('II')).toBe('I')
  })

  it('falls back for an empty or blank name', () => {
    expect(initials('')).toBe('?')
    expect(initials('   \u3000 ')).toBe('?')
    expect(initials(null)).toBe('?')
    expect(initials(undefined, '·')).toBe('·')
  })
})
