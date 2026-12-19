import { describe, expect, it } from 'vitest'
import { EDUCATION, TIMELINE } from '../../src/lib/profile'
import { renderResumeHtml, resumeBullets } from './resume'

describe('renderResumeHtml', () => {
  const html = renderResumeHtml()

  it('lists every job and every school the site lists', () => {
    for (const { place, role } of TIMELINE) {
      expect(html).toContain(place.replace(/&/g, '&amp;'))
      expect(html).toContain(role.en.replace(/&/g, '&amp;'))
    }
    for (const { school } of EDUCATION) expect(html).toContain(school)
  })

  it('has no phone number', () => {
    expect(html).not.toMatch(/\+?1?[\s-]?\(?\d{3}\)?[\s-]\d{3}-\d{4}/)
    expect(html).not.toContain('tel:')
  })

  it('does not bring back claims the site has corrected', () => {
    for (const phrase of ['0-to-1', 'Drizzle', 'edge routing', 'data sovereignty', 'self-hosted']) {
      expect(html).not.toContain(phrase)
    }
  })
})

describe('resumeBullets', () => {
  const job = { bullets: { en: ['a', 'b', 'c', 'd'] } }

  it('prints every bullet when the role picks none', () => {
    expect(resumeBullets(job)).toEqual(['a', 'b', 'c', 'd'])
  })

  it('prints only the picked bullets, in the order picked', () => {
    expect(resumeBullets({ ...job, resumeBullets: [3, 0] })).toEqual(['d', 'a'])
  })

  it('fails on an index past the last bullet', () => {
    expect(() => resumeBullets({ ...job, resumeBullets: [4] })).toThrow(/no bullet 4/)
  })

  it('puts exactly the picked bullets of each role into the HTML', () => {
    const html = renderResumeHtml()
    const escape = (s: string) => s.replace(/&/g, '&amp;')
    for (const role of TIMELINE) {
      const picked = new Set(resumeBullets(role))
      for (const b of role.bullets.en) {
        if (picked.has(b)) expect(html).toContain(escape(b))
        else expect(html).not.toContain(escape(b))
      }
    }
  })

  it('picks valid, distinct bullets on every role that picks', () => {
    for (const role of TIMELINE) {
      if (!role.resumeBullets) continue
      expect(new Set(role.resumeBullets).size).toBe(role.resumeBullets.length)
      expect(role.bullets.zh.length).toBe(role.bullets.en.length)
      for (const i of role.resumeBullets) expect(role.bullets.en[i]).toBeDefined()
    }
  })
})
