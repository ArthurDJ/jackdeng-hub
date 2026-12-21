/**
 * Ordering and link text for the project archive table (/projects/archive).
 *
 * `year` is free text an editor types, e.g. "2024", "2022–2023" or
 * "2024–present". Rows sort by the latest year they mention, newest first;
 * a range left open ("2024–", "至今", "present") counts as ongoing and goes
 * to the top. Rows with no year go last. Within a year, rows follow
 * `sortOrder` (lower first, unset last) and then the newest record, the same
 * order as /projects (src/lib/projectOrder.ts).
 */

const ONGOING = /(?:[-–—]\s*$|present|now|至今|现在)/i

export function yearKey(year?: string | null): number | null {
  if (!year?.trim()) return null
  if (ONGOING.test(year.trim())) return Number.POSITIVE_INFINITY
  const years = year.match(/\d{4}/g)
  return years ? Math.max(...years.map(Number)) : null
}

export function sortArchive<T extends { year?: string | null; sortOrder?: number | null; createdAt: string }>(rows: T[]): T[] {
  return [...rows].sort((a, b) => {
    const ka = yearKey(a.year)
    const kb = yearKey(b.year)
    if (ka !== kb) {
      if (ka === null) return 1
      if (kb === null) return -1
      return kb - ka
    }
    const oa = a.sortOrder ?? Number.POSITIVE_INFINITY
    const ob = b.sortOrder ?? Number.POSITIVE_INFINITY
    if (oa !== ob) return oa < ob ? -1 : 1
    return b.createdAt.localeCompare(a.createdAt)
  })
}

export type ArchiveLink = { kind: 'live' | 'github'; url: string }

/**
 * A row's links, live site first. The table shows each as a short label
 * ("Live ↗", "GitHub ↗") with the URL in its title: the URLs themselves made
 * the column so wide that at 640px the project names wrapped to 3–4 lines.
 */
export function archiveLinks(p: { link?: string | null; githubLink?: string | null }): ArchiveLink[] {
  const links: ArchiveLink[] = []
  if (p.link?.trim()) links.push({ kind: 'live', url: p.link.trim() })
  if (p.githubLink?.trim()) links.push({ kind: 'github', url: p.githubLink.trim() })
  return links
}
