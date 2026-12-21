// next-intl's Link, which adds the current locale to these locale-less hrefs.
// next/link left them bare, so every click cost a 307 through the middleware
// (and, with cookies blocked, landed in whichever locale the browser preferred).
import { Link } from '@/i18n/navigation'
import Image from 'next/image'
import { getLocale, getTranslations } from 'next-intl/server'
import { TagBadge } from './TagBadge'
import { CategoryBadge } from './CategoryBadge'
import { readingTime } from '@/lib/readingTime'
import { formatDate } from '@/lib/formatDate'
import { SITE_TIME_ZONE } from '@/lib/profile'
import type { Category, Media, Tag } from '@/payload-types'

export interface BlogCardProps {
  title: string
  slug: string
  excerpt: string
  coverImage?: Pick<Media, 'url' | 'sizes' | 'alt'> | null
  category?: Pick<Category, 'id' | 'name' | 'slug'> | null
  tags?: Pick<Tag, 'id' | 'name' | 'slug' | 'color'>[]
  publishedAt?: string | null
  featured?: boolean
  content?: unknown
  /** Preload the cover: pass it to the card firstCoverIndex() picks. */
  eager?: boolean
  /**
   * The title's heading level. h2 on a list page, where the cards sit right
   * under the page's h1; h3 inside a section that has its own h2 (the home
   * page's latest posts, a post's related posts), so no level is skipped.
   */
  heading?: 'h2' | 'h3'
}

type Cover = BlogCardProps['coverImage']

/** The image a card shows: the card size, else the thumbnail, else the original. */
function cardImageUrl(cover: Cover) {
  return cover?.sizes?.card?.url ?? cover?.sizes?.thumbnail?.url ?? cover?.url
}

/**
 * Which card in a list gets `eager`: the first one that shows an image, whose
 * cover is the page's largest paint on phones. A post without a cover shows a
 * placeholder, so it is not always card 0 (the newest post has none).
 */
export function firstCoverIndex(covers: Cover[]) {
  return covers.findIndex((cover) => Boolean(cardImageUrl(cover)))
}


export async function BlogCard({ title, slug, excerpt, coverImage, category, tags = [], publishedAt, featured, content, eager, heading: Heading = 'h2' }: BlogCardProps) {
  const imageUrl = cardImageUrl(coverImage)

  const locale = await getLocale()
  const t = await getTranslations({ locale, namespace: 'blog' })
  const minutes = content != null ? readingTime(content) : null

  return (
    <article
      className="ds-card-hover ds-spotlight ds-tilt"
      style={{
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--bg-panel)',
        border: '1px solid var(--border-default)',
        borderRadius: 12,
        overflow: 'hidden',
      }}
    >
      {/* Cover. A mouse target only: the title link below is the card's one
          link for keyboard and screen-reader users. As a second, focusable link
          it was a redundant tab stop, and with no hero image it held nothing
          but the placeholder SVG, so screen readers announced an empty link.
          The image is decorative here (the title names the post), hence alt="". */}
      <div style={{ position: 'relative', aspectRatio: '16/9', overflow: 'hidden', background: 'var(--bg-elevated)' }}>
        <Link href={`/blog/${slug}`} tabIndex={-1} aria-hidden="true" style={{ position: 'absolute', inset: 0, display: 'block' }}>
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt=""
              fill
              // Lazy by default. On the first card that made the browser wait
              // for layout before fetching the page's largest image (#154).
              {...(eager ? { preload: true, fetchPriority: 'high' as const } : {})}
              className="object-cover"
              style={{ transition: 'transform 300ms' }}
              sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
            />
          ) : (
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-disabled)' }}>
              <svg aria-hidden="true" width="36" height="36" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}
        </Link>
        {/* Outside the hidden link so screen readers still hear it; clicks pass
            through to the link underneath. */}
        {featured && (
          <span style={{
            position: 'absolute', top: 10, left: 10,
            padding: '2px 8px', borderRadius: 9999,
            fontSize: 11, fontWeight: 510,
            background: 'rgba(0,0,0,0.65)', color: '#ffffff',
            backdropFilter: 'blur(4px)',
            pointerEvents: 'none',
          }}>
            {t('featured')}
          </span>
        )}
      </div>

      {/* Body */}
      <div style={{ display: 'flex', flexDirection: 'column', flex: 1, padding: '16px 18px', gap: 10 }}>
        {/* Meta */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          {category && <CategoryBadge name={category.name} slug={category.slug} static />}
          {/* Date and reading time wrap as one unit: on a 320px phone the
              reading time used to drop to a line of its own. */}
          {(publishedAt || minutes != null) && (
            <span style={{ display: 'inline-flex', gap: 8, marginLeft: 'auto', whiteSpace: 'nowrap', fontSize: 12, color: 'var(--text-tertiary)', fontFamily: 'var(--font-geist-mono, monospace)' }}>
              {publishedAt && (
                <time dateTime={publishedAt}>{formatDate(publishedAt, locale, SITE_TIME_ZONE)}</time>
              )}
              {minutes != null && <span>{t('minRead', { count: minutes })}</span>}
            </span>
          )}
        </div>

        {/* Title */}
        <Link href={`/blog/${slug}`} style={{ display: 'block', textDecoration: 'none' }}>
          <Heading style={{
            fontSize: 15,
            fontWeight: 510,
            lineHeight: 1.4,
            color: 'var(--text-primary)',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            // Two lines at most, but a long URL or identifier breaks inside
            // them instead of losing its first line's end to the clip.
            overflowWrap: 'anywhere',
          }}>
            {title}
          </Heading>
        </Link>

        {/* Excerpt */}
        <p style={{
          fontSize: 13,
          color: 'var(--text-secondary)',
          lineHeight: 1.6,
          flex: 1,
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}>
          {excerpt}
        </p>

        {/* Tags */}
        {tags.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, paddingTop: 4 }}>
            {tags.map((tag) => (
              <TagBadge key={tag.id} name={tag.name} slug={tag.slug} color={tag.color} static />
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
