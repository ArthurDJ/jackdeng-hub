import { describe, expect, it } from 'vitest'
import {
  TRAIL,
  addTrailFlakes,
  emitAlong,
  flakeArms,
  flakeSegments,
  makeTrailFlake,
  stepTrail,
  trailAlpha,
  trailsFor,
  type Emitter,
  type TrailFlake,
} from './snowTrail'

/** Moves the emitter through `path` and returns every point it emitted. */
function walk(path: [number, number][], start: Emitter = null) {
  let em = start
  const all: { x: number; y: number }[] = []
  for (const [x, y] of path) {
    const r = emitAlong(em, x, y)
    em = r.em
    all.push(...r.points)
  }
  return { em, all }
}

const half = () => 0.5

describe('emitAlong', () => {
  it('only arms on the first position', () => {
    expect(emitAlong(null, 100, 100)).toEqual({ em: { x: 100, y: 100, carry: 0 }, points: [] })
  })

  it('emits nothing while the pointer is still', () => {
    const { all } = walk([[100, 100], [100, 100], [100, 100]])
    expect(all).toEqual([])
  })

  it('emits one flake per spacing of travel, at the right places', () => {
    const { all, em } = walk([[0, 0], [100, 0]])
    expect(all.length).toBe(Math.min(Math.floor(100 / TRAIL.spacing), TRAIL.maxPerMove))
    expect(all[0]).toEqual({ x: TRAIL.spacing, y: 0 })
    expect(em?.carry).toBeCloseTo(100 % TRAIL.spacing)
  })

  it('counts distance across many small moves the same as one', () => {
    const steps: [number, number][] = [[0, 0]]
    for (let x = 1; x <= 72; x++) steps.push([x, 0])
    const { all } = walk(steps)
    expect(all.length).toBe(72 / TRAIL.spacing)
    expect(all.map((p) => p.x)).toEqual([24, 48, 72])
  })

  it('emits nothing for moves shorter than the spacing until they add up', () => {
    const { all } = walk([[0, 0], [10, 0], [20, 0]])
    expect(all).toEqual([])
    expect(walk([[0, 0], [10, 0], [20, 0], [30, 0]]).all.length).toBe(1)
  })

  it('caps flakes per event, so a jump does not paint a line', () => {
    const { all, em } = walk([[0, 0], [100_000, 0]])
    expect(all.length).toBe(TRAIL.maxPerMove)
    expect(em!.carry).toBeLessThan(TRAIL.spacing)
  })

  it('follows diagonal moves', () => {
    const { all } = walk([[0, 0], [30, 40]]) // 50 px
    expect(all.length).toBe(2)
    expect(all[0].x).toBeCloseTo(24 * 0.6)
    expect(all[0].y).toBeCloseTo(24 * 0.8)
  })
})

describe('addTrailFlakes', () => {
  it('stops at the cap and skips new points, so no flake is cut off mid-fade', () => {
    const list: TrailFlake[] = []
    for (let i = 0; i < TRAIL.cap + 10; i++) addTrailFlakes(list, [{ x: i * 100, y: 0 }], half)
    expect(list.length).toBe(TRAIL.cap)
    // The first cap flakes are all still there; the later points were skipped.
    expect(list[0].x).toBe(0)
    expect(list[list.length - 1].x).toBe((TRAIL.cap - 1) * 100)
  })

  it('fills only the room left when one move brings several points', () => {
    const list: TrailFlake[] = []
    for (let i = 0; i < TRAIL.cap - 1; i++) addTrailFlakes(list, [{ x: i, y: 0 }], half)
    addTrailFlakes(list, [{ x: 500, y: 0 }, { x: 600, y: 0 }, { x: 700, y: 0 }], half)
    expect(list.length).toBe(TRAIL.cap)
    expect(list[list.length - 1].x).toBe(500)
  })

  it('takes new flakes again once old ones have faded', () => {
    const list: TrailFlake[] = []
    for (let i = 0; i < TRAIL.cap; i++) addTrailFlakes(list, [{ x: i, y: 0 }], half)
    stepTrail(list, TRAIL.lifeMax)
    expect(list.length).toBe(0)
    addTrailFlakes(list, [{ x: 1, y: 1 }], half)
    expect(list.length).toBe(1)
  })
})

describe('trailsFor', () => {
  it('lets only a mouse drop flakes', () => {
    expect(trailsFor('mouse', false)).toBe(true)
    expect(trailsFor('touch', false)).toBe(false)
    expect(trailsFor('pen', false)).toBe(false)
    expect(trailsFor('', false)).toBe(false)
  })

  it('drops none while the pointer is over another canvas', () => {
    expect(trailsFor('mouse', true)).toBe(false)
    expect(trailsFor('touch', true)).toBe(false)
    expect(trailsFor('pen', true)).toBe(false)
  })
})

describe('a trail flake', () => {
  it('is small, short-lived and turns', () => {
    for (const r of [0, 0.5, 0.999]) {
      const f = makeTrailFlake(0, 0, () => r)
      expect(f.r).toBeGreaterThanOrEqual(TRAIL.rMin)
      expect(f.r).toBeLessThanOrEqual(TRAIL.rMax)
      expect(f.life).toBeGreaterThanOrEqual(TRAIL.lifeMin)
      expect(f.life).toBeLessThanOrEqual(TRAIL.lifeMax)
      expect(f.vy).toBeGreaterThan(0) // falls
      expect(f.rot).toBeGreaterThanOrEqual(0)
      expect(f.rot).toBeLessThan(Math.PI / 3)
      expect(Math.abs(f.spin)).toBeGreaterThanOrEqual(TRAIL.spinMin)
      expect(Math.abs(f.spin)).toBeLessThanOrEqual(TRAIL.spinMax)
    }
  })

  it('turns either way', () => {
    expect(makeTrailFlake(0, 0, () => 0.2).spin).toBeLessThan(0)
    expect(makeTrailFlake(0, 0, () => 0.8).spin).toBeGreaterThan(0)
  })

  it('keeps turning at its own speed as it steps', () => {
    const f = makeTrailFlake(0, 0, half)
    const before = f.rot
    stepTrail([f], 0.5)
    expect(f.rot).toBeCloseTo(before + f.spin * 0.5)
  })

  it('falls, fades in, fades out and is removed at the end of its life', () => {
    const f = makeTrailFlake(50, 50, half)
    const list = [f]
    expect(trailAlpha(f)).toBe(0)
    stepTrail(list, TRAIL.fadeIn)
    expect(f.y).toBeGreaterThan(50)
    const early = trailAlpha(f)
    expect(early).toBeGreaterThan(0.85)
    stepTrail(list, f.life / 2)
    expect(trailAlpha(f)).toBeLessThan(early)
    stepTrail(list, f.life)
    expect(list).toEqual([])
  })

  it('removes only the flakes whose life is over', () => {
    const young = makeTrailFlake(0, 0, () => 0) // life = lifeMin
    const old = makeTrailFlake(0, 0, () => 0)
    old.age = old.life - 0.01
    const list = [old, young]
    stepTrail(list, 0.02)
    expect(list).toEqual([young])
  })
})

describe('flake geometry', () => {
  const dist = (ax: number, ay: number, bx: number, by: number) => Math.hypot(bx - ax, by - ay)

  it('puts six arm tips r from the centre, 60° apart, starting at the rotation', () => {
    const rot = 0.3
    const tips = flakeArms(10, 20, 4, rot)
    expect(tips).toHaveLength(6)
    tips.forEach((t, k) => {
      expect(dist(10, 20, t.x, t.y)).toBeCloseTo(4)
      expect(Math.atan2(t.y - 20, t.x - 10)).toBeCloseTo(Math.atan2(Math.sin(rot + (k * Math.PI) / 3), Math.cos(rot + (k * Math.PI) / 3)))
    })
  })

  it('with no rotation, the first arm points right and the fourth left', () => {
    const tips = flakeArms(0, 0, 5, 0)
    expect(tips[0].x).toBeCloseTo(5)
    expect(tips[0].y).toBeCloseTo(0)
    expect(tips[3].x).toBeCloseTo(-5)
    expect(tips[3].y).toBeCloseTo(0)
  })

  it('draws a flake as three strokes through the centre, one per pair of opposite arms', () => {
    for (const r of [TRAIL.rMin, TRAIL.rMax]) {
      const segs = flakeSegments(10, 10, r, 0.2)
      expect(segs).toHaveLength(3)
      for (const [x1, y1, x2, y2] of segs) {
        expect(dist(x1, y1, x2, y2)).toBeCloseTo(2 * r)
        expect((x1 + x2) / 2).toBeCloseTo(10)
        expect((y1 + y2) / 2).toBeCloseTo(10)
      }
    }
  })

  it('is the same shape a sixth of a turn later', () => {
    const key = (segs: number[][]) => segs.map((s) => s.map((v) => v.toFixed(6)).join(',')).sort()
    const norm = (segs: number[][]) =>
      key(segs.map(([a, b, c, d]) => (a < c || (a === c && b < d) ? [a, b, c, d] : [c, d, a, b])))
    expect(norm(flakeSegments(0, 0, 3, 0.4).map((s) => [...s]))).toEqual(
      norm(flakeSegments(0, 0, 3, 0.4 + Math.PI / 3).map((s) => [...s])),
    )
  })
})
