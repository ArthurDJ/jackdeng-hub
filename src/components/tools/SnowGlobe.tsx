'use client'

import React, { useEffect, useRef, useState } from 'react'
import { useTranslations } from 'next-intl'
import {
  brush, clearDrawn, createWorld, flakeStep, landAll, messageLines, scatter, setText, settleStep, shake,
  shakeFromMotion, stampLine, wind, TEXT, type Vec3, type World,
} from '@/lib/snowGlobe'

/**
 * A snow globe for the holidays, up for a limited time. Snow falls and piles
 * up on the floor, on the visitor's words and on anything they draw; brushing
 * through a drift kicks it up, and shaking (the button, or the phone itself
 * where the browser allows) sends all of it flying again.
 *
 * The physics is in src/lib/snowGlobe.ts with tests. Here: the canvas, the
 * pointer, the message drawn into the grid, and the loop. The settled snow and
 * the lines are a grid-sized image scaled up with smoothing off, like Falling
 * Sand; the flakes in the air are drawn as small circles at full resolution.
 *
 * A globe has its own sky, so the canvas paints one, a deep blue at night in
 * the dark theme and an overcast grey-blue in the light one: white snow needs
 * a background darker than the light panel token. The theme is read from the
 * class next-themes puts on <html>, and followed when it changes.
 *
 * With reduced motion the globe starts with all its snow settled and nothing
 * moving; "Let it snow" starts it, and Shake (the visitor's own action)
 * starts it too. While the globe is still (paused or that still start), an
 * edit lands the snow it disturbs at once rather than leave it in mid-air.
 */

const COLS = 300
const ROWS = 180
const TOTAL = 4200
const STEP = 1000 / 60
const MAX_TEXT = 24
const DRAW_R = 1.6
const BRUSH_R = 7

type Mode = 'draw' | 'brush'
type Motion = 'none' | 'ask' | 'on' | 'denied'
type RGB = [number, number, number]

const PALETTE: Record<'dark' | 'light', { sky: [string, string]; snow: RGB; deep: RGB; text: RGB; drawn: RGB; glare: string }> = {
  dark: { sky: ['#060a14', '#16233f'], snow: [255, 255, 255], deep: [200, 214, 236], text: [228, 86, 98], drawn: [92, 182, 126], glare: 'rgba(255,255,255,0.06)' },
  light: { sky: ['#647b9e', '#a3b5ce'], snow: [255, 255, 255], deep: [222, 230, 243], text: [178, 30, 52], drawn: [24, 108, 66], glare: 'rgba(255,255,255,0.14)' },
}

/** The message as a grid mask, drawn with the page's own sans-serif. */
function rasterize(text: string, fontFamily: string): Uint8Array {
  const mask = new Uint8Array(COLS * ROWS)
  const lines = messageLines(text)
  if (!lines.length) return mask
  const c = document.createElement('canvas')
  c.width = COLS
  c.height = ROWS
  const g = c.getContext('2d', { willReadFrequently: true })
  if (!g) return mask
  g.font = `800 100px ${fontFamily}`
  const widest = Math.max(...lines.map((l) => g.measureText(l).width), 1)
  const size = Math.min(ROWS * (lines.length === 1 ? 0.3 : 0.22), (100 * COLS * 0.84) / widest)
  g.font = `800 ${size}px ${fontFamily}`
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  const gap = size * 1.12
  const top = ROWS * 0.4 - ((lines.length - 1) * gap) / 2
  lines.forEach((l, k) => g.fillText(l, COLS / 2, top + k * gap))
  const data = g.getImageData(0, 0, COLS, ROWS).data
  for (let i = 0; i < mask.length; i++) mask[i] = data[i * 4 + 3] > 110 ? 1 : 0
  return mask
}

const isLight = () => document.documentElement.classList.contains('light')

export function SnowGlobe() {
  const t = useTranslations('tools.snow')
  const [mode, setMode] = useState<Mode>('draw')
  const [text, setTextValue] = useState(() => t('defaultText'))
  const [running, setRunning] = useState(true)
  const [motion, setMotion] = useState<Motion>('none')

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const worldRef = useRef<World | null>(null)
  const runningRef = useRef(running)
  const modeRef = useRef(mode)
  const textRef = useRef(text)
  const dirtyRef = useRef(true)
  const applyTextRef = useRef<(s: string) => void>(() => {})
  const pointerRef = useRef<{ x: number; y: number; down: boolean }>({ x: 0, y: 0, down: false })

  useEffect(() => { runningRef.current = running }, [running])

  // Edits puff snow into the air (new letters, a line drawn through a drift)
  // or take its support away (a line rubbed out). Paused, nothing would move
  // again, so the snow would hang in mid-air: it has to be landed. landAll
  // relaxes the whole grid, a few milliseconds on a desktop and several
  // times that on a phone, too much to run on every pointer move. Edits only
  // flag it; the frame loop lands at most once a frame, and lifting the
  // pointer lands at once so a stroke ends settled.
  const needsLandRef = useRef(false)
  const markForLanding = () => {
    if (!runningRef.current) needsLandRef.current = true
  }
  const landNow = () => {
    const w = worldRef.current
    if (!w || runningRef.current || !needsLandRef.current) return
    landAll(w, Math.random)
    needsLandRef.current = false
    dirtyRef.current = true
  }
  useEffect(() => { modeRef.current = mode }, [mode])
  useEffect(() => {
    textRef.current = text
    applyTextRef.current(text)
  }, [text])

  useEffect(() => {
    // Client-only values: the motion preference and whether this browser
    // reports device motion at all. The server cannot know either.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setRunning(false)
    if (typeof DeviceMotionEvent === 'undefined') return
    const DM = DeviceMotionEvent as unknown as { requestPermission?: () => Promise<string> }
    // iOS asks first, and only from a tap. Elsewhere the events just arrive
    // (on a desktop, never), so listening costs nothing.
    if (typeof DM.requestPermission === 'function') {
      if (window.matchMedia('(pointer: coarse)').matches) setMotion('ask')
    } else setMotion('on')
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const w = createWorld(COLS, ROWS)
    worldRef.current = w
    const font = () => getComputedStyle(canvas).fontFamily
    setText(w, rasterize(textRef.current, font()), Math.random)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    scatter(w, TOTAL, reduced ? 0 : 0.45, Math.random)
    // The state catches up on the next render; the font callback below can
    // come first, and has to see a still globe as still.
    if (reduced) runningRef.current = false

    applyTextRef.current = (s: string) => {
      setText(w, rasterize(s, font()), Math.random)
      markForLanding()
      dirtyRef.current = true
    }
    // Shapes measured before the web font arrives are the fallback's.
    document.fonts?.ready.then(() => applyTextRef.current(textRef.current))

    const grid = document.createElement('canvas')
    grid.width = COLS
    grid.height = ROWS
    const gctx = grid.getContext('2d')
    if (!gctx) return
    const image = gctx.createImageData(COLS, ROWS)

    let palette = PALETTE[isLight() ? 'light' : 'dark']
    let W = 0
    let H = 0
    let sky: CanvasGradient | null = null
    let glare: CanvasGradient | null = null

    const paints = () => {
      sky = ctx.createLinearGradient(0, 0, 0, H)
      sky.addColorStop(0, palette.sky[0])
      sky.addColorStop(1, palette.sky[1])
      glare = ctx.createRadialGradient(W * 0.22, H * 0.12, 0, W * 0.22, H * 0.12, W * 0.55)
      glare.addColorStop(0, palette.glare)
      glare.addColorStop(1, 'rgba(255,255,255,0)')
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      W = Math.max(1, Math.round(rect.width * dpr))
      H = Math.max(1, Math.round(rect.height * dpr))
      canvas.width = W
      canvas.height = H
      paints()
      dirtyRef.current = true
    }

    const draw = () => {
      const { snow, solid } = w
      const data = image.data
      const { snow: white, deep, text: ink, drawn } = palette
      for (let i = 0; i < snow.length; i++) {
        const o = i * 4
        let c: RGB | null = null
        if (solid[i]) c = solid[i] & TEXT ? ink : drawn
        else if (snow[i]) c = i >= COLS && (snow[i - COLS] || solid[i - COLS]) ? deep : white
        if (!c) { data[o + 3] = 0; continue }
        data[o] = c[0]
        data[o + 1] = c[1]
        data[o + 2] = c[2]
        data[o + 3] = 255
      }
      gctx.putImageData(image, 0, 0)

      ctx.fillStyle = sky ?? palette.sky[0]
      ctx.fillRect(0, 0, W, H)
      ctx.imageSmoothingEnabled = false
      ctx.drawImage(grid, 0, 0, W, H)

      const cell = W / COLS
      ctx.fillStyle = 'rgba(255,255,255,0.92)'
      ctx.beginPath()
      for (let i = 0; i < w.count; i++) {
        const r = Math.max(0.8, cell * (0.45 + 0.6 * w.fs[i]))
        const x = w.fx[i] * cell
        const y = w.fy[i] * cell
        ctx.moveTo(x + r, y)
        ctx.arc(x, y, r, 0, Math.PI * 2)
      }
      ctx.fill()

      if (glare) { ctx.fillStyle = glare; ctx.fillRect(0, 0, W, H) }
    }

    let raf: number | undefined
    let prev = 0
    let lag = 0
    let clock = 0
    let onScreen = true

    // Fixed 60 Hz steps, so the snow falls at the same speed on a 120 Hz
    // screen. A long gap (a background tab) is dropped, not replayed.
    const frame = (now: number) => {
      lag = Math.min(lag + (prev ? now - prev : 0), 100)
      prev = now
      if (runningRef.current) {
        while (lag >= STEP) {
          flakeStep(w, wind(clock))
          settleStep(w, Math.random)
          clock += STEP / 1000
          lag -= STEP
        }
      } else lag = 0
      // Running, the flakes fall on their own; paused, land what edits stirred up.
      if (runningRef.current) needsLandRef.current = false
      else if (needsLandRef.current) landNow()
      if (runningRef.current || dirtyRef.current) {
        draw()
        dirtyRef.current = false
      }
      raf = requestAnimationFrame(frame)
    }

    const sync = () => {
      const active = onScreen && !document.hidden
      if (active && raf === undefined) { prev = 0; raf = requestAnimationFrame(frame) }
      if (!active && raf !== undefined) { cancelAnimationFrame(raf); raf = undefined }
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; sync() })
    io.observe(canvas)
    document.addEventListener('visibilitychange', sync)
    const mo = new MutationObserver(() => {
      palette = PALETTE[isLight() ? 'light' : 'dark']
      paints()
      dirtyRef.current = true
    })
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    sync()

    return () => {
      ro.disconnect()
      io.disconnect()
      mo.disconnect()
      document.removeEventListener('visibilitychange', sync)
      if (raf !== undefined) cancelAnimationFrame(raf)
      applyTextRef.current = () => {}
      worldRef.current = null
    }
  }, [])

  // A shaken phone shakes the globe, as hard as it was shaken.
  useEffect(() => {
    if (motion !== 'on') return
    let prev: Vec3 | null = null
    let last = 0
    const onMotion = (e: DeviceMotionEvent) => {
      const a = e.accelerationIncludingGravity
      if (!a) return
      const cur = { x: a.x ?? NaN, y: a.y ?? NaN, z: a.z ?? NaN }
      const strength = shakeFromMotion(prev, cur)
      prev = cur
      const w = worldRef.current
      if (!w || !strength || e.timeStamp - last < 300) return
      last = e.timeStamp
      shake(w, strength, Math.random)
      dirtyRef.current = true
      setRunning(true)
    }
    window.addEventListener('devicemotion', onMotion)
    return () => window.removeEventListener('devicemotion', onMotion)
  }, [motion])

  const askMotion = () => {
    const DM = DeviceMotionEvent as unknown as { requestPermission?: () => Promise<string> }
    DM.requestPermission?.()
      .then((r) => setMotion(r === 'granted' ? 'on' : 'denied'))
      .catch(() => setMotion('denied'))
  }

  const toGrid = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    return {
      x: ((e.clientX - rect.left) / rect.width) * COLS,
      y: ((e.clientY - rect.top) / rect.height) * ROWS,
    }
  }

  const act = (x0: number, y0: number, x1: number, y1: number) => {
    const w = worldRef.current
    if (!w) return
    if (modeRef.current === 'draw') {
      stampLine(w, x0, y0, x1, y1, DRAW_R, Math.random)
    } else {
      // A fast stroke is swept in steps, so it leaves a trail rather than dots.
      const clamp = (v: number) => Math.max(-3, Math.min(3, v))
      const vx = clamp(x1 - x0)
      const vy = clamp(y1 - y0)
      const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / (BRUSH_R / 2)))
      for (let s = 1; s <= n; s++) brush(w, x0 + ((x1 - x0) * s) / n, y0 + ((y1 - y0) * s) / n, BRUSH_R, vx, vy, Math.random)
    }
    markForLanding()
    dirtyRef.current = true
  }

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    const p = toGrid(e)
    pointerRef.current = { ...p, down: true }
    act(p.x, p.y, p.x, p.y)
  }
  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const ptr = pointerRef.current
    if (!ptr.down) return
    const p = toGrid(e)
    act(ptr.x, ptr.y, p.x, p.y)
    ptr.x = p.x
    ptr.y = p.y
  }
  const onPointerUp = () => {
    pointerRef.current.down = false
    landNow()
  }

  const onShake = () => {
    const w = worldRef.current
    if (!w) return
    shake(w, 1, Math.random)
    dirtyRef.current = true
    setRunning(true)
  }

  const onClear = () => {
    const w = worldRef.current
    if (!w) return
    clearDrawn(w)
    markForLanding()
    dirtyRef.current = true
  }

  const btn = (active = false): React.CSSProperties => ({
    display: 'inline-flex', alignItems: 'center', gap: '7px',
    padding: '7px 13px', fontSize: '13px', cursor: 'pointer', borderRadius: '8px',
    color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
    backgroundColor: active ? 'var(--bg-elevated)' : 'transparent',
    border: `1px solid ${active ? 'var(--border-strong)' : 'var(--border-default)'}`,
  })

  const words = text.trim()

  return (
    <div>
      <p className="pill" style={{ display: 'inline-block', margin: '0 0 12px', color: 'var(--text-secondary)' }}>
        {t('limited')}
      </p>

      <canvas
        ref={canvasRef}
        role="img"
        aria-label={words ? t('canvasLabel', { text: words }) : t('canvasLabelEmpty')}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerLeave={onPointerUp}
        style={{
          width: '100%',
          aspectRatio: `${COLS} / ${ROWS}`,
          display: 'block',
          borderRadius: '12px',
          border: '1px solid var(--border-default)',
          // Shown for the moment before the first frame; the canvas paints its own sky.
          backgroundColor: 'var(--bg-panel)',
          fontFamily: 'var(--font-geist-sans, system-ui, sans-serif)',
          cursor: mode === 'draw' ? 'crosshair' : 'grab',
          touchAction: 'none',
        }}
      />

      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px', marginTop: '16px' }}>
        <div role="group" aria-label={t('modeLabel')} style={{ display: 'flex', gap: '8px' }}>
          {(['draw', 'brush'] as Mode[]).map((m) => (
            <button key={m} type="button" onClick={() => setMode(m)} aria-pressed={mode === m} style={btn(mode === m)}>
              {m === 'draw' ? t('draw') : t('brush')}
            </button>
          ))}
        </div>

        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-secondary)', flex: '1 1 200px', minWidth: 0 }}>
          {t('message')}
          <input
            type="text"
            value={text}
            maxLength={MAX_TEXT}
            onChange={(e) => setTextValue(e.target.value)}
            style={{
              flex: 1, minWidth: 0, padding: '7px 10px', fontSize: '13px', borderRadius: '8px',
              border: '1px solid var(--border-default)', background: 'var(--bg-base)', color: 'var(--text-primary)',
            }}
          />
        </label>

        <button type="button" onClick={onShake} style={btn()}>{t('shake')}</button>
        <button type="button" onClick={() => setRunning((r) => !r)} style={btn()}>
          {running ? t('pause') : t('play')}
        </button>
        <button type="button" onClick={onClear} style={btn()}>{t('clear')}</button>
        {motion === 'ask' && (
          <button type="button" onClick={askMotion} style={btn()}>{t('motion')}</button>
        )}
      </div>

      {motion === 'denied' && (
        <p role="status" style={{ marginTop: '12px', fontSize: '13px', color: 'var(--text-tertiary)' }}>
          {t('motionDenied')}
        </p>
      )}

      <p style={{ marginTop: '12px', fontSize: '13px', color: 'var(--text-tertiary)', lineHeight: 1.6 }}>
        {t('hint')}
      </p>
    </div>
  )
}
