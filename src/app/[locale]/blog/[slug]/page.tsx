import type { Metadata } from 'next'
import Image from 'next/image'
// next-intl's Link, which adds the current locale to these locale-less hrefs.
// next/link left them bare, so every click cost a 307 through the middleware
// (and, with cookies blocked, landed in whichever locale the browser preferred).
import { Link } from '@/i18n/navigation'
import { notFound } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import { getPayload, orEmpty } from '@/lib/payload'
import { TagBadge } from '@/components/TagBadge'
import { CategoryBadge } from '@/components/CategoryBadge'
import { LexicalRenderer } from '@/components/LexicalRenderer'
import { Sidebar } from '@/components/Sidebar'
import { BlogCard } from '@/components/BlogCard'
import { ProjectMiniCard } from '@/components/ProjectMiniCard'
import { projectsForPost } from '@/lib/projectPosts'
import { badgeLabels } from '@/lib/projectBadge'
import { readingTime } from '@/lib/readingTime'
import { formatDate } from '@/lib/formatDate'
import { SITE_TIME_ZONE } from '@/lib/profile'
import { buildSidebarData } from '@/lib/sidebarData'
import { CommentList } from '@/components/CommentList'
import { CommentForm } from '@/components/CommentForm'
import { Toaster } from '@/components/Toaster'
import { ReadingProgress } from '@/components/ReadingProgress'
import { TableOfContents } from '@/components/TableOfContents'
import { ShareButtons } from '@/components/ShareButtons'
import { extractHeadings } from '@/lib/extractHeadings'
import { asLocale } from '@/i18n/routing'
import { populated, populatedList } from '@/lib/relations'
import { toJsonLd } from '@/lib/jsonLd'
import { ogCardUrl } from '@/lib/ogCard'
import { localeAlternates } from '@/lib/alternates'
import { fitDescription, pageTitle } from '@/lib/metaText'
import { articleShareMeta } from '@/lib/articleMeta'

export const revalidate = 3600

type Props = { params: Promise<{ slug: string; locale: string }> }

export async function generateStaticParams() {
  const payload = await getPayload()
  const { docs } = await payload.find({
    collection: 'blogs',
    where: { status: { equals: 'published' } },
    limit: 1000,
    depth: 0,
  })

  const paths = []
  for (const doc of docs) {
    for (const locale of ['en', 'zh']) {
      paths.push({ locale, slug: doc.slug })
    }
  }
  return paths
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, locale } = await params
  const payload = await getPayload()
  // Published only, as in the page below. The Local API skips access control,
  // and this used to find drafts too: the page answered 404, but the draft's
  // title, excerpt and cover URL still went out in the RSC payload of that 404
  // for anyone who tried the slug. Next leaves the metadata out of <head> when
  // the page calls notFound(); it does not leave it out of the flight data.
  const { docs } = await payload.find({
    collection: 'blogs',
    where: { slug: { equals: slug }, status: { equals: 'published' } },
    depth: 1,
    limit: 1,
    locale: asLocale(locale),
  })
  const blog = docs[0]
  if (!blog) {
    const t = await getTranslations({ locale, namespace: 'notFound' })
    return { title: t('title') }
  }

  const title = blog.seo?.metaTitle ?? blog.title
  const description = blog.seo?.metaDescription ?? blog.excerpt
  // The share image is the generated card (1200x630 PNG) unless the post
  // names one in its SEO fields. It used to fall back to the cover: a 16:9
  // WebP, which LinkedIn's scraper does not reliably take, declared as
  // 1200x630 when it was 1600x900.
  const og = populated(blog.seo?.ogImage)
  const chosen = og?.sizes?.hero?.url
    ? { url: og.sizes.hero.url, width: og.sizes.hero.width, height: og.sizes.hero.height }
    : og?.url
      ? { url: og.url, width: og.width, height: og.height }
      : null

  const BASE = process.env.NEXT_PUBLIC_SERVER_URL ?? 'https://jackdeng.cc'
  const ogImage = chosen
    ? { url: chosen.url, ...(chosen.width && chosen.height ? { width: chosen.width, height: chosen.height } : {}) }
    : { url: ogCardUrl(BASE, { title, type: 'blog' }), width: 1200, height: 630 }

  return {
    title: pageTitle(title, locale),
    description: fitDescription(description, locale),
    ...articleShareMeta({
      locale,
      url: `${BASE}/${locale}/blog/${slug}`,
      title: `${title} — Jack Deng`,
      description,
      image: ogImage,
      imageAlt: title,
      // Same dates as the JSON-LD below.
      publishedAt: blog.publishedAt ?? blog.createdAt,
      updatedAt: blog.updatedAt,
      section: populated(blog.category)?.name,
      tags: populatedList(blog.tags).map((tag) => tag.name).filter(Boolean),
    }),
    alternates: localeAlternates(locale, `/blog/${slug}`),
  }
}


export default async function BlogDetailPage({ params }: Props) {
  const { slug, locale } = await params
  const payload = await getPayload()

  const { docs } = await payload.find({
    collection: 'blogs',
    where: { slug: { equals: slug }, status: { equals: 'published' } },
    depth: 1,
    limit: 1,
    locale: asLocale(locale),
  })

  const blog = docs[0]
  if (!blog) notFound()

  const BASE = process.env.NEXT_PUBLIC_SERVER_URL ?? 'https://jackdeng.cc'

  const cover = populated(blog.coverImage)
  const heroUrl = cover?.sizes?.hero?.url ?? cover?.url

  const category = populated(blog.category)
  const tags = populatedList(blog.tags)

  const sidebar = await buildSidebarData({ locale: asLocale(locale), activeCategory: category?.slug })
  const t = await getTranslations({ locale, namespace: 'blog' })
  const tCommon = await getTranslations({ locale, namespace: 'common' })
  const readMins = readingTime(blog.content)
  const tocHeadings = extractHeadings(blog.content)

  // ── Related Posts ──────────────────────────────────────────────────────────
  // Optional: if this query fails the post is still worth serving without it.
  const { docs: relatedDocs } = await orEmpty(payload.find({
    collection: 'blogs',
    where: {
      status: { equals: 'published' },
      and: [
        { 'category.slug': { equals: category?.slug } },
        { slug: { not_equals: slug } },
      ]
    },
    limit: 2,
    sort: '-publishedAt',
    depth: 1,
    locale: asLocale(locale),
  }), `related posts for blog/${slug} (${locale})`)

  // ── Related projects ───────────────────────────────────────────────────────
  // The projects this post is about (src/lib/projectPosts.ts). Optional too.
  const projectSlugs = projectsForPost(slug)
  const { docs: relatedProjects } = projectSlugs.length
    ? await orEmpty(payload.find({
        collection: 'projects',
        where: { slug: { in: projectSlugs } },
        depth: 0,
        limit: projectSlugs.length,
        locale: asLocale(locale),
      }), `related projects for blog/${slug} (${locale})`)
    : { docs: [] }
  const projectLabels = relatedProjects.length
    ? badgeLabels(await getTranslations({ locale, namespace: 'home' }))
    : null

  // ── JSON-LD structured data ──────────────────────────────────────────────
  const canonicalUrl = `${BASE}/${locale}/blog/${slug}`
  const imageUrl = heroUrl ?? null

  const blogPostingSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: blog.title,
    description: blog.excerpt ?? '',
    datePublished: blog.publishedAt ?? blog.createdAt,
    dateModified: blog.updatedAt ?? blog.publishedAt ?? blog.createdAt,
    url: canonicalUrl,
    author: {
      '@type': 'Person',
      name: 'Jack Deng',
      url: `${BASE}/${locale}/about`,
    },
    publisher: {
      '@type': 'Person',
      name: 'Jack Deng',
      url: BASE,
    },
    ...(imageUrl ? { image: imageUrl } : {}),
    ...(category ? { articleSection: category.name } : {}),
    inLanguage: locale,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
  }

  const breadcrumbItems: Array<{ name: string; url: string }> = [
    { name: 'Blog', url: `${BASE}/${locale}/blog` },
  ]
  if (category) {
    breadcrumbItems.push({ name: category.name, url: `${BASE}/${locale}/blog/category/${category.slug}` })
  }
  breadcrumbItems.push({ name: blog.title, url: canonicalUrl })

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  }

  return (
    <div style={{ backgroundColor: 'var(--bg-base)', color: 'var(--text-primary)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Reading progress bar */}
      <ReadingProgress />

      {/* JSON-LD structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(blogPostingSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbSchema) }}
      />

      {/* Landmark the skip link targets (#main). Padding is inline because
          .ds-container's `padding: 0 24px` overrides Tailwind's py-*. */}
      <main id="main" className="ds-container flex-1" style={{ paddingTop: '2.5rem', paddingBottom: '4rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 48 }} className="article-layout">
          <style>{`
            @media (min-width: 1024px) {
              .article-layout { grid-template-columns: minmax(0, 1fr) 260px !important; }
            }
          `}</style>

          {/* Article. A grid item defaults to min-width: auto, so the longest
              unwrapped code line would size it and widen the whole page on a
              phone; min-width: 0 keeps it in its track and lets the <pre> scroll. */}
          <article style={{ minWidth: 0 }}>
            {/* Breadcrumb */}
            {/* Font sizes in this header are rem, not px, so they follow the
                reader's browser font size; in px the title ended up smaller
                than the body text at a 200% root size. */}
            <nav style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, fontSize: '0.8125rem', color: 'var(--text-tertiary)', marginBottom: 24 }}>
              <Link href="/blog" className="ds-breadcrumb"
                style={{ color: 'var(--text-tertiary)', textDecoration: 'none' }}
              >
                {t('title')}
              </Link>
              {category && (
                <>
                  <span aria-hidden="true" style={{ opacity: 0.4 }}>/</span>
                  <Link href={`/blog/category/${category.slug}`}
                    className="ds-breadcrumb"
                    style={{ color: 'var(--text-tertiary)', textDecoration: 'none' }}
                  >
                    {category.name}
                  </Link>
                </>
              )}
            </nav>

            {/* Header */}
            <header style={{ marginBottom: 40 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                {category && <CategoryBadge name={category.name} slug={category.slug} static />}
                {blog.publishedAt && (
                  <time dateTime={blog.publishedAt} style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)', fontFamily: 'var(--font-geist-mono, monospace)' }}>
                    {formatDate(blog.publishedAt, locale, SITE_TIME_ZONE)}
                  </time>
                )}
                <span style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)', fontFamily: 'var(--font-geist-mono, monospace)' }}>
                  {t('minRead', { count: readMins })}
                </span>
                <Link
                  // The other locale's copy of this post. next-intl prefixes hrefs itself,
                  // so the target locale goes in `locale`, not in the path.
                  href={`/blog/${slug}`}
                  locale={locale === 'en' ? 'zh' : 'en'}
                  style={{
                    fontSize: '0.75rem',
                    padding: '2px 8px',
                    borderRadius: 4,
                    background: 'var(--bg-panel)',
                    border: '1px solid var(--border-default)',
                    color: 'var(--text-tertiary)',
                    textDecoration: 'none',
                    marginLeft: 'auto'
                  }}
                  className="ds-link-hover"
                >
                  {t('readOtherLanguage')}
                </Link>
              </div>

              {/* The whole title, wrapped: anywhere lets a long URL, env var
                  or compound word break instead of scrolling the page. */}
              <h1 style={{ fontSize: 'clamp(1.5rem, 1rem + 2vw, 2.25rem)', fontWeight: 590, letterSpacing: '-0.05rem', lineHeight: 1.2, color: 'var(--text-primary)', marginBottom: 16, overflowWrap: 'anywhere' }}>
                {blog.title}
              </h1>

              {blog.excerpt && (
                <p style={{ fontSize: '1.0625rem', color: 'var(--text-secondary)', lineHeight: 1.7, fontWeight: 300, overflowWrap: 'anywhere' }}>
                  {blog.excerpt}
                </p>
              )}

              {tags.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 16 }}>
                  {tags.map((tag) => (
                    <TagBadge key={tag.id} name={tag.name} slug={tag.slug} color={tag.color} />
                  ))}
                </div>
              )}
            </header>

            {/* Cover, after the title. It used to run full-bleed above the page
                at 21:9 (up to 480px tall), which pushed the title to the bottom
                of a 1440x900 screen and, on a phone, cut the top and bottom off
                a 16:9 cover (Edison lost his head). In the article column at
                the covers' own 16:9 nothing is cropped at any width.
                Under it, the credit stored as the media caption: some covers
                are CC BY-SA / BY-NC-SA and must name their author, and none
                was shown until #165. */}
            {heroUrl ? (
              <figure style={{ margin: '0 0 40px' }}>
              <div style={{ position: 'relative', width: '100%', aspectRatio: '16/9', overflow: 'hidden', borderRadius: 8, border: '1px solid var(--border-subtle)', background: 'var(--bg-elevated)' }}>
                <Image
                  src={heroUrl}
                  alt={cover?.alt ?? blog.title}
                  fill
                  // The cover is the post's largest paint. Next 16's preload no
                  // longer implies a high fetch priority the way priority did.
                  preload
                  fetchPriority="high"
                  className="object-cover"
                  // The column is at most 668px (1024 container - 260 sidebar - gaps).
                  sizes="(min-width: 1024px) 668px, 100vw"
                />
              </div>
              {cover?.caption && (
                <figcaption style={{ marginTop: 8, fontSize: '0.75rem', lineHeight: 1.5, color: 'var(--text-tertiary)' }}>
                  {cover.caption}
                </figcaption>
              )}
              </figure>
            ) : (
              <div style={{ height: 1, background: 'var(--border-subtle)', marginBottom: 32 }} />
            )}

            {/* Body */}
            <div style={{ color: 'var(--text-secondary)' }}>
              <LexicalRenderer content={blog.content} withHeadingIds tableLabel={tCommon('tableRegion')} />
            </div>

            {/* Share buttons */}
            <div style={{ marginTop: 40, paddingTop: 24, borderTop: '1px solid var(--border-subtle)' }}>
              <ShareButtons
                url={`${BASE}/${locale}/blog/${slug}`}
                title={blog.title}
              />
            </div>

            {/* Back link */}
            <div style={{ marginTop: 24 }}>
              <Link
                href="/blog"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: 13,
                  fontWeight: 510,
                  color: 'var(--accent-primary)',
                  textDecoration: 'none',
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 12H5M12 5l-7 7 7 7"/>
                </svg>
                {t('backToAll')}
              </Link>
            </div>

            {/* Related projects: what this post is about. */}
            {relatedProjects.length > 0 && projectLabels && (
              <div style={{ marginTop: 64, paddingTop: 48, borderTop: '1px solid var(--border-subtle)' }}>
                <h2 style={{ fontSize: 13, fontWeight: 510, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-tertiary)', marginBottom: 24 }}>
                  {t('relatedProjects', { count: relatedProjects.length })}
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(260px, 100%), 1fr))', gap: 16 }}>
                  {relatedProjects.filter((p) => p.slug).map((project) => (
                    <ProjectMiniCard key={project.id} project={project} labels={projectLabels} />
                  ))}
                </div>
              </div>
            )}

            {/* Related Posts */}
            {relatedDocs.length > 0 && (
              <div style={{ marginTop: 64, paddingTop: 48, borderTop: '1px solid var(--border-subtle)' }}>
                {/* h2, like the comments heading below: as an h3 it came straight
                    after the title's h1 on a post with no ## sections, a skipped
                    level (Lighthouse heading-order). */}
                <h2 style={{ fontSize: 13, fontWeight: 510, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-tertiary)', marginBottom: 24 }}>
                  {t('relatedPosts')}
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(280px, 100%), 1fr))', gap: 16 }}>
                  {relatedDocs.map((related) => (
                    <BlogCard
                      heading="h3"
                      key={related.id}
                      title={related.title}
                      slug={related.slug}
                      excerpt={related.excerpt}
                      coverImage={populated(related.coverImage)}
                      category={populated(related.category)}
                      tags={populatedList(related.tags)}
                      publishedAt={related.publishedAt}
                      featured={related.featured}
                      content={related.content}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* ── Comments ── */}
            <div style={{ marginTop: 64, display: 'flex', flexDirection: 'column', gap: 40 }}>
              <CommentList postId={blog.id} />

              <div style={{ height: 1, background: 'var(--border-subtle)' }} />

              <div>
                <h2 style={{ fontSize: 16, fontWeight: 510, color: 'var(--text-primary)', marginBottom: 24 }}>
                  {t('leaveComment')}
                </h2>
                <CommentForm postId={blog.id} />
                <Toaster />
                <p style={{ marginTop: 12, fontSize: 12, color: 'var(--text-tertiary)' }}>
                  {t('commentDisclaimer')}
                </p>
              </div>
            </div>
          </article>

          {/* Right column: TOC + Sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
            <TableOfContents headings={tocHeadings} />
            <Sidebar {...sidebar} />
          </div>
        </div>
      </main>
    </div>
  )
}
