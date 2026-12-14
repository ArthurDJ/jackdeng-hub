'use client'

import { useSyncExternalStore } from 'react'
import { resolveSnow, snowStorageKey } from '@/lib/snowSeason'

/**
 * Shared state of the seasonal snowfall. The canvas host lives in the locale
 * layout and the toggle in the Navbar, which every page renders on its own,
 * so they meet here (same pattern as commandPaletteStore).
 *
 * Starts unavailable, which is also what the server renders: SnowHost
 * fills it in after mount, from the visitor's local date.
 */
export type SnowState = { available: boolean; enabled: boolean; persist: boolean; seasonYear: number }

/** What SnowHost reads from the browser; the store adds the in-memory choice. */
export type SnowEnv = { now: Date; search: string; reducedMotion: boolean; storedOff: (key: string) => boolean }

const OFF: SnowState = { available: false, enabled: false, persist: false, seasonYear: 0 }

let state: SnowState = OFF
// The choice made while only ?snow=1 makes it available (outside the
// season). Kept for this page's life, never stored: see resolveSnow.
let sessionOff = false
const listeners = new Set<() => void>()

function set(next: SnowState) {
  if (
    next.available === state.available &&
    next.enabled === state.enabled &&
    next.persist === state.persist &&
    next.seasonYear === state.seasonYear
  ) return
  state = next
  listeners.forEach((l) => l())
}

export const snowStore = {
  subscribe(listener: () => void) {
    listeners.add(listener)
    return () => { listeners.delete(listener) }
  },
  getSnapshot: () => state,
  getServerSnapshot: () => OFF,
  /** Re-decide from the browser's current date, query, preferences and storage. */
  refresh(env: SnowEnv) {
    set(resolveSnow({ ...env, sessionOff }))
  },
  /**
   * The navbar toggle. In the season, off is stored for the rest of that
   * season only; under ?snow=1 outside it, the choice stays in memory.
   */
  setEnabled(enabled: boolean) {
    if (!state.available) return
    if (state.persist) {
      try {
        const key = snowStorageKey(state.seasonYear)
        if (enabled) localStorage.removeItem(key)
        else localStorage.setItem(key, '1')
      } catch {
        // Storage blocked (private mode, quota): the choice holds until the
        // next refresh (the tab shown again) re-reads storage.
      }
    } else {
      sessionOff = !enabled
    }
    set({ ...state, enabled })
  },
}

export function useSnow(): SnowState {
  return useSyncExternalStore(snowStore.subscribe, snowStore.getSnapshot, snowStore.getServerSnapshot)
}
