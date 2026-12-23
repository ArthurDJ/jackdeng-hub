/**
 * Which posts tell the story behind which project, keyed by project slug.
 * Project pages list a project's posts under "Related posts"; a post page
 * lists the projects that name it under "Related project".
 *
 * Kept here rather than as a relationship field: it needs no migration, and
 * the pairs change only when a post about a project is written, which is a
 * pull request anyway.
 *
 * Only slugs live here. Both pages look the posts up with
 * `status: 'published'`, so a slug of a draft (or one that was unpublished
 * or renamed) shows nothing and no title leaks. Every save of a visible post
 * expires the whole site's cache (src/lib/revalidate.ts), so a post appears
 * on its project's page as soon as it is published.
 *
 * Slugs are both collections' URL slugs, which /admin can change: renaming a
 * project or post drops its pairing here until the slug is updated.
 */
export const PROJECT_POSTS: Readonly<Record<string, readonly string[]>> = {
  'rental-search': ['which-rental-to-contact-first'],
  'flight-trip-planning': ['when-the-cheapest-flight-is-wrong', 'flight-skill-v3'],
  'jackdeng-hub': ['one-app-one-deploy', 'the-redirect-i-explained-away', 'each-layer-assumes-the-last-failed'],
  'enterprise-manufacturing-analytics': ['from-sql-server-to-databricks'],
  'data-hub': ['three-services-to-one'],
}

/** The post slugs paired with a project; empty when it has none. */
export function postsForProject(projectSlug: string | null | undefined): string[] {
  return projectSlug ? [...(PROJECT_POSTS[projectSlug] ?? [])] : []
}

/** The project slugs a post is paired with, in the order of PROJECT_POSTS. */
export function projectsForPost(postSlug: string | null | undefined): string[] {
  if (!postSlug) return []
  return Object.entries(PROJECT_POSTS)
    .filter(([, posts]) => posts.includes(postSlug))
    .map(([project]) => project)
}
