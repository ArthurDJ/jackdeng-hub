// Rendering for the list at /blog/tag/[slug] and its /page/N continuations, so the
// two routes share one implementation. Page 1 lives on the unnumbered URL.
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import { getPayload } from '@/lib/payload'
import { BlogCard, firstCoverIndex } from '@/components/BlogCard'
import { Pagination } from '@/components/Pagination'
import { Sidebar } from '@/components/Sidebar'
import { buildSidebarData } from '@/lib/sidebarData'
import { asLocale } from '@/i18n/routing'
import { populated, populatedList } from '@/lib/relations'
import { POSTS_PER_PAGE, pageHref } from '@/lib/pagination'
import { localeAlternates } from '@/lib/alternates'
import { siteOpenGraph } from '@/lib/siteOpenGraph'

export async function tagMetadata(locale: string, slug: string, page: number): Promise<Metadata> {
  const payload = await getPayload()
  const { docs } = await payload.find({
    collection: 'tags',
    where: { slug: { equals: slug } },
    limit: 1,
    locale: asLocale(locale),
  })
  const tag = docs[0]
  const t = await getTranslations({ locale, namespace: 'blog' })
  if (!tag) return { title: t('tagNotFound') }
  return {
    title: page > 1
      ? `${t('tagMetaTitle', { name: tag.name })} · ${t('pagination.page', { page })}`
      : t('tagMetaTitle', { name: tag.name }),
    // Tags are not localized: their descriptions are written in English, so
    // the Chinese page gets the translated template rather than English copy.
    description: locale === 'en' && tag.description
      ? `${t('tagMetaDescription', { name: tag.name })} ${tag.description.trim().replace(/[.!?]+$/, '')}.`
      : t('tagMetaDescription', { name: tag.name }),
    // Each page is its own canonical URL, as on /blog.
    alternates: localeAlternates(locale, pageHref(`/blog/tag/${slug}`, page)),
    openGraph: { ...(await siteOpenGraph(locale)), url: localeAlternates(locale, pageHref(`/blog/tag/${slug}`, page)).canonical },
    // Every tag page, at any page number, stays out of the index and the
    // sitemap (src/app/sitemap.ts). With about ten posts most tags have one,
    // so the page repeats a single card under a template description; the
    // post itself and its category page are indexed. A cutoff by post count
    // would need the page and the sitemap to agree on it, and would move a
    // page in and out of the index as posts are published. `follow` keeps
    // the links to the posts counting.
    robots: { index: false, follow: true },
  }
}

export async function TagView({ locale, slug, page }: { locale: string; slug: string; page: number }) {
  const t = await getTranslations({ locale, namespace: 'blog' })
  const payload = await getPayload()


  const [tagResult, blogsResult] = await Promise.all([
    payload.find({ collection: 'tags', where: { slug: { equals: slug } }, limit: 1, locale: asLocale(locale) }),
    payload.find({
      collection: 'blogs',
      where: { status: { equals: 'published' }, 'tags.slug': { in: [slug] } },
      sort: '-publishedAt',
      depth: 1,
      limit: POSTS_PER_PAGE,
      page,
      locale: asLocale(locale),
    }),
  ])

  const tag = tagResult.docs[0]
  if (!tag) notFound()

  const sidebar = await buildSidebarData({ locale: asLocale(locale), activeTag: slug })
  const blogs = blogsResult.docs
  const firstCover = firstCoverIndex(blogs.map((b) => populated(b.coverImage)))
  const totalPages = blogsResult.totalPages ?? 1
  // A page past the end is a URL that should not exist, not an empty list.
  if (page > 1 && page > totalPages) notFound()

  return (
    <main id="main">
      {/* Header */}
      <section className="border-b border-subtle ds-section-padding">
        <div className="ds-container">
          <p style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-tertiary)', marginBottom: 8 }}>
            {t('tagEyebrow')}
          </p>
          {/* The full name, wrapped if it must (badges elsewhere cut a long
              one short). The badge that used to sit beside it repeated the
              name and was pushed off a phone screen by a long one. */}
          <h1 style={{ fontSize: 'clamp(1.75rem, 1.25rem + 2vw, 2.5rem)', fontWeight: 590, letterSpacing: '-0.05rem', color: 'var(--text-primary)', marginBottom: 8, minWidth: 0, overflowWrap: 'anywhere' }}>
            #{tag.name}
          </h1>
          {tag.description && (
            <p style={{ fontSize: 15, color: 'var(--text-secondary)', maxWidth: 560 }}>{tag.description}</p>
          )}
          <p style={{ marginTop: 12, fontSize: 13, color: 'var(--text-tertiary)' }}>
            {blogsResult.totalDocs} {blogsResult.totalDocs !== 1 ? t('posts') : t('post')}
          </p>
        </div>
      </section>

      {/* Content */}
      <div className="ds-container py-10">
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 40 }} className="blog-layout">
          <style>{`@media (min-width: 1024px) { .blog-layout { grid-template-columns: minmax(0, 1fr) 260px !important; } }`}</style>

          <section style={{ minWidth: 0 }}>
            {blogs.length === 0 ? (
              <p style={{ color: 'var(--text-tertiary)', textAlign: 'center', padding: '48px 0', fontSize: 15 }}>
                {t('noPostsFound')}
              </p>
            ) : (
              <>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(280px, 100%), 1fr))', gap: 16 }}>
                  {blogs.map((blog, i) => (
                    <BlogCard
                      eager={i === firstCover}
                      key={blog.id}
                      title={blog.title}
                      slug={blog.slug}
                      excerpt={blog.excerpt}
                      coverImage={populated(blog.coverImage)}
                      category={populated(blog.category)}
                      tags={populatedList(blog.tags)}
                      publishedAt={blog.publishedAt}
                      featured={blog.featured}
                      content={blog.content}
                    />
                  ))}
                </div>
                <Pagination page={page} totalPages={totalPages} basePath={`/blog/tag/${slug}`} />
              </>
            )}
          </section>
          <Sidebar {...sidebar} activeTag={slug} />
        </div>
      </div>
    </main>
  )
}
