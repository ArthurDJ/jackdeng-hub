'use client'

import { useSyncExternalStore } from 'react'
import { snowStorageKey } from '@/lib/snowSeason'

/**
 * Shared state of the seasonal snowfall. The canvas host lives in the locale
 * layout and the toggle in the Navbar, which every page renders on its own,
 * so they meet here (same pattern as commandPaletteStore).
 *
 * Starts unavailable, which is also what the server renders: SnowHost
 * fills it in after mount, from the visitor's local date.
 */
export type SnowState = { available: boolean; enabled: boolean; seasonYear: number }

const OFF: SnowState = { available: false, enabled: false, seasonYear: 0 }

let state: SnowState = OFF
const listeners = new Set<() => void>()

function set(next: SnowState) {
  if (next.available === state.available && next.enabled === state.enabled && next.seasonYear === state.seasonYear) return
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
  set,
  /** The navbar toggle. Off is remembered for the rest of this season only. */
  setEnabled(enabled: boolean) {
    if (!state.available) return
    try {
      const key = snowStorageKey(state.seasonYear)
      if (enabled) localStorage.removeItem(key)
      else localStorage.setItem(key, '1')
    } catch {
      // Storage blocked (private mode, quota): the choice lasts for this page.
    }
    set({ ...state, enabled })
  },
}

export function useSnow(): SnowState {
  return useSyncExternalStore(snowStore.subscribe, snowStore.getSnapshot, snowStore.getServerSnapshot)
}
