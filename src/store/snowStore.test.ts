import { beforeEach, describe, expect, it, vi } from 'vitest'

// localStorage for plain Node, recording writes.
function fakeStorage() {
  const data = new Map<string, string>()
  return {
    data,
    getItem: (k: string) => data.get(k) ?? null,
    setItem: vi.fn((k: string, v: string) => { data.set(k, v) }),
    removeItem: vi.fn((k: string) => { data.delete(k) }),
  }
}

const at = (y: number, m: number, d: number) => new Date(y, m - 1, d, 12)

let storage: ReturnType<typeof fakeStorage>
let snowStore: typeof import('./snowStore').snowStore

beforeEach(async () => {
  storage = fakeStorage()
  vi.stubGlobal('localStorage', storage)
  vi.resetModules() // fresh module state (the store and its in-memory choice)
  snowStore = (await import('./snowStore')).snowStore
})

const env = (now: Date, search = '') => ({
  now,
  search,
  reducedMotion: false,
  storedOff: (k: string) => storage.getItem(k) === '1',
})

describe('snowStore', () => {
  it('starts unavailable, like the server', () => {
    expect(snowStore.getSnapshot()).toMatchObject({ available: false, enabled: false })
  })

  it('stores "off" for the season, and re-reads it (another tab, the tab shown again)', () => {
    snowStore.refresh(env(at(2026, 12, 24)))
    snowStore.setEnabled(false)
    expect(storage.data.get('jd-snow-off-2026')).toBe('1')
    expect(snowStore.getSnapshot().enabled).toBe(false)

    // Another tab switched it back on: the storage event triggers a refresh.
    storage.data.delete('jd-snow-off-2026')
    snowStore.refresh(env(at(2026, 12, 24)))
    expect(snowStore.getSnapshot().enabled).toBe(true)
  })

  it('keeps a ?snow=1 choice outside the season in memory only', () => {
    snowStore.refresh(env(at(2026, 12, 13), '?snow=1'))
    snowStore.setEnabled(false)
    expect(storage.setItem).not.toHaveBeenCalled()
    expect(storage.removeItem).not.toHaveBeenCalled()
    expect(snowStore.getSnapshot()).toMatchObject({ available: true, enabled: false, persist: false })

    // Re-deciding on the same page (tab shown again) keeps the choice...
    snowStore.refresh(env(at(2026, 12, 13), '?snow=1'))
    expect(snowStore.getSnapshot().enabled).toBe(false)
  })

  it('does not carry a ?snow=1 choice into the real season', async () => {
    snowStore.refresh(env(at(2026, 12, 13), '?snow=1'))
    snowStore.setEnabled(false)
    // A new page load (fresh module) on 20 December reads only storage.
    vi.resetModules()
    const fresh = (await import('./snowStore')).snowStore
    fresh.refresh(env(at(2026, 12, 20)))
    expect(fresh.getSnapshot()).toMatchObject({ available: true, enabled: true })
  })

  it('re-decides the season when refreshed on a later day', () => {
    snowStore.refresh(env(at(2026, 12, 19)))
    expect(snowStore.getSnapshot().available).toBe(false)
    snowStore.refresh(env(at(2026, 12, 20)))
    expect(snowStore.getSnapshot().available).toBe(true)
    snowStore.refresh(env(at(2027, 1, 2)))
    expect(snowStore.getSnapshot().available).toBe(false)
  })
})
