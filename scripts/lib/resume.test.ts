import { describe, expect, it } from 'vitest'
import { EDUCATION, TIMELINE } from '../../src/lib/profile'
import { RESUME_BULLETS, renderResumeHtml, withResumeBullets } from './resume'

const escape = (s: string) => s.replace(/&/g, '&amp;')

describe('renderResumeHtml', () => {
  const html = renderResumeHtml()

  it('lists every job and every school the site lists', () => {
    for (const { place, role, location } of TIMELINE) {
      expect(html).toContain(escape(place))
      expect(html).toContain(escape(role.en))
      expect(html).toContain(location)
    }
    for (const { school } of EDUCATION) expect(html).toContain(school)
  })

  it('prints every résumé bullet under its own job', () => {
    const section = html.slice(html.indexOf('<h2>Experience</h2>'), html.indexOf('<h2>Projects</h2>'))
    const entries = section.split('<div class="entry">').slice(1)
    expect(entries).toHaveLength(TIMELINE.length)
    TIMELINE.forEach(({ place }, i) => {
      expect(entries[i]).toContain(`<b>${escape(place)}</b>`)
      const printed = [...entries[i].matchAll(/<li>(.*?)<\/li>/g)].map((m) => m[1])
      expect(printed).toEqual(RESUME_BULLETS[place].map(escape))
    })
  })

  it('links LeetCode once, on the Algorithms line and not in the contacts', () => {
    expect(html.match(/leetcode\.com/g)).toHaveLength(1)
    expect(html).toMatch(/<b>Algorithms:<\/b> <a href="https:\/\/leetcode\.com\/[^"]+">LeetCode<\/a>/)
  })

  it('spells LinkedIn without www., and still links to the real address', () => {
    expect(html).toMatch(/href="https:\/\/www\.linkedin\.com\/in\/[^"]+">linkedin\.com\/in\//)
  })

  it('has no phone number', () => {
    expect(html).not.toMatch(/\+?1?[\s-]?\(?\d{3}\)?[\s-]\d{3}-\d{4}/)
    expect(html).not.toContain('tel:')
  })

  it('does not bring back claims the site has corrected', () => {
    for (const phrase of [
      '0-to-1',
      'Drizzle',
      'edge routing',
      'data sovereignty',
      'self-hosted',
      '345',
      'query app',
      'manual work',
    ]) {
      expect(html).not.toContain(phrase)
    }
    // Hour savings in any wording: "~150 hours a month", "saves 20 hrs".
    expect(html).not.toMatch(/\d\+?\s*(hours|hrs)\b/i)
  })
})

describe('withResumeBullets', () => {
  const jobs = [{ place: 'A' }, { place: 'B' }]

  it('pairs each job with its bullets, in the order of the jobs', () => {
    expect(withResumeBullets(jobs, { B: ['b1'], A: ['a1', 'a2'] })).toEqual([
      { job: { place: 'A' }, bullets: ['a1', 'a2'] },
      { job: { place: 'B' }, bullets: ['b1'] },
    ])
  })

  it('fails on a job with no bullets', () => {
    expect(() => withResumeBullets(jobs, { A: ['a1'] })).toThrow(/no bullets for "B"/)
    expect(() => withResumeBullets(jobs, { A: ['a1'], B: [] })).toThrow(/no bullets for "B"/)
  })

  it('fails on a key that matches no job', () => {
    expect(() => withResumeBullets(jobs, { A: ['a1'], B: ['b1'], C: ['c1'] })).toThrow(/no job in TIMELINE at "C"/)
  })
})
