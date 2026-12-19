'use client'

import { useEffect, useRef } from 'react'
import { snowFlakeCount, snowFrameDue } from '@/lib/snowSeason'
import { addTrailFlakes, emitAlong, flakeSegments, stepTrail, trailAlpha, trailSwayX, trailsFor, type Emitter, type TrailFlake } from '@/lib/snowTrail'

/**
 * The snowfall itself, loaded lazily by SnowHost. One fixed canvas over the
 * viewport: no pointer events, hidden from assistive tech and from print.
 *
 * z-index 45: above page content (whose own layers stop at 2) and below the
 * sticky navbar (50), the skip link (100), the command palette (200), the
 * reading progress bar and sonner's toasts. Flakes pass behind the navbar's
 * frosted glass, which keeps the bar's text clear.
 *
 * With a real mouse it also leaves a short trail: a few small six-armed
 * flakes drop from the pointer as it moves, turn, fall a little and fade
 * (src/lib/snowTrail.ts).
 * Same canvas and same loop as the snowfall, so the trail stops with it.
 */

type Flake = { x: number; y: number; r: number; vy: number; sway: number; freq: number; phase: number; a: number }

/** rgb triplet and alpha range per theme: gentle in both. */
const PALETTE = {
  dark: { rgb: '255, 255, 255', min: 0.22, max: 0.6 },
  light: { rgb: '100, 116, 139', min: 0.24, max: 0.52 },
} as const

function makeFlake(w: number, h: number, anywhere: boolean): Flake {
  const r = 0.8 + Math.random() * 1.6 // 0.8–2.4 CSS px
  const depth = (r - 0.8) / 1.6 // bigger = nearer = faster, brighter
  return {
    x: Math.random() * w,
    y: anywhere ? Math.random() * h : -r * 2 - Math.random() * 40,
    r,
    vy: 14 + depth * 26, // px per second
    sway: 6 + Math.random() * 14,
    freq: 0.3 + Math.random() * 0.5,
    phase: Math.random() * Math.PI * 2,
    a: depth,
  }
}

export function Snowfall() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const root = document.documentElement
    let theme: keyof typeof PALETTE = root.classList.contains('light') ? 'light' : 'dark'
    let w = 0
    let h = 0
    const flakes: Flake[] = []
    let raf = 0
    let last = 0
    let drawn = 0
    let t = 0
    const trail: TrailFlake[] = []
    let emitter: Emitter = null

    const resize = () => {
      const cw = canvas.clientWidth
      const ch = canvas.clientHeight
      if (cw === w && ch === h) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(cw * dpr)
      canvas.height = Math.round(ch * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const first = w === 0
      w = cw
      h = ch
      const n = snowFlakeCount(w, h)
      if (flakes.length > n) flakes.length = n
      while (flakes.length < n) flakes.push(makeFlake(w, h, true))
      if (!first) for (const f of flakes) f.x %= w
    }

    const draw = () => {
      const p = PALETTE[theme]
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = `rgb(${p.rgb})`
      for (const f of flakes) {
        ctx.globalAlpha = p.min + f.a * (p.max - p.min)
        ctx.beginPath()
        ctx.arc(f.x + Math.sin(t * f.freq + f.phase) * f.sway, f.y, f.r, 0, Math.PI * 2)
        ctx.fill()
      }
      if (trail.length) {
        ctx.strokeStyle = `rgb(${p.rgb})`
        ctx.lineWidth = 1
        ctx.lineCap = 'round'
        for (const f of trail) {
          ctx.globalAlpha = p.max * trailAlpha(f)
          ctx.beginPath()
          for (const [x1, y1, x2, y2] of flakeSegments(f.x + trailSwayX(f), f.y, f.r, f.rot)) {
            ctx.moveTo(x1, y1)
            ctx.lineTo(x2, y2)
          }
          ctx.stroke()
        }
      }
      ctx.globalAlpha = 1
    }

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      // At most ~60 a second, on whole display frames (snowFrameDue).
      if (!snowFrameDue(now - drawn)) return
      // Time-based, so speeds don't depend on the frame rate. The clamp only
      // matters after a stall (a busy main thread, a slow first frame): the
      // flakes move at most 0.1 s worth instead of jumping.
      const dt = Math.min((now - last) / 1000, 0.1)
      last = now
      drawn = now
      t += dt
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i]
        f.y += f.vy * dt
        f.x += 4 * dt // the faintest breeze
        if (f.y - f.r > h || f.x - f.sway > w) flakes[i] = makeFlake(w, h, false)
      }
      stepTrail(trail, dt)
      draw()
    }

    const start = () => {
      if (raf || document.hidden) return
      last = drawn = performance.now()
      raf = requestAnimationFrame(frame)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }
    const onVisibility = () => (document.hidden ? stop() : start())

    // The theme is a class on <html> (next-themes); follow it while running.
    const themeObserver = new MutationObserver(() => {
      theme = root.classList.contains('light') ? 'light' : 'dark'
    })
    themeObserver.observe(root, { attributes: true, attributeFilter: ['class'] })

    // The trail: real mice only. Touch and pen never move a pointer without
    // touching, and a coarse-pointer device would trail flakes under a
    // finger. Re-checked when the media query changes (a mouse plugged in).
    // Passive listeners, nothing is prevented, and the canvas still takes
    // no pointer events.
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const onMove = (e: PointerEvent) => {
      // Over another canvas (the Playground's snow globe, falling sand, text
      // vortex) the pointer is drawing or dragging something with its own
      // particles; flakes on top would muddle it. Pointer capture keeps the
      // target on that canvas for a whole drag.
      if (!trailsFor(e.pointerType, e.target instanceof HTMLCanvasElement)) {
        emitter = null
        return
      }
      const next = emitAlong(emitter, e.clientX, e.clientY)
      emitter = next.em
      if (next.points.length) addTrailFlakes(trail, next.points)
    }
    // Leaving the window: start afresh on the way back in, rather than
    // drawing flakes along the jump from where it left to where it returns.
    const onOut = (e: PointerEvent) => { if (!e.relatedTarget) emitter = null }
    const listenPointer = () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerout', onOut)
      emitter = null
      if (finePointer.matches) {
        window.addEventListener('pointermove', onMove, { passive: true })
        window.addEventListener('pointerout', onOut, { passive: true })
      } else {
        trail.length = 0
      }
    }
    listenPointer()
    finePointer.addEventListener('change', listenPointer)

    resize()
    draw()
    start()
    // Fade in rather than pop: opacity, not colour (DESIGN.md, Motion).
    canvas.style.opacity = '1'
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      stop()
      themeObserver.disconnect()
      finePointer.removeEventListener('change', listenPointer)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerout', onOut)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="print:hidden! motion-reduce:hidden"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: 45,
        pointerEvents: 'none',
        opacity: 0,
        transition: 'opacity 1.2s var(--ease-out)',
      }}
    />
  )
}
