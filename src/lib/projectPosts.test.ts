import { describe, expect, it } from 'vitest'
import { PROJECT_POSTS, postsForProject, projectsForPost } from './projectPosts'

// What the Projects and Blogs slug hooks normalise to: anything else could
// never match a stored slug.
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

describe('PROJECT_POSTS', () => {
  it('uses slugs in the shape the collections store', () => {
    for (const [project, posts] of Object.entries(PROJECT_POSTS)) {
      expect(project).toMatch(SLUG)
      for (const post of posts) expect(post, `${project} → ${post}`).toMatch(SLUG)
    }
  })

  it('lists each post once per project, and every project with at least one post', () => {
    for (const [project, posts] of Object.entries(PROJECT_POSTS)) {
      expect(posts.length, project).toBeGreaterThan(0)
      expect(new Set(posts).size, project).toBe(posts.length)
    }
  })
})

describe('postsForProject / projectsForPost', () => {
  it('reads the map both ways', () => {
    expect(postsForProject('flight-trip-planning')).toEqual(['when-the-cheapest-flight-is-wrong', 'flight-skill-v3'])
    expect(projectsForPost('flight-skill-v3')).toEqual(['flight-trip-planning'])
    expect(projectsForPost('from-sql-server-to-databricks')).toEqual(['enterprise-manufacturing-analytics'])
  })

  it('has nothing for an unpaired or missing slug', () => {
    expect(postsForProject('order-tracking-portal')).toEqual([])
    expect(postsForProject(undefined)).toEqual([])
    expect(projectsForPost('three-ideas-from-systems-engineering')).toEqual([])
    expect(projectsForPost(null)).toEqual([])
  })

  it('hands out copies, so a caller cannot edit the map', () => {
    postsForProject('rental-search').push('x')
    expect(PROJECT_POSTS['rental-search']).toEqual(['which-rental-to-contact-first'])
  })
})
