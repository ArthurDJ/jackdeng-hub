import { Link } from '@/i18n/navigation'
import type { Project } from '@/payload-types'
import { projectBadge, type BadgeLabels } from '@/lib/projectBadge'

interface ProjectMiniCardProps {
  project: Pick<Project, 'id' | 'name' | 'slug' | 'shortDescription' | 'techStack' | 'status' | 'year'>
  labels: BadgeLabels
}

/**
 * The small project card: "Other projects" on a project page and "Related
 * project" on a post. One card, one link; the locale prefix comes from
 * next-intl's Link.
 */
export function ProjectMiniCard({ project, labels }: ProjectMiniCardProps) {
  const badge = projectBadge(project, labels)
  const tech: string[] = (project.techStack ?? []).map((t) => t.tech).filter(Boolean)
  return (
    <Link href={`/projects/${project.slug}`} style={{ textDecoration: 'none', minWidth: 0 }}>
      <div className="ds-card-hover" style={{
        background: 'var(--bg-panel)', border: '1px solid var(--border-default)',
        borderRadius: 10, padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 8,
      }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 6 }}>
          <span style={{ fontSize: 14, fontWeight: 510, color: 'var(--text-primary)', lineHeight: 1.4, minWidth: 0, overflowWrap: 'anywhere' }}>{project.name}</span>
          {badge && (
            <span style={{ fontSize: 10, fontWeight: 510, padding: '2px 6px', borderRadius: 9999, whiteSpace: 'nowrap', background: badge.colors.bg, color: badge.colors.text, border: `1px solid ${badge.colors.border}`, flexShrink: 0 }}>
              {badge.label}
            </span>
          )}
        </div>
        <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0, overflowWrap: 'anywhere' }}>
          {project.shortDescription}
        </p>
        {tech.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
            {tech.slice(0, 3).map((t) => (
              <span key={t} style={{ fontSize: 10, padding: '2px 6px', borderRadius: 9999, background: 'var(--bg-elevated)', color: 'var(--text-secondary)', border: '1px solid var(--border-default)' }}>{t}</span>
            ))}
            {tech.length > 3 && (
              <span style={{ fontSize: 10, color: 'var(--text-tertiary)', alignSelf: 'center' }}>+{tech.length - 3}</span>
            )}
          </div>
        )}
      </div>
    </Link>
  )
}
