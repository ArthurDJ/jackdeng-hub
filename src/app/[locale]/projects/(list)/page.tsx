import type { Metadata } from 'next'
import { Link } from '@/i18n/navigation'
import { BENTO_GRID, bentoSpan } from '@/lib/bento'
import { getTranslations } from 'next-intl/server'
import { getPayload } from '@/lib/payload'
import { Navbar } from '@/components/Navbar'
import { asLocale } from '@/i18n/routing'
import { badgeLabels, projectBadge } from '@/lib/projectBadge'
import { ProjectCardCover } from '@/components/ProjectDiagram'
import { localeAlternates } from '@/lib/alternates'
import { siteOpenGraph } from '@/lib/siteOpenGraph'
import { PROJECT_SORT } from '@/lib/projectOrder'

export const revalidate = 3600

type Props = { params: Promise<{ locale: string }> }

const BASE = process.env.NEXT_PUBLIC_SERVER_URL ?? 'https://jackdeng.cc'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'projects' })
  return {
    title: t('title'),
    description: t('subtitle'),
    alternates: localeAlternates(locale, '/projects'),
    openGraph: { ...(await siteOpenGraph(locale)), url: `${BASE}/${locale}/projects` },
  }
}

export default async function ProjectsPage({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'projects' })
  const tHome = await getTranslations({ locale, namespace: 'home' })
  const labels = badgeLabels(tHome)

  const payload = await getPayload()
  const { docs: projects } = await payload.find({
    collection: 'projects',
    sort: PROJECT_SORT,
    depth: 1,
    limit: 100,
    locale: asLocale(locale),
  })

  return (
    <>
      <Navbar />
      <main id="main" className="ds-container" style={{ paddingTop: '3rem', paddingBottom: '4rem' }}>
      {/* Page header */}
      <div style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.03em', marginBottom: '0.5rem' }}>
          {t('title')}
        </h1>
        <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          {t('subtitle')}
        </p>
      </div>

      {/* Projects grid */}
      {projects.length === 0 ? (
        <p style={{ color: 'var(--text-secondary)' }}>{t('noProjects')}</p>
      ) : (
        <div className={BENTO_GRID}>
          {projects.map((project, i) => {
            const badge = projectBadge(project, labels)
            const techStack: string[] = (project.techStack ?? []).map((t) => t.tech).filter(Boolean)
            const hasSlug = Boolean(project.slug)

            const CardInner = (
              <div
                className={hasSlug ? 'ds-card-hover ds-spotlight ds-tilt' : undefined}
                style={{
                  background: 'var(--bg-panel)',
                  border: '1px solid var(--border-default)',
                  borderRadius: 12,
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                  width: '100%',
                  textDecoration: 'none',
                  color: 'inherit',
                }}
              >
                <ProjectCardCover slug={project.slug} />
                <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                {/* Name + status */}
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
                  {/* min-width 0 + anywhere: a long name with no spaces wraps
                      instead of pushing the badge out of the card. */}
                  <h2 style={{ fontSize: 15, fontWeight: 510, color: 'var(--text-primary)', lineHeight: 1.4, margin: 0, minWidth: 0, overflowWrap: 'anywhere' }}>
                    {project.name}
                  </h2>
                  {badge && (
                    <span style={{
                      fontSize: 11, fontWeight: 510, padding: '2px 8px', borderRadius: 9999,
                      whiteSpace: 'nowrap', background: badge.colors.bg, color: badge.colors.text, border: `1px solid ${badge.colors.border}`,
                      flexShrink: 0,
                    }}>
                      {badge.label}
                    </span>
                  )}
                </div>

                {/* Short description */}
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, flex: 1, margin: 0, overflowWrap: 'anywhere' }}>
                  {project.shortDescription}
                </p>

                {/* Tech stack tags */}
                {techStack.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
                    {techStack.slice(0, 5).map((tech) => (
                      <span key={tech} style={{
                        fontSize: 11, padding: '2px 8px', borderRadius: 9999,
                        background: 'var(--bg-elevated)', color: 'var(--text-secondary)',
                        border: '1px solid var(--border-default)',
                      }}>
                        {tech}
                      </span>
                    ))}
                    {techStack.length > 5 && (
                      <span style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>+{techStack.length - 5}</span>
                    )}
                  </div>
                )}

                {/* CTA */}
                {hasSlug && (
                  <span style={{
                    display: 'inline-flex', alignItems: 'center', gap: 4,
                    fontSize: 12, fontWeight: 510, color: 'var(--accent-primary)', marginTop: 4,
                  }}>
                    {t('viewDetails')}
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 5l7 7m0 0l-7 7m7-7H3"/>
                    </svg>
                  </span>
                )}
                </div>
              </div>
            )

            return hasSlug ? (
              <Link key={project.id} href={`/projects/${project.slug}`} className={bentoSpan(i, projects.length)} style={{ textDecoration: 'none', display: 'flex', minWidth: 0 }}>
                {CardInner}
              </Link>
            ) : (
              <div key={project.id} className={bentoSpan(i, projects.length)} style={{ display: 'flex', minWidth: 0 }}>
                {CardInner}
              </div>
            )
          })}
        </div>
      )}
      {projects.length > 0 && (
        <p style={{ marginTop: '2rem', textAlign: 'right' }}>
          <Link href="/projects/archive" style={{ fontSize: 13, fontWeight: 510, color: 'var(--accent-primary)', textDecoration: 'none' }}>
            {t('archiveLink')}
          </Link>
        </p>
      )}
      </main>
    </>
  )
}
