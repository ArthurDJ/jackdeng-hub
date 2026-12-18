/**
 * The snowflake trail behind the mouse, drawn on the seasonal snowfall's
 * canvas (src/components/Snowfall.tsx). Pure: the spawning by distance, the
 * cap, and each flake's life and fade, so they can be tested. The component
 * feeds it pointer positions and frame times.
 *
 * Flakes come only from movement: an emitter carries the distance travelled
 * since the last flake and drops one every `spacing` px along the path, so a
 * still pointer emits nothing and a slow drag emits as much per px as a fast
 * flick (up to `maxPerMove` per event, so a jump does not paint a line).
 *
 * Unlike the snowfall's round dots, trail flakes are drawn as six-armed
 * snowflakes (`flakeSegments`) that turn slowly as they fall. Plain arms
 * only: a V-branch on each arm was tried, but at 3–5 px arms with a 1 px line
 * it blurred the flake into a blob.
 */

export const TRAIL = {
  /** px of pointer travel per flake. */
  spacing: 24,
  /** Live trail flakes at most. At the cap new ones are skipped, so every flake fades out in full. */
  cap: 24,
  /** Flakes per pointermove event at most. */
  maxPerMove: 3,
  /** Seconds a flake lives. */
  lifeMin: 0.8,
  lifeMax: 1.4,
  /**
   * Arm length in CSS px. A six-armed flake needs this much to read as one;
   * at the snowfall's 0.8–2.4 px it would be a dot.
   */
  rMin: 3,
  rMax: 5,
  /** Turning speed in radians per second, either direction (60–120°/s). */
  spinMin: Math.PI / 3,
  spinMax: (2 * Math.PI) / 3,
  /** Seconds to fade in, so a flake does not pop at the cursor tip. */
  fadeIn: 0.08,
} as const

export type TrailFlake = {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  age: number
  life: number
  sway: number
  freq: number
  phase: number
  /** Current angle and turning speed (rad, rad/s; negative turns the other way). */
  rot: number
  spin: number
}

/** Where the pointer was last seen and how far it has gone since the last flake. */
export type Emitter = { x: number; y: number; carry: number } | null

type Rand = () => number

/**
 * The pointer moved to (x, y). Returns the emitter's next state and the
 * points along the segment where flakes should appear. The first position
 * after a reset only arms the emitter.
 */
export function emitAlong(em: Emitter, x: number, y: number): { em: Emitter; points: { x: number; y: number }[] } {
  if (!em) return { em: { x, y, carry: 0 }, points: [] }
  const dx = x - em.x
  const dy = y - em.y
  const d = Math.hypot(dx, dy)
  if (d === 0) return { em, points: [] }
  const total = em.carry + d
  const due = Math.floor(total / TRAIL.spacing)
  const points: { x: number; y: number }[] = []
  // The k-th flake falls due this far along the segment.
  for (let k = 0; k < Math.min(due, TRAIL.maxPerMove); k++) {
    const at = (k + 1) * TRAIL.spacing - em.carry
    points.push({ x: em.x + (dx * at) / d, y: em.y + (dy * at) / d })
  }
  return { em: { x, y, carry: total - due * TRAIL.spacing }, points }
}

export function makeTrailFlake(x: number, y: number, rand: Rand = Math.random): TrailFlake {
  return {
    x: x + (rand() - 0.5) * 8,
    y: y + (rand() - 0.5) * 8,
    vx: (rand() - 0.5) * 16,
    vy: 18 + rand() * 16, // px per second, down
    r: TRAIL.rMin + rand() * (TRAIL.rMax - TRAIL.rMin),
    age: 0,
    life: TRAIL.lifeMin + rand() * (TRAIL.lifeMax - TRAIL.lifeMin),
    sway: 2 + rand() * 4,
    freq: 2 + rand() * 3,
    phase: rand() * Math.PI * 2,
    rot: rand() * (Math.PI / 3), // six-fold, so 0–60° covers every look
    spin: (rand() < 0.5 ? -1 : 1) * (TRAIL.spinMin + rand() * (TRAIL.spinMax - TRAIL.spinMin)),
  }
}

/**
 * Adds flakes at `points` while there is room under the cap; points beyond it
 * are skipped. Dropping the oldest instead would cut them off mid-fade (on a
 * fast flick they are only ~0.3 s into their life), so the far end of the
 * trail would blink out. Mutates `list`.
 */
export function addTrailFlakes(list: TrailFlake[], points: { x: number; y: number }[], rand: Rand = Math.random): void {
  for (const p of points) {
    if (list.length >= TRAIL.cap) return
    list.push(makeTrailFlake(p.x, p.y, rand))
  }
}

/**
 * Whether a pointermove may drop flakes: only a mouse (touch and pen get
 * nothing), and not while it is over another canvas, such as the Playground's
 * snow globe, falling sand or text vortex, which draw their own particles and
 * take drags.
 */
export function trailsFor(pointerType: string, targetIsCanvas: boolean): boolean {
  return pointerType === 'mouse' && !targetIsCanvas
}

/** Advances every flake by `dt` seconds and removes the ones whose life is over. Mutates `list`. */
export function stepTrail(list: TrailFlake[], dt: number): void {
  let n = 0
  for (const f of list) {
    f.age += dt
    if (f.age >= f.life) continue
    f.x += f.vx * dt
    f.y += f.vy * dt
    f.rot += f.spin * dt
    list[n++] = f
  }
  list.length = n
}

/** 0–1: a quick fade in, then a linear fade out to nothing at the end of its life. */
export function trailAlpha(f: TrailFlake): number {
  if (f.age >= f.life) return 0
  return Math.min(1, f.age / TRAIL.fadeIn) * (1 - f.age / f.life)
}

/** Horizontal sway around the flake's drift, in px. */
export function trailSwayX(f: TrailFlake): number {
  return Math.sin(f.age * f.freq + f.phase) * f.sway
}

/** The six arm tips of a flake centred at (x, y): length r, 60° apart, the first at `rot`. */
export function flakeArms(x: number, y: number, r: number, rot: number): { x: number; y: number }[] {
  const tips: { x: number; y: number }[] = []
  for (let k = 0; k < 6; k++) {
    const a = rot + (k * Math.PI) / 3
    tips.push({ x: x + Math.cos(a) * r, y: y + Math.sin(a) * r })
  }
  return tips
}

/** A stroke from (x1, y1) to (x2, y2). */
export type Segment = [x1: number, y1: number, x2: number, y2: number]

/** The three strokes that draw one flake: opposite arm tips joined through the centre. */
export function flakeSegments(x: number, y: number, r: number, rot: number): Segment[] {
  const tips = flakeArms(x, y, r, rot)
  const segs: Segment[] = []
  for (let k = 0; k < 3; k++) segs.push([tips[k].x, tips[k].y, tips[k + 3].x, tips[k + 3].y])
  return segs
}
