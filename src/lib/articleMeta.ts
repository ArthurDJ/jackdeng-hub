import type { Metadata } from 'next'
import { routing } from '../i18n/routing'

/** Open Graph locale codes (language_TERRITORY) for the site's locales. */
const OG_LOCALE: Record<string, string> = { en: 'en_US', zh: 'zh_CN' }

export function ogLocale(locale: string): string {
  return OG_LOCALE[locale] ?? OG_LOCALE[routing.defaultLocale]
}

type Image = { url: string; width?: number | null; height?: number | null }

type ArticleInput = {
  locale: string
  url: string
  title: string
  description?: string | null
  image: Image
  /** The image's alt text; the share title when not given. */
  imageAlt?: string
  publishedAt?: string | null
  updatedAt?: string | null
  section?: string | null
  tags?: string[]
}

/**
 * The Open Graph and Twitter blocks for a blog post. A page that sets
 * `openGraph` replaces the layout's whole block, so everything the post needs
 * is set here: before this the post pages went out with no og:type (read as
 * "website"), no og:site_name, no published time and no og:locale.
 *
 * `title` is the share title as it should appear (the caller adds the site
 * name). `imageAlt` is the post title alone, which is what the generated card
 * shows.
 */
export function articleShareMeta(a: ArticleInput): Pick<Metadata, 'openGraph' | 'twitter'> {
  const image = {
    url: a.image.url,
    ...(a.image.width && a.image.height ? { width: a.image.width, height: a.image.height } : {}),
    alt: a.imageAlt ?? a.title,
  }
  const description = a.description ?? undefined
  return {
    openGraph: {
      type: 'article',
      siteName: 'Jack Deng',
      locale: ogLocale(a.locale),
      alternateLocale: routing.locales.filter((l) => l !== a.locale).map(ogLocale),
      url: a.url,
      title: a.title,
      description,
      images: [image],
      ...(a.publishedAt ? { publishedTime: a.publishedAt } : {}),
      ...(a.updatedAt ? { modifiedTime: a.updatedAt } : {}),
      ...(a.section ? { section: a.section } : {}),
      ...(a.tags?.length ? { tags: a.tags } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: a.title,
      description,
      images: [{ url: image.url, alt: image.alt }],
    },
  }
}
