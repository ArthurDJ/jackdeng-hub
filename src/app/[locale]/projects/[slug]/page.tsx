import type { Metadata } from 'next'
import { cache } from 'react'
import { asLocale } from '@/i18n/routing'
import { populated, populatedList } from '@/lib/relations'
import type { Project } from '@/payload-types'
import Image from 'next/image'
import { Link } from '@/i18n/navigation'
import { notFound } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import { getPayload, orEmpty } from '@/lib/payload'
import { LexicalRenderer } from '@/components/LexicalRenderer'
import { Navbar } from '@/components/Navbar'
import { badgeLabels, projectBadge } from '@/lib/projectBadge'
import { projectDiagram } from '@/lib/projectDiagrams'
import { ProjectDiagram } from '@/components/ProjectDiagram'
import { toJsonLd } from '@/lib/jsonLd'
import { ogCardUrl } from '@/lib/ogCard'
import { localeAlternates } from '@/lib/alternates'
import { fitDescription, pageTitle } from '@/lib/metaText'
import { PROJECT_SORT } from '@/lib/projectOrder'
import { postsForProject } from '@/lib/projectPosts'
import { BlogCard } from '@/components/BlogCard'
import { ProjectMiniCard } from '@/components/ProjectMiniCard'

// ISR, same as blog/[slug]. This page was force-dynamic from v1.3.1 until
// now; the DYNAMIC_SERVER_USAGE 500 that prompted it was the layout reading
// request headers (fixed by setRequestLocale in #26), not the build-time
// path list. Admin edits show up within the revalidate window.
export const revalidate = 3600

type Props = { params: Promise<{ slug: string; locale: string }> }

const BASE = process.env.NEXT_PUBLIC_SERVER_URL ?? 'https://jackdeng.cc'

export async function generateStaticParams() {
  const payload = await getPayload()
  const { docs } = await payload.find({
    collection: 'projects',
    limit: 1000,
    depth: 0,
  })

  const paths = []
  for (const doc of docs) {
    if (!doc.slug) continue
    for (const locale of ['en', 'zh']) {
      paths.push({ locale, slug: doc.slug })
    }
  }
  return paths
}

// generateMetadata and the page both need the project; cache() makes that
// one query per render instead of two.
const getProject = cache(async (slug: string, locale: string): Promise<Project | null> => {
  const payload = await getPayload()
  const { docs } = await payload.find({
    collection: 'projects',
    where: { slug: { equals: slug } },
    depth: 1,
    limit: 1,
    locale: asLocale(locale),
  })
  return docs[0] ?? null
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, locale } = await params
  const project = await getProject(slug, locale)
  if (!project) return { title: 'Not Found' }

  const title = project.name
  const description = project.shortDescription
  // Always the generated card: a cover is a 16:9 WebP, which LinkedIn's
  // scraper does not reliably take, and was declared as 1200x630 anyway.
  const ogImage = ogCardUrl(BASE, { title, type: 'project' })

  return {
    title: pageTitle(title, locale),
    description: fitDescription(description, locale),
    openGraph: {
      url: `${BASE}/${locale}/projects/${slug}`,
      title: `${title} — Jack Deng`,
      description,
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      images: [ogImage],
    },
    alternates: localeAlternates(locale, `/projects/${slug}`),
  }
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug, locale } = await params
  const project = await getProject(slug, locale)
  if (!project) notFound()

  const t = await getTranslations({ locale, namespace: 'projects' })
  const tHome = await getTranslations({ locale, namespace: 'home' })
  const tCommon = await getTranslations({ locale, namespace: 'common' })

  const techStack: string[] = (project.techStack ?? []).map((t) => t.tech).filter(Boolean)
  const coverUrl: string | null = populated(project.coverImage)?.url ?? null
  const logoUrl: string | null = populated(project.logo)?.url ?? null
  const labels = badgeLabels(tHome)
  const badge = projectBadge(project, labels)
  const diagram = projectDiagram(slug)

  // Other projects (exclude current). Optional: the page is still worth
  // serving without them.
  const payload = await getPayload()
  const { docs: otherProjects } = await orEmpty(payload.find({
    collection: 'projects',
    where: { slug: { not_equals: slug } },
    sort: PROJECT_SORT,
    depth: 1,
    limit: 3,
    locale: asLocale(locale),
  }), `other projects for projects/${slug} (${locale})`)

  // Posts about this project (src/lib/projectPosts.ts). Published only, so a
  // paired draft shows nothing; optional, like the other projects above.
  const postSlugs = postsForProject(slug)
  const { docs: relatedPosts } = postSlugs.length
    ? await orEmpty(payload.find({
        collection: 'blogs',
        where: { status: { equals: 'published' }, slug: { in: postSlugs } },
        sort: '-publishedAt',
        depth: 1,
        limit: postSlugs.length,
        locale: asLocale(locale),
      }), `related posts for projects/${slug} (${locale})`)
    : { docs: [] }

  // JSON-LD
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: project.name,
    description: project.shortDescription,
    url: `${BASE}/${locale}/projects/${slug}`,
    ...(project.link ? { sameAs: project.link } : {}),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(jsonLd) }}
      />

      <Navbar />
      <main id="main" className="ds-container" style={{ paddingTop: '2.5rem', paddingBottom: '4rem' }}>
        {/* Breadcrumb */}
        <nav style={{ marginBottom: '1.5rem', fontSize: '0.8125rem', color: 'var(--text-tertiary)', display: 'flex', alignItems: 'center', gap: 6 }}>
          <Link href="/projects" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>
            {t('title')}
          </Link>
          <span>/</span>
          <span style={{ color: 'var(--text-primary)', minWidth: 0, overflowWrap: 'anywhere' }}>{project.name}</span>
        </nav>

        <div style={{ maxWidth: 800 }}>
          {/* Cover image */}
          {coverUrl && (
            <div style={{ marginBottom: '2rem', borderRadius: 12, overflow: 'hidden', border: '1px solid var(--border-default)' }}>
              <Image
                src={coverUrl}
                alt={project.name}
                width={1200}
                height={630}
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
          )}

          {/* Header: logo + name + status */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, marginBottom: '1rem' }}>
            {logoUrl && (
              <Image
                src={logoUrl}
                alt={`${project.name} logo`}
                width={48}
                height={48}
                style={{ borderRadius: 10, flexShrink: 0 }}
              />
            )}
            {/* min-width: 0 so a long unbroken name (CamelCase, no spaces)
                wraps inside the column instead of widening the page. */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <h1 style={{ fontSize: 'clamp(1.5rem, 1rem + 2vw, 2rem)', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.03em', margin: 0, minWidth: 0, overflowWrap: 'anywhere' }}>
                  {project.name}
                </h1>
                {badge && (
                  <span style={{
                    fontSize: 12, fontWeight: 510, padding: '3px 10px', borderRadius: 9999,
                    background: badge.colors.bg, color: badge.colors.text, border: `1px solid ${badge.colors.border}`,
                  }}>
                    {badge.label}
                  </span>
                )}
              </div>
              <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.6, margin: '0.4rem 0 0', overflowWrap: 'anywhere' }}>
                {project.shortDescription}
              </p>
            </div>
          </div>

          {diagram && <ProjectDiagram slug={slug} stages={diagram} />}

          {/* Tech stack */}
          {techStack.length > 0 && (
            <div style={{ marginBottom: '1.75rem' }}>
              <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>
                {t('techStack')}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {techStack.map((tech) => (
                  <span key={tech} style={{
                    fontSize: 12, padding: '4px 10px', borderRadius: 9999,
                    background: 'var(--bg-elevated)', color: 'var(--text-secondary)',
                    border: '1px solid var(--border-default)', fontWeight: 500,
                  }}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Action buttons */}
          {(project.link || project.githubLink) && (
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: '2rem' }}>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 6,
                    padding: '8px 16px', borderRadius: 8, fontSize: 13, fontWeight: 600,
                    background: 'var(--accent-solid)', color: '#fff', textDecoration: 'none',
                    border: 'none',
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
                  </svg>
                  {t('viewLiveProject')}
                </a>
              )}
              {project.githubLink && (
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 6,
                    padding: '8px 16px', borderRadius: 8, fontSize: 13, fontWeight: 600,
                    background: 'var(--bg-elevated)', color: 'var(--text-primary)',
                    textDecoration: 'none', border: '1px solid var(--border-default)',
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
                  </svg>
                  {t('viewOnGitHub')}
                </a>
              )}
            </div>
          )}

          {/* Long description */}
          {project.longDescription && (
            <div className="prose-ds" style={{ marginBottom: '3rem' }}>
              <LexicalRenderer content={project.longDescription} tableLabel={tCommon('tableRegion')} />
            </div>
          )}

          {/* Divider */}
          <div style={{ height: 1, background: 'var(--border-default)', margin: '2rem 0' }} />

          {/* Back link */}
          <Link
            href="/projects"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 500 }}
          >
            {t('backToProjects')}
          </Link>
        </div>

        {/* Posts about this project; no heading when there are none. */}
        {relatedPosts.length > 0 && (
          <section style={{ marginTop: '4rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '1.25rem', letterSpacing: '-0.02em' }}>
              {t('relatedPosts')}
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(280px, 100%), 1fr))', gap: '1rem' }}>
              {relatedPosts.map((post) => (
                <BlogCard
                  heading="h3"
                  key={post.id}
                  title={post.title}
                  slug={post.slug}
                  excerpt={post.excerpt}
                  coverImage={populated(post.coverImage)}
                  category={populated(post.category)}
                  tags={populatedList(post.tags)}
                  publishedAt={post.publishedAt}
                  featured={post.featured}
                  content={post.content}
                />
              ))}
            </div>
          </section>
        )}

        {/* Other projects */}
        {otherProjects.length > 0 && (
          <section style={{ marginTop: '4rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '1.25rem', letterSpacing: '-0.02em' }}>
              {t('relatedProjects')}
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(260px, 100%), 1fr))', gap: '1rem' }}>
              {otherProjects.filter(p => p.slug).map((other) => (
                <ProjectMiniCard key={other.id} project={other} labels={labels} />
              ))}
            </div>
          </section>
        )}
      </main>
    </>
  )
}
