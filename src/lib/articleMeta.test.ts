import { describe, expect, it } from 'vitest'
import { routing } from '../i18n/routing'
import { articleShareMeta, ogLocale } from './articleMeta'

const base = {
  url: 'https://www.jackdeng.cc/en/blog/flight-skill-v3',
  title: 'Flight skill 3.0 — Jack Deng',
  description: 'Version 2 put the break-even at 31%.',
  image: { url: 'https://www.jackdeng.cc/og?title=x&type=blog', width: 1200, height: 630 },
  publishedAt: '2026-11-01T08:00:00.000Z',
  updatedAt: '2026-11-03T08:00:00.000Z',
  section: 'AI',
  tags: ['claude', 'skills'],
}

describe('ogLocale', () => {
  it('maps the site locales and falls back to the default', () => {
    expect(ogLocale('en')).toBe('en_US')
    expect(ogLocale('zh')).toBe('zh_CN')
    expect(ogLocale('xx')).toBe(ogLocale(routing.defaultLocale))
  })
})

describe('articleShareMeta', () => {
  it('marks a post as an article with its site, locales, dates, section and tags', () => {
    const { openGraph } = articleShareMeta({ ...base, locale: 'en' })
    expect(openGraph).toEqual({
      type: 'article',
      siteName: 'Jack Deng',
      locale: 'en_US',
      alternateLocale: ['zh_CN'],
      url: base.url,
      title: base.title,
      description: base.description,
      images: [{ ...base.image, alt: base.title }],
      publishedTime: base.publishedAt,
      modifiedTime: base.updatedAt,
      section: 'AI',
      tags: ['claude', 'skills'],
    })
  })

  it('takes a separate image alt', () => {
    const { openGraph, twitter } = articleShareMeta({ ...base, locale: 'en', imageAlt: 'Flight skill 3.0' })
    expect(openGraph).toMatchObject({ images: [{ alt: 'Flight skill 3.0' }] })
    expect(twitter).toMatchObject({ images: [{ alt: 'Flight skill 3.0' }] })
  })

  it('uses the page locale on the Chinese page', () => {
    const { openGraph } = articleShareMeta({ ...base, locale: 'zh' })
    expect(openGraph).toMatchObject({ locale: 'zh_CN', alternateLocale: ['en_US'] })
  })

  it('gives Twitter a large card with the same title, text and image', () => {
    const { twitter } = articleShareMeta({ ...base, locale: 'en' })
    expect(twitter).toEqual({
      card: 'summary_large_image',
      title: base.title,
      description: base.description,
      images: [{ url: base.image.url, alt: base.title }],
    })
  })

  it('leaves out what the post does not have', () => {
    const { openGraph } = articleShareMeta({
      locale: 'en',
      url: base.url,
      title: base.title,
      description: null,
      image: { url: base.image.url, width: null, height: 630 },
      publishedAt: null,
      updatedAt: null,
      section: null,
      tags: [],
    })
    expect(openGraph).not.toHaveProperty('publishedTime')
    expect(openGraph).not.toHaveProperty('modifiedTime')
    expect(openGraph).not.toHaveProperty('section')
    expect(openGraph).not.toHaveProperty('tags')
    expect(openGraph).toMatchObject({ description: undefined, images: [{ url: base.image.url, alt: base.title }] })
    expect((openGraph as { images: object[] }).images[0]).not.toHaveProperty('width')
  })
})
