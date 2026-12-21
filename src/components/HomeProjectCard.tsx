// A server component: next-intl's useTranslations works here too.
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import type { Project } from '@/payload-types'
import { badgeLabels, projectBadge } from '@/lib/projectBadge'
import { ProjectCardCover } from '@/components/ProjectDiagram'

interface HomeProjectCardProps {
  project: Project
}

export function HomeProjectCard({ project }: HomeProjectCardProps) {
  const t = useTranslations('home')
  const badge = projectBadge(project, badgeLabels(t))
  const techStack: string[] = (project.techStack ?? []).map((ts) => ts.tech).filter(Boolean)
  const hasSlug = Boolean(project.slug)

  const cardStyle: React.CSSProperties = {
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
  }

  const inner = (
    <div className="ds-card-hover ds-spotlight ds-tilt print:break-inside-avoid" style={cardStyle}>
      {/* Cover: the project's architecture in miniature, or plain dots when
          it has none. Decoration either way, and left off paper. */}
      <ProjectCardCover slug={project.slug} />
      <div style={{ padding: '16px 20px 20px', display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
        {/* min-width 0 + anywhere: a long name with no spaces wraps instead
            of pushing the status badge out of the card. */}
        <h3 style={{ fontSize: 15, fontWeight: 510, color: 'var(--text-primary)', lineHeight: 1.4, minWidth: 0, overflowWrap: 'anywhere' }}>
          {project.name}
        </h3>
        {badge && (
          <span style={{
            fontSize: 11, fontWeight: 510, padding: '2px 8px', borderRadius: 9999,
            whiteSpace: 'nowrap', background: badge.colors.bg, color: badge.colors.text, border: `1px solid ${badge.colors.border}`, flexShrink: 0,
          }}>
            {badge.label}
          </span>
        )}
      </div>
      <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, flex: 1, overflowWrap: 'anywhere' }}>
        {project.shortDescription}
      </p>
      {techStack.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
          {techStack.slice(0, 4).map((tech: string) => (
            <span key={tech} style={{
              fontSize: 10, padding: '2px 7px', borderRadius: 9999,
              background: 'var(--bg-elevated)', color: 'var(--text-secondary)',
              border: '1px solid var(--border-default)',
            }}>
              {tech}
            </span>
          ))}
          {/* How many more, as on /projects: four chips alone read as the
              whole stack. */}
          {techStack.length > 4 && (
            <span style={{ fontSize: 10, color: 'var(--text-tertiary)', alignSelf: 'center' }}>+{techStack.length - 4}</span>
          )}
        </div>
      )}
      <div className="print:hidden!" style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 4 }}>
        {hasSlug && (
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 4,
            fontSize: 12, fontWeight: 510, color: 'var(--accent-primary)',
          }}>
            {t('viewProject')}
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M14 5l7 7m0 0l-7 7m7-7H3"/>
            </svg>
          </span>
        )}
        {/* Something a visitor can check: the source is public. Plain text,
            not a link; the GitHub button is on the project page. */}
        {project.githubLink && (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--text-tertiary)' }}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
            </svg>
            {t('openSource')}
          </span>
        )}
        {/* No "Live" link here. The whole card is one link to the project page,
            which has the live and GitHub links; a second link nested inside it
            was a span with onClick that no keyboard could reach, and the only
            reason this file was a client component. */}
      </div>
      </div>
    </div>
  )

  return hasSlug ? (
    // Locale-less: this Link is next-intl's and adds the prefix itself. Writing
    // /${locale}/ here produced /en/en/projects/…, and every card on the home
    // page led to a 404.
    <Link href={`/projects/${project.slug}`} style={{ textDecoration: 'none', display: 'flex', flex: 1, minWidth: 0 }}>
      {inner}
    </Link>
  ) : (
    <div style={{ display: 'flex', flex: 1, minWidth: 0 }}>
      {inner}
    </div>
  )
}
