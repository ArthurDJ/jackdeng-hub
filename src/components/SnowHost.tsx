'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'
import { resolveSnow } from '@/lib/snowSeason'
import { snowStore, useSnow } from '@/store/snowStore'

// The canvas and its animation loop are a separate chunk, fetched only when
// the season is on, the visitor has not switched it off, and the browser is
// idle after load. Outside the season nothing beyond this host ships.
const Snowfall = dynamic(() => import('./Snowfall').then((m) => m.Snowfall), { ssr: false })

function storedOff(key: string): boolean {
  try {
    return localStorage.getItem(key) === '1'
  } catch {
    return false
  }
}

/**
 * Seasonal snowfall, 20 December to 1 January in the visitor's local time
 * (src/lib/snowSeason.ts). Mounted in the public [locale] layout only, so
 * /admin never gets it.
 *
 * Decides after mount, never on the server: pages are ISR-cached, so the
 * server's date can be hours or days old, and deciding there would also make
 * the first client render disagree with the HTML. Both render nothing.
 */
export function SnowHost() {
  const { enabled } = useSnow()
  const [idle, setIdle] = useState(false)

  useEffect(() => {
    // Read once: ?snow= is a QA override for this visit. Client-side
    // navigation drops the query, and the layout (and this host) stays
    // mounted, so the decision carries over until a full reload.
    const search = window.location.search
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () =>
      snowStore.set(resolveSnow({ now: new Date(), search, reducedMotion: motion.matches, storedOff }))
    update()
    motion.addEventListener('change', update)
    return () => motion.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!enabled || idle) return
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number
      cancelIdleCallback?: (id: number) => void
    }
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(() => setIdle(true), { timeout: 4000 })
      return () => w.cancelIdleCallback?.(id)
    }
    const id = window.setTimeout(() => setIdle(true), 2000)
    return () => window.clearTimeout(id)
  }, [enabled, idle])

  return enabled && idle ? <Snowfall /> : null
}
