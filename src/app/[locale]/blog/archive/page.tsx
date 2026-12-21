import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { getPayload } from '@/lib/payload'
import { Sidebar } from '@/components/Sidebar'
import { buildSidebarData } from '@/lib/sidebarData'
import { asLocale } from '@/i18n/routing'
import { localeAlternates } from '@/lib/alternates'
import { formatDate, formatMonthName, yearMonthIn } from '@/lib/formatDate'
import { SITE_TIME_ZONE } from '@/lib/profile'
import { readingTime } from '@/lib/readingTime'
import type { Blog } from '@/payload-types'
import { siteOpenGraph } from '@/lib/siteOpenGraph'

export const revalidate = 3600

type Props = { params: Promise<{ locale: string }> }

/** The fragment a month's section carries; the sidebar links to it. */
function monthAnchor(year: number, month: number) {
  return `${year}-${month}`
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'blog' })
  return {
    title: t('archive'),
    description: t('archiveDescription'),
    alternates: localeAlternates(locale, '/blog/archive'),
    openGraph: { ...(await siteOpenGraph(locale)), url: localeAlternates(locale, '/blog/archive').canonical },
  }
}

// The whole archive, always. It used to narrow itself to a year and month
// taken from the query string, and reading it made the page render on every
// request; the sidebar's month links now jump to that month's section instead.
export default async function ArchivePage({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'blog' })

  const payload = await getPayload()

  const { docs: all } = await payload.find({
    collection: 'blogs',
    where: { status: { equals: 'published' } },
    sort: '-publishedAt',
    depth: 0,
    pagination: false,
    // Without this Payload falls back to its defaultLocale, zh, and the English
    // archive listed every post under its Chinese title.
    locale: asLocale(locale),
  })

  const sidebar = await buildSidebarData({ locale: asLocale(locale) })

  // Group by year → month → posts
  const grouped: Record<number, Record<number, Blog[]>> = {}
  for (const blog of all) {
    if (!blog.publishedAt) continue
    // In the site's zone, the same day the post's date reads: the server runs
    // in UTC, where a California evening is already tomorrow.
    const { year: y, month: m } = yearMonthIn(blog.publishedAt, SITE_TIME_ZONE)
    if (!grouped[y]) grouped[y] = {}
    if (!grouped[y][m]) grouped[y][m] = []
    grouped[y][m].push(blog)
  }

  const years = Object.keys(grouped).map(Number).sort((a, b) => b - a)
  const totalCount = all.length

  return (
    <main id="main">
      {/* Header */}
      <section style={{ borderBottom: '1px solid var(--border-subtle)', padding: '48px 24px 40px' }}>
        <div style={{ maxWidth: 1024, margin: '0 auto' }}>
          <h1 style={{ fontSize: 'clamp(1.75rem, 1.25rem + 2vw, 2.5rem)', fontWeight: 590, letterSpacing: '-0.05rem', color: 'var(--text-primary)', marginBottom: 8 }}>
            {t('archive')}
          </h1>
          <p style={{ fontSize: 14, color: 'var(--text-tertiary)' }}>
            {totalCount} {totalCount !== 1 ? t('posts') : t('post')}
          </p>
        </div>
      </section>

      {/* Content */}
      <div style={{ maxWidth: 1024, margin: '0 auto', padding: '40px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 40 }} className="blog-layout">
          <style>{`@media (min-width: 1024px) { .blog-layout { grid-template-columns: minmax(0, 1fr) 260px !important; } }`}</style>

          {/* min-width: 0: a grid item is otherwise as wide as its longest
              unbreakable title, and that widened the whole page on a phone. */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 40, minWidth: 0 }}>
            {years.map((year) => {
              const monthsInYear = Object.keys(grouped[year] ?? {})
                .map(Number)
                .sort((a, b) => b - a)

              if (monthsInYear.length === 0) return null

              // After antfu.me/posts: each year opens with its number, huge and
              // outlined, and the list sits over its lower half. The outline is
              // decoration; screen readers get the plain year.
              return (
                <section key={year} className="ds-reveal">
                  <h2 className="ds-year">
                    <span className="sr-only">{year}</span>
                    <span aria-hidden="true" className="ds-year-mark">{year}</span>
                  </h2>
                  <div className="ds-year-body" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                    {monthsInYear.map((month) => {
                      const posts = grouped[year][month]
                      return (
                        <div key={month} id={monthAnchor(year, month)} style={{ scrollMarginTop: 80 }}>
                          <Link
                            href={`/blog/archive#${monthAnchor(year, month)}`}
                            style={{
                              display: 'inline-flex', alignItems: 'center', gap: 6,
                              fontSize: 11, fontWeight: 600, textTransform: 'uppercase',
                              letterSpacing: '0.08em', color: 'var(--text-tertiary)',
                              textDecoration: 'none', marginBottom: 10,
                            }}
                            className="ds-link-hover"
                          >
                            {formatMonthName(month, locale)}
                            <span style={{ fontWeight: 400, textTransform: 'none', fontSize: 11, letterSpacing: 0 }}>
                              ({posts.length})
                            </span>
                          </Link>
                          {/* Date | title | reading time. The layout lives in
                              globals.css (.ds-postlist): below 640px the
                              reading time moves under the date so the title
                              keeps most of the row. */}
                          <ul className="ds-dim-group ds-postlist">
                            {posts.map((blog) => (
                              <li key={blog.id} className="ds-dim-item ds-postlist-row">
                                <time dateTime={blog.publishedAt ?? undefined} className="ds-postlist-date">
                                  {formatDate(blog.publishedAt, locale, SITE_TIME_ZONE)}
                                </time>
                                <Link
                                  href={`/blog/${blog.slug}`}
                                  className="ds-link-hover ds-postlist-title"
                                >
                                  {blog.title}
                                </Link>
                                <span className="ds-postlist-read">
                                  {t('minRead', { count: readingTime(blog.content) })}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )
                    })}
                  </div>
                </section>
              )
            })}
            {years.length === 0 && (
              <p style={{ color: 'var(--text-tertiary)', textAlign: 'center', padding: '48px 0', fontSize: 15 }}>
                {t('noPostsFound')}
              </p>
            )}
          </div>

          <Sidebar {...sidebar} />
        </div>
      </div>
    </main>
  )
}
