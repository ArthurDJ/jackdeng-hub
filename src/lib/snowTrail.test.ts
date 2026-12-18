import { describe, expect, it } from 'vitest'
import {
  TRAIL,
  addTrailFlakes,
  emitAlong,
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
  it('is small and short-lived', () => {
    for (const r of [0, 0.5, 0.999]) {
      const f = makeTrailFlake(0, 0, () => r)
      expect(f.r).toBeGreaterThanOrEqual(TRAIL.rMin)
      expect(f.r).toBeLessThanOrEqual(TRAIL.rMax)
      expect(f.life).toBeGreaterThanOrEqual(TRAIL.lifeMin)
      expect(f.life).toBeLessThanOrEqual(TRAIL.lifeMax)
      expect(f.vy).toBeGreaterThan(0) // falls
    }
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
