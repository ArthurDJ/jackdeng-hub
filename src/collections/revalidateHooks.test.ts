import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { CollectionConfig } from 'payload'

vi.mock('next/cache', () => ({
  revalidatePath: vi.fn(),
  revalidateTag: vi.fn(),
}))

const { revalidatePath } = await import('next/cache')
const { Blogs } = await import('./Blogs')
const { Categories } = await import('./Categories')
const { Comments } = await import('./Comments')
const { Media } = await import('./Media')
const { Projects } = await import('./Projects')
const { Tags } = await import('./Tags')
const { Tools } = await import('./Tools')

/**
 * Every collection whose documents show up on public pages has to expire the
 * caches when one is saved or deleted (src/lib/revalidate.ts). Media had no
 * hooks until the 2026-12 audit: a new caption or a replaced image stayed off
 * the site for up to an hour. Users is left out: no page shows a user.
 */
const VISIBLE: CollectionConfig[] = [Blogs, Categories, Comments, Media, Projects, Tags, Tools]

beforeEach(() => {
  vi.mocked(revalidatePath).mockReset()
})

describe('cache hooks on the collections pages show', () => {
  it.each(VISIBLE.map((c) => [c.slug, c] as const))('%s has afterChange and afterDelete hooks', (_slug, c) => {
    expect(c.hooks?.afterChange?.length).toBeGreaterThan(0)
    expect(c.hooks?.afterDelete?.length).toBeGreaterThan(0)
  })

  it('media expires the whole site after an edit and after a delete', async () => {
    const args = { doc: { id: 7 }, previousDoc: { id: 7 }, collection: Media } as never
    for (const hook of Media.hooks?.afterChange ?? []) await hook(args)
    for (const hook of Media.hooks?.afterDelete ?? []) await hook(args)
    const site = vi.mocked(revalidatePath).mock.calls.filter(([p, t]) => p === '/' && t === 'layout')
    expect(site).toHaveLength(2)
  })
})
