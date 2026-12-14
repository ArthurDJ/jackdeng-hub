/**
 * The physics of the Playground's snow globe (src/components/tools/SnowGlobe.tsx),
 * kept free of the DOM so it can be tested.
 *
 * The globe is a grid. A cell can hold settled snow, or be solid: a line the
 * visitor drew, or part of the message. Snow in the air is a list of flakes
 * with real-valued positions, in cell units. A flake that runs into anything
 * becomes a settled cell; shaking or brushing turns settled cells back into
 * flakes. Nothing creates or destroys snow, so the globe holds the same amount
 * however long it runs (`mass`, which the tests check).
 *
 * Every function that needs chance takes `random`, so tests are repeatable.
 */

export type Random = () => number

/** Bits of `solid`. A cell can be both. */
export const DRAWN = 1
export const TEXT = 2

export interface World {
  cols: number
  rows: number
  /** 1 where snow has settled. */
  snow: Uint8Array
  /** DRAWN | TEXT bits; non-zero is solid. */
  solid: Uint8Array
  /** Flakes in the air, struct-of-arrays: position, velocity, size 0..1, wobble phase. */
  fx: Float32Array
  fy: Float32Array
  fvx: Float32Array
  fvy: Float32Array
  fs: Float32Array
  fp: Float32Array
  count: number
}

/** How fast flakes settle toward their terminal velocity, per step. */
const DRAG = 0.04
/** Chance per step that a cell on a steep slope slides. Snow is stickier than sand. */
export const SLIDE = 0.3

export function createWorld(cols: number, rows: number, capacity = cols * rows): World {
  const n = cols * rows
  return {
    cols, rows,
    snow: new Uint8Array(n),
    solid: new Uint8Array(n),
    fx: new Float32Array(capacity),
    fy: new Float32Array(capacity),
    fvx: new Float32Array(capacity),
    fvy: new Float32Array(capacity),
    fs: new Float32Array(capacity),
    fp: new Float32Array(capacity),
    count: 0,
  }
}

/** Inside the globe and holding neither snow nor anything solid. */
export function isFree(w: World, x: number, y: number): boolean {
  if (x < 0 || x >= w.cols || y < 0 || y >= w.rows) return false
  const i = y * w.cols + x
  return !w.snow[i] && !w.solid[i]
}

/** Settled snow plus snow in the air. Constant for the life of a world. */
export function mass(w: World): number {
  let n = w.count
  for (let i = 0; i < w.snow.length; i++) n += w.snow[i]
  return n
}

/** The speed a flake of this size falls at in still air, cells per step. */
export function terminal(size: number): number {
  return 0.12 + 0.15 * size
}

export function addFlake(w: World, x: number, y: number, vx: number, vy: number, size: number, phase = 0): boolean {
  if (w.count >= w.fx.length) return false
  const i = w.count++
  w.fx[i] = x
  w.fy[i] = y
  w.fvx[i] = vx
  w.fvy[i] = vy
  w.fs[i] = size
  w.fp[i] = phase
  return true
}

function removeFlake(w: World, i: number) {
  const last = --w.count
  if (i === last) return
  w.fx[i] = w.fx[last]
  w.fy[i] = w.fy[last]
  w.fvx[i] = w.fvx[last]
  w.fvy[i] = w.fvy[last]
  w.fs[i] = w.fs[last]
  w.fp[i] = w.fp[last]
}

/** A settled cell back into the air. The caller has checked it is snow. */
function lift(w: World, x: number, y: number, vx: number, vy: number, random: Random) {
  if (!addFlake(w, x + random(), y + random(), vx, vy, random(), random() * Math.PI * 2)) return
  w.snow[y * w.cols + x] = 0
}

/**
 * Settle a flake that ended up inside something solid (a line drawn over it):
 * on the first free cell above it in its column. With the column full to the
 * top it stays in the air at the top, so no snow is lost.
 */
function rescue(w: World, i: number, cx: number, cy: number): boolean {
  for (let y = Math.min(cy, w.rows - 1); y >= 0; y--) {
    if (isFree(w, cx, y)) {
      w.snow[y * w.cols + cx] = 1
      removeFlake(w, i)
      return true
    }
  }
  w.fy[i] = 0
  w.fvy[i] = 0
  return false
}

/**
 * One fixed step for every flake in the air. `wind` is a sideways push in
 * cells per step. Flakes move in sub-steps of at most one cell, so a fast one
 * cannot jump through a thin line.
 */
export function flakeStep(w: World, wind: number): void {
  const { cols, rows } = w
  for (let i = w.count - 1; i >= 0; i--) {
    const size = w.fs[i]
    w.fp[i] += 0.025 + 0.02 * size
    const wobble = Math.sin(w.fp[i]) * 0.1
    // The air by the glass barely moves, so the wind cannot hold flakes
    // against a wall and stack them into a spike there.
    const shelter = Math.min(1, Math.min(w.fx[i], cols - w.fx[i]) / 15)
    w.fvx[i] += (wind * shelter + wobble - w.fvx[i]) * DRAG
    w.fvy[i] += (terminal(size) - w.fvy[i]) * DRAG

    let x = w.fx[i]
    let y = w.fy[i]
    const cx0 = Math.floor(x)
    const cy0 = Math.floor(y)
    if (!isFree(w, cx0, cy0) && cy0 >= 0 && cy0 < rows && cx0 >= 0 && cx0 < cols) {
      rescue(w, i, cx0, cy0)
      continue
    }

    let dx = w.fvx[i]
    const dy = w.fvy[i]
    const n = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy))))
    let settled = false
    for (let s = 0; s < n; s++) {
      let nx = x + dx / n
      let ny = y + dy / n
      // The glass: flakes bounce softly off the sides and the top.
      if (nx < 0) { nx = 0; w.fvx[i] = Math.abs(w.fvx[i]) * 0.3 }
      else if (nx >= cols) { nx = cols - 0.001; w.fvx[i] = -Math.abs(w.fvx[i]) * 0.3 }
      if (ny < 0) { ny = 0; w.fvy[i] = Math.abs(w.fvy[i]) * 0.2 }

      const cx = Math.floor(nx)
      const cy = Math.floor(ny)
      if (cy < rows && isFree(w, cx, cy)) { x = nx; y = ny; continue }

      // Ran into the floor, settled snow or something solid.
      const px = Math.floor(x)
      const py = Math.floor(y)
      if (cy < rows && cx !== px && isFree(w, px, cy)) {
        // Hit a wall side-on: bounce off it and keep falling (or rising).
        // Settling here would leave a cell hanging in mid-air.
        w.fvx[i] = (cx > px ? -1 : 1) * Math.abs(w.fvx[i]) * 0.3
        dx = 0
        y = ny
        continue
      }
      if (cy >= rows || (w.fvy[i] >= 0 && !isFree(w, px, py + 1))) {
        // Landed on something: it becomes part of the snow.
        w.snow[py * cols + px] = 1
        removeFlake(w, i)
        settled = true
      } else if (w.fvy[i] < 0) {
        // Going up into the underside of a letter: stop there and fall back.
        w.fvy[i] = 0
        w.fvx[i] *= 0.5
      } else {
        w.fvx[i] = (cx > px ? -1 : 1) * Math.abs(w.fvx[i]) * 0.3
      }
      break
    }
    if (!settled) { w.fx[i] = x; w.fy[i] = y }
  }
}

/**
 * One step for settled snow. A cell with nothing under it drops a cell; a cell
 * lying on snow with a free cell diagonally below slides there now and then,
 * so drifts round off at about 45°, like sand but slower. A cell resting on a
 * letter or a line stays put, which is what lets a thin stroke carry a cap of
 * snow. (A steeper rule, two down for one across, left the floor a row of
 * sharp teeth.)
 */
export function settleStep(w: World, random: Random, slide = SLIDE, crumble = true): void {
  const { cols, rows, snow } = w
  for (let y = rows - 2; y >= 0; y--) {
    // Alternate the scan direction, or every pile leans the same way.
    const ltr = random() < 0.5
    for (let k = 0; k < cols; k++) {
      const x = ltr ? k : cols - 1 - k
      const i = y * cols + x
      if (!snow[i]) continue
      if (isFree(w, x, y + 1)) {
        // Snow left over a real drop (a line rubbed out under it) crumbles
        // into flakes; dropping as cells it would fall like a solid block.
        if (crumble && isFree(w, x, y + 2)) {
          lift(w, x, y, (random() - 0.5) * 0.2, 0.1, random)
          continue
        }
        snow[i] = 0
        if (!crumble) {
          // Setting up a scene: land at once, not one cell per step.
          let to = y + 1
          while (isFree(w, x, to + 1)) to++
          snow[to * cols + x] = 1
          continue
        }
        snow[i + cols] = 1
        continue
      }
      // Snow sticks to whatever it lands on; only snow lying on snow slides.
      if (!snow[i + cols] || random() >= slide) continue
      const dir = random() < 0.5 ? -1 : 1
      for (const d of [dir, -dir]) {
        if (isFree(w, x + d, y) && isFree(w, x + d, y + 1)) {
          snow[i] = 0
          snow[i + cols + d] = 1
          break
        }
      }
    }
  }
}

/** Run settleStep until the drifts have mostly stopped moving. */
export function relax(w: World, steps: number, random: Random): void {
  for (let s = 0; s < steps; s++) settleStep(w, random, SLIDE, false)
  // A last pass with no sliding lands anything the final slides left hanging,
  // so a still scene (reduced motion, paused) has no snow in mid-air.
  settleStep(w, random, 0, false)
}

/**
 * Settle a cell's worth of snow for something at (cx, cy): straight down to
 * the first cell with something under it, or, when (cx, cy) is itself taken,
 * on the first free cell above. Failing both (the column is full), the free
 * cell nearest the floor in the nearest column that has one.
 */
function landAt(w: World, cx: number, cy: number): boolean {
  const { cols, rows } = w
  const x = Math.min(cols - 1, Math.max(0, cx))
  let y = Math.min(rows - 1, Math.max(0, cy))
  if (isFree(w, x, y)) {
    while (isFree(w, x, y + 1)) y++
    w.snow[y * cols + x] = 1
    return true
  }
  for (let up = y - 1; up >= 0; up--) {
    if (isFree(w, x, up)) { w.snow[up * cols + x] = 1; return true }
  }
  for (let d = 1; d < cols; d++) {
    for (const nx of [x - d, x + d]) {
      if (nx < 0 || nx >= cols) continue
      for (let ny = rows - 1; ny >= 0; ny--) {
        if (isFree(w, nx, ny)) { w.snow[ny * cols + nx] = 1; return true }
      }
    }
  }
  return false
}

/**
 * Bring everything to rest at once: every flake in the air lands below where
 * it is, and settled snow left hanging (a line rubbed out under it) drops.
 * For a paused globe, where an edit would otherwise leave snow frozen in
 * mid-air. A few relax steps let what landed slump a little; straight drops
 * alone stack each puff into a thin spike. No snow is lost unless the globe
 * is completely full.
 */
export function landAll(w: World, random: Random, relaxSteps = 40): void {
  for (let i = w.count - 1; i >= 0; i--) {
    if (landAt(w, Math.floor(w.fx[i]), Math.floor(w.fy[i]))) removeFlake(w, i)
  }
  relax(w, relaxSteps, random)
}

/**
 * Put `total` snow into an empty globe: a share in the air at random heights,
 * the rest dropped straight down onto whatever is below and then relaxed into
 * drifts, so the first frame already shows snow on the floor and the words.
 */
export function scatter(w: World, total: number, airborne: number, random: Random, relaxSteps = 240): void {
  const inAir = Math.round(total * Math.min(1, Math.max(0, airborne)))
  let placed = 0
  for (let k = 0; k < total - inAir; k++) {
    const x = Math.floor(random() * w.cols)
    // Fall from the top to the first cell with something under it.
    let y = -1
    while (y + 1 < w.rows && isFree(w, x, y + 1)) y++
    if (y < 0) continue
    w.snow[y * w.cols + x] = 1
    placed++
    // Let it settle as it builds up, or columns dropped onto a letter stack
    // straight up to the lid before they get a chance to spread.
    if (placed % w.cols === 0) for (let s = 0; s < 8; s++) settleStep(w, random, SLIDE, false)
  }
  relax(w, relaxSteps, random)
  // Anything that could not land (a column already full) goes into the air.
  const left = total - placed
  for (let k = 0, tries = 0; k < left && tries < left * 50; tries++) {
    const x = random() * w.cols
    const y = random() * w.rows
    if (!isFree(w, Math.floor(x), Math.floor(y))) continue
    const size = random()
    if (!addFlake(w, x, y, 0, terminal(size), size, random() * Math.PI * 2)) break
    k++
  }
}

/**
 * Shake the globe. `strength` 0..1 is the share of the settled snow thrown up;
 * each lifted cell rises to a random height between where it was and the top,
 * so a full shake fills the whole globe rather than slamming into the lid.
 */
export function shake(w: World, strength: number, random: Random): number {
  const s = Math.min(1, Math.max(0, strength))
  if (s === 0) return 0
  // Flakes already in the air get a push too; the ones lifted below already have one.
  const before = w.count
  for (let i = 0; i < before; i++) {
    w.fvx[i] += (random() - 0.5) * 1.2 * s
    w.fvy[i] -= random() * 1.2 * s
  }
  let lifted = 0
  for (let y = 0; y < w.rows; y++) {
    for (let x = 0; x < w.cols; x++) {
      if (!w.snow[y * w.cols + x] || random() >= s) continue
      // Speed for a climb of `rise` cells against the drag: about rise × DRAG.
      const rise = random() * y * s
      lift(w, x, y, (random() - 0.5) * 1.6 * s, -rise * DRAG * 1.15, random)
      lifted++
    }
  }
  return lifted
}

/**
 * The pointer sweeping through the snow at (cx, cy), moving (vx, vy) cells per
 * step: settled snow within `r` is kicked up in the direction of the stroke,
 * drawn lines there are rubbed out, flakes nearby are pushed along. The
 * message is left alone; it changes through its own input.
 */
export function brush(w: World, cx: number, cy: number, r: number, vx: number, vy: number, random: Random): number {
  let lifted = 0
  const r2 = r * r
  for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) {
    for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) {
      if (x < 0 || x >= w.cols || y < 0 || y >= w.rows) continue
      if ((x + 0.5 - cx) ** 2 + (y + 0.5 - cy) ** 2 > r2) continue
      const i = y * w.cols + x
      w.solid[i] &= ~DRAWN
      if (!w.snow[i]) continue
      lift(w, x, y, vx * 0.6 + (random() - 0.5) * 0.8, vy * 0.6 - 0.3 - random() * 0.9, random)
      lifted++
    }
  }
  for (let i = 0; i < w.count; i++) {
    if ((w.fx[i] - cx) ** 2 + (w.fy[i] - cy) ** 2 > r2 * 4) continue
    w.fvx[i] += vx * 0.25
    w.fvy[i] += vy * 0.25
  }
  return lifted
}

/** Snow under newly solid cells goes up in a small puff instead of vanishing. */
function displace(w: World, i: number, random: Random) {
  if (!w.snow[i]) return
  const x = i % w.cols
  const y = (i - x) / w.cols
  lift(w, x, y, (random() - 0.5) * 0.6, -0.3 - random() * 0.5, random)
}

/** Draw a line of radius `r` from (x0, y0) to (x1, y1). Snow piles on it. */
export function stampLine(w: World, x0: number, y0: number, x1: number, y1: number, r: number, random: Random): void {
  const len = Math.hypot(x1 - x0, y1 - y0)
  const steps = Math.max(1, Math.ceil(len / Math.max(0.5, r * 0.5)))
  const r2 = r * r
  for (let s = 0; s <= steps; s++) {
    const px = x0 + ((x1 - x0) * s) / steps
    const py = y0 + ((y1 - y0) * s) / steps
    for (let y = Math.floor(py - r); y <= Math.ceil(py + r); y++) {
      for (let x = Math.floor(px - r); x <= Math.ceil(px + r); x++) {
        if (x < 0 || x >= w.cols || y < 0 || y >= w.rows) continue
        if ((x + 0.5 - px) ** 2 + (y + 0.5 - py) ** 2 > r2) continue
        const i = y * w.cols + x
        if (w.solid[i] & DRAWN) continue
        displace(w, i, random)
        w.solid[i] |= DRAWN
      }
    }
  }
}

/** Remove every drawn line, keeping the message. Snow on them falls. */
export function clearDrawn(w: World): void {
  for (let i = 0; i < w.solid.length; i++) w.solid[i] &= ~DRAWN
}

/** Replace the message with `mask` (non-zero = part of a letter). */
export function setText(w: World, mask: Uint8Array, random: Random): void {
  for (let i = 0; i < w.solid.length; i++) {
    if (mask[i]) {
      if (!w.solid[i]) displace(w, i, random)
      w.solid[i] |= TEXT
    } else {
      w.solid[i] &= ~TEXT
    }
  }
}

/**
 * An uneven breeze, in cells per step, for time `t` in seconds: it sways the
 * flakes a few cells each way and never pushes them anywhere. A fall takes
 * about 20 s, so a wave slower than that is a steady push for the whole of
 * it and piles the snow against one wall; the first version (a 30 s wave)
 * left the floor two to one toward the left glass on every visit, and after
 * every shake toward whichever side the wave was on. These waves turn round
 * every few seconds, so a flake drifts at most about five cells off its line.
 * The breeze also rises from still air over the first WIND_RAMP seconds,
 * while the first fall lands most of the snow.
 */
export const WIND_RAMP = 20
export function wind(t: number): number {
  const ramp = Math.min(1, Math.max(0, t) / WIND_RAMP)
  return ramp * (0.05 * Math.sin(t * 0.7) + 0.025 * Math.sin(t * 1.9 + 1.3))
}

export interface Vec3 { x: number; y: number; z: number }

/**
 * How hard a phone was shaken, 0..1, from two successive devicemotion
 * readings (accelerationIncludingGravity, m/s²). Holding it still, walking
 * or turning it over stays under the threshold; a deliberate shake does not.
 */
export function shakeFromMotion(prev: Vec3 | null, cur: Vec3, threshold = 14, full = 34): number {
  if (!prev) return 0
  const jerk = Math.hypot(cur.x - prev.x, cur.y - prev.y, cur.z - prev.z)
  if (!Number.isFinite(jerk) || jerk < threshold) return 0
  return Math.min(1, (jerk - threshold) / (full - threshold) * 0.7 + 0.3)
}

/**
 * Split the message into one or two lines: a long one with a space breaks at
 * the space nearest the middle, so the letters can be bigger.
 */
export function messageLines(text: string, maxOneLine = 11): string[] {
  const t = text.trim().replace(/\s+/g, ' ')
  if (!t) return []
  if ([...t].length <= maxOneLine || !t.includes(' ')) return [t]
  const mid = t.length / 2
  let best = -1
  for (let i = 0; i < t.length; i++) {
    if (t[i] === ' ' && (best < 0 || Math.abs(i - mid) < Math.abs(best - mid))) best = i
  }
  return [t.slice(0, best), t.slice(best + 1)]
}
