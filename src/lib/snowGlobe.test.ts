import { describe, expect, it } from 'vitest'
import {
  DRAWN, TEXT, addFlake, brush, clearDrawn, createWorld, flakeStep, isFree, landAll, mass, messageLines,
  relax, scatter, setText, settleStep, shake, shakeFromMotion, stampLine, terminal, wind, type World,
} from './snowGlobe'

/** mulberry32: a small seeded generator, so every run is the same run. */
function seeded(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const at = (w: World, x: number, y: number) => w.snow[y * w.cols + x]
const settled = (w: World) => w.snow.reduce((n, c) => n + c, 0)

function run(w: World, steps: number, random = seeded(1)) {
  for (let s = 0; s < steps; s++) {
    flakeStep(w, 0)
    settleStep(w, random)
  }
}

describe('flakes', () => {
  it('fall and settle on the floor', () => {
    const w = createWorld(10, 20)
    addFlake(w, 4.5, 0.5, 0, terminal(0.5), 0.5)
    run(w, 400)
    expect(w.count).toBe(0)
    // The wobble may carry it a column or two sideways; it still ends on the floor.
    expect(w.snow.slice(19 * 10).reduce((n, c) => n + c, 0)).toBe(1)
  })

  it('land on top of a solid cell instead of passing through it', () => {
    const w = createWorld(10, 20)
    for (let x = 0; x < 10; x++) w.solid[10 * 10 + x] = DRAWN
    addFlake(w, 4.5, 0.5, 0, 0.4, 0)
    for (let s = 0; s < 400 && w.count; s++) flakeStep(w, 0)
    expect(w.count).toBe(0)
    // On the line, wherever the wobble took it, and nothing below it.
    expect(w.snow.slice(9 * 10, 10 * 10).reduce((n, c) => n + c, 0)).toBe(1)
    expect(settled(w)).toBe(1)
  })

  it('do not tunnel through a one-cell line at high speed', () => {
    const w = createWorld(10, 40)
    for (let x = 0; x < 10; x++) w.solid[20 * 10 + x] = DRAWN
    addFlake(w, 4.5, 1.5, 0, 6, 0)
    for (let s = 0; s < 10; s++) flakeStep(w, 0)
    expect(w.count).toBe(0)
    expect(settled(w)).toBe(1)
    for (let y = 21; y < 40; y++) expect(at(w, 4, y)).toBe(0)
  })

  it('stay inside the glass', () => {
    const w = createWorld(8, 8)
    addFlake(w, 0.2, 2, -5, -5, 1)
    addFlake(w, 7.8, 2, 5, 0, 1)
    for (let s = 0; s < 400 && w.count; s++) flakeStep(w, 0)
    expect(w.count).toBe(0)
    expect(settled(w)).toBe(2)
  })

  it('caught inside a newly drawn line move to the first free cell above it', () => {
    const w = createWorld(6, 10)
    addFlake(w, 2.5, 5.5, 0, 0, 0)
    w.solid[5 * 6 + 2] = DRAWN
    flakeStep(w, 0)
    expect(w.count).toBe(0)
    expect(at(w, 2, 4)).toBe(1)
  })
})

describe('settled snow', () => {
  it('drops when nothing holds it up', () => {
    const w = createWorld(5, 10)
    w.solid[5 * 5 + 2] = DRAWN
    w.snow[4 * 5 + 2] = 1
    settleStep(w, seeded(2))
    expect(at(w, 2, 4)).toBe(1)
    clearDrawn(w)
    run(w, 600, seeded(3))
    expect(w.count).toBe(0)
    expect(settled(w)).toBe(1)
    expect(w.snow.slice(9 * 5).reduce((n, c) => n + c, 0)).toBe(1)
  })

  it('a column slumps into a drift no steeper than 45°', () => {
    const w = createWorld(41, 40)
    for (let y = 10; y < 40; y++) w.snow[y * 41 + 20] = 1
    relax(w, 3000, seeded(4))
    expect(settled(w)).toBe(30)
    const height = (x: number) => { let h = 0; for (let y = 0; y < 40; y++) h += at(w, x, y); return h }
    // A one-cell-wide column cannot stand…
    expect(height(20)).toBeLessThan(30)
    // …and ends with no step between neighbours higher than one cell.
    for (let x = 1; x < 41; x++) expect(Math.abs(height(x) - height(x - 1))).toBeLessThanOrEqual(1)
    // It stays one mound around where it fell.
    const wide = [...Array(41).keys()].filter((x) => height(x) > 0)
    expect(Math.min(...wide)).toBeGreaterThan(5)
    expect(Math.max(...wide)).toBeLessThan(35)
  })

  it('sticks to a ledge two cells wide instead of sliding off', () => {
    const w = createWorld(12, 20)
    w.solid[10 * 12 + 5] = TEXT
    w.solid[10 * 12 + 6] = TEXT
    w.snow[9 * 12 + 5] = 1
    w.snow[9 * 12 + 6] = 1
    relax(w, 500, seeded(5))
    expect(at(w, 5, 9) + at(w, 6, 9)).toBe(2)
  })
})

describe('mass', () => {
  it('is conserved through falling, shaking, brushing, drawing and retyping', () => {
    const random = seeded(6)
    const w = createWorld(60, 36)
    const mask = new Uint8Array(60 * 36)
    for (let x = 15; x < 45; x++) for (let y = 14; y < 18; y++) mask[y * 60 + x] = 1
    setText(w, mask, random)
    scatter(w, 500, 0.4, random)
    expect(mass(w)).toBe(500)
    run(w, 300, random)
    expect(mass(w)).toBe(500)
    expect(shake(w, 1, random)).toBeGreaterThan(0)
    expect(mass(w)).toBe(500)
    run(w, 100, random)
    brush(w, 30, 34, 5, 1, -1, random)
    stampLine(w, 5, 30, 55, 30, 1.5, random)
    setText(w, new Uint8Array(60 * 36), random)
    run(w, 200, random)
    expect(mass(w)).toBe(500)
  })
})

describe('scatter', () => {
  it('lands the settled share on the floor and on the message', () => {
    const random = seeded(7)
    const w = createWorld(60, 36)
    const mask = new Uint8Array(60 * 36)
    for (let x = 20; x < 40; x++) for (let y = 15; y < 19; y++) mask[y * 60 + x] = 1
    setText(w, mask, random)
    scatter(w, 600, 0.25, random)
    expect(w.count).toBe(150)
    expect(settled(w)).toBe(450)
    let onText = 0
    for (let x = 20; x < 40; x++) onText += at(w, x, 14)
    expect(onText).toBeGreaterThan(0)
  })

  it('puts nothing in the air when told not to', () => {
    const w = createWorld(30, 20)
    scatter(w, 100, 0, seeded(8))
    expect(w.count).toBe(0)
    expect(settled(w)).toBe(100)
  })

  it('leaves no settled snow hanging in mid-air, even off the edges of letters', () => {
    const random = seeded(16)
    const w = createWorld(120, 72)
    const mask = new Uint8Array(120 * 72)
    for (const x0 of [20, 50, 80]) for (let x = x0; x < x0 + 12; x++) for (let y = 20; y < 30; y++) mask[y * 120 + x] = 1
    setText(w, mask, random)
    scatter(w, 2000, 0, random)
    expect(w.count).toBe(0)
    for (let y = 0; y < 71; y++) {
      for (let x = 0; x < 120; x++) if (at(w, x, y)) expect(isFree(w, x, y + 1), `${x},${y}`).toBe(false)
    }
  })
})

describe('shake', () => {
  it('a full shake lifts all the settled snow, upward', () => {
    const random = seeded(9)
    const w = createWorld(40, 30)
    scatter(w, 200, 0, random)
    expect(shake(w, 1, random)).toBe(200)
    expect(settled(w)).toBe(0)
    expect(w.count).toBe(200)
    for (let i = 0; i < w.count; i++) expect(w.fvy[i]).toBeLessThanOrEqual(0)
  })

  it('a gentle one lifts roughly its share, and zero lifts nothing', () => {
    const random = seeded(10)
    const w = createWorld(40, 30)
    scatter(w, 400, 0, random)
    expect(shake(w, 0, random)).toBe(0)
    const lifted = shake(w, 0.25, random)
    expect(lifted).toBeGreaterThan(60)
    expect(lifted).toBeLessThan(140)
  })

  it('everything lifted comes back down', () => {
    const random = seeded(11)
    const w = createWorld(40, 30)
    scatter(w, 200, 0, random)
    shake(w, 1, random)
    run(w, 3000, random)
    expect(w.count).toBe(0)
    expect(settled(w)).toBe(200)
  })
})

describe('brush and lines', () => {
  it('brushing kicks snow up and rubs out drawn lines, not the message', () => {
    const random = seeded(12)
    const w = createWorld(20, 20)
    w.solid[10 * 20 + 10] = DRAWN
    w.solid[10 * 20 + 11] = TEXT
    w.snow[9 * 20 + 10] = 1
    const lifted = brush(w, 10.5, 9.5, 2, 0, 0, random)
    expect(lifted).toBe(1)
    expect(w.count).toBe(1)
    expect(w.fvy[0]).toBeLessThan(0)
    expect(w.solid[10 * 20 + 10]).toBe(0)
    expect(w.solid[10 * 20 + 11]).toBe(TEXT)
  })

  it('a stamped line is solid along its length and puffs up the snow under it', () => {
    const random = seeded(13)
    const w = createWorld(30, 10)
    w.snow[5 * 30 + 15] = 1
    stampLine(w, 2, 5.5, 28, 5.5, 1, random)
    for (let x = 3; x < 28; x++) expect(w.solid[5 * 30 + x] & DRAWN).toBe(DRAWN)
    expect(at(w, 15, 5)).toBe(0)
    expect(w.count).toBe(1)
  })

  it('retyping the message frees the old letters and keeps drawn lines', () => {
    const random = seeded(14)
    const w = createWorld(10, 10)
    const a = new Uint8Array(100); a[55] = 1
    w.solid[22] = DRAWN
    setText(w, a, random)
    expect(w.solid[55]).toBe(TEXT)
    setText(w, new Uint8Array(100), random)
    expect(w.solid[55]).toBe(0)
    expect(w.solid[22]).toBe(DRAWN)
    expect(isFree(w, 5, 5)).toBe(true)
  })
})

describe('shakeFromMotion', () => {
  const still = { x: 0, y: 9.8, z: 0 }
  it('ignores the first reading and small movements', () => {
    expect(shakeFromMotion(null, still)).toBe(0)
    expect(shakeFromMotion(still, { x: 2, y: 9, z: 1 })).toBe(0)
  })
  it('grows with the jolt and tops out at 1', () => {
    const mid = shakeFromMotion(still, { x: 18, y: 9.8, z: 0 })
    expect(mid).toBeGreaterThan(0.3)
    expect(mid).toBeLessThan(1)
    expect(shakeFromMotion(still, { x: 60, y: -20, z: 30 })).toBe(1)
  })
  it('treats a missing axis as no reading', () => {
    expect(shakeFromMotion(still, { x: NaN, y: 0, z: 0 })).toBe(0)
  })
})

describe('messageLines', () => {
  it('keeps short or unbreakable messages on one line', () => {
    expect(messageLines('圣诞快乐')).toEqual(['圣诞快乐'])
    expect(messageLines('  Hi   there ')).toEqual(['Hi there'])
    expect(messageLines('Supercalifragilistic')).toEqual(['Supercalifragilistic'])
    expect(messageLines('   ')).toEqual([])
  })
  it('breaks a long one at the space nearest the middle', () => {
    expect(messageLines('Merry Christmas')).toEqual(['Merry', 'Christmas'])
    expect(messageLines('Happy New Year 2027')).toEqual(['Happy New', 'Year 2027'])
  })
})

describe('wind', () => {
  it('is a light breeze either way', () => {
    for (let t = 0; t < 600; t += 0.7) expect(Math.abs(wind(t))).toBeLessThan(0.12)
  })

  it('starts from still air', () => {
    expect(wind(0)).toBe(0)
  })

  it('sways rather than pushes: over any 20 s it nets out near zero', () => {
    for (let t0 = 0; t0 < 300; t0 += 3.7) {
      let drift = 0
      for (let s = 0; s < 1200; s++) drift += wind(t0 + s / 60)
      expect(Math.abs(drift), `from ${t0}s`).toBeLessThan(8)
    }
  })
})

describe('the first fall', () => {
  // The globe as the component builds it: 300×180, 4200 snow, 45% in the air.
  // With the first wind (a slow 30 s wave) every visit ended with the floor
  // two to one toward the left glass.
  it.each([1, 2, 3])('ends with both walls about as deep as the middle (seed %i)', (seed) => {
    const random = seeded(seed)
    const w = createWorld(300, 180)
    scatter(w, 4200, 0.45, random)
    let clock = 0
    for (let s = 0; s < 7200 && w.count; s++) {
      flakeStep(w, wind(clock))
      settleStep(w, random)
      clock += 1 / 60
    }
    expect(w.count).toBe(0)
    const height = (x: number) => { let h = 0; for (let y = 0; y < 180; y++) h += at(w, x, y); return h }
    const mean = (xs: number[]) => xs.reduce((n, x) => n + height(x), 0) / xs.length
    const left = mean([...Array(10).keys()])
    const right = mean([...Array(10).keys()].map((k) => 299 - k))
    const avg = 4200 / 300
    for (const [a, b] of [[left, right], [left, avg], [right, avg]]) {
      expect(Math.max(a / b, b / a), `left ${left}, right ${right}, avg ${avg}`).toBeLessThan(1.5)
    }
  })
})

describe('nothing hangs in the air', () => {
  it('after brushing and shaking, every settled cell rests on something', () => {
    const random = seeded(15)
    const w = createWorld(80, 48)
    const mask = new Uint8Array(80 * 48)
    for (let x = 20; x < 60; x++) for (let y = 18; y < 22; y++) mask[y * 80 + x] = 1
    setText(w, mask, random)
    scatter(w, 900, 0.3, random)
    for (let k = 0; k < 40; k++) {
      brush(w, 5 + k * 1.8, 45, 4, 3, -2, random)
      run(w, 2, random)
    }
    shake(w, 0.6, random)
    run(w, 2500, random)
    expect(w.count).toBe(0)
    for (let y = 0; y < 47; y++) {
      for (let x = 0; x < 80; x++) if (at(w, x, y)) expect(isFree(w, x, y + 1), `${x},${y}`).toBe(false)
    }
  })
})

describe('a flake that hits a wall side-on', () => {
  it('bounces off and keeps falling instead of sticking to it mid-air', () => {
    const w = createWorld(10, 20)
    for (let y = 0; y < 20; y++) w.solid[y * 10 + 6] = DRAWN
    addFlake(w, 4.5, 3.5, 2.5, 0.1, 0)
    flakeStep(w, 0)
    expect(settled(w)).toBe(0)
    expect(w.count).toBe(1)
    expect(w.fvx[0]).toBeLessThanOrEqual(0)
    for (let s = 0; s < 600 && w.count; s++) flakeStep(w, 0)
    expect(w.snow.slice(19 * 10).reduce((n, c) => n + c, 0)).toBe(1)
  })
})

describe('landAll', () => {
  const resting = (w: World) => {
    for (let y = 0; y < w.rows - 1; y++) {
      for (let x = 0; x < w.cols; x++) if (at(w, x, y)) expect(isFree(w, x, y + 1), `${x},${y}`).toBe(false)
    }
  }

  it('brings a paused globe to rest after retyping, drawing and clearing lines', () => {
    const random = seeded(17)
    const w = createWorld(90, 54)
    const a = new Uint8Array(90 * 54)
    for (let x = 20; x < 70; x++) for (let y = 18; y < 24; y++) a[y * 90 + x] = 1
    setText(w, a, random)
    stampLine(w, 5, 40, 85, 38, 1.5, random)
    scatter(w, 1200, 0.4, random)
    expect(w.count).toBeGreaterThan(0)

    // What the component does to a paused globe: edits, then landAll.
    const b = new Uint8Array(90 * 54)
    for (let x = 10; x < 80; x++) for (let y = 12; y < 16; y++) b[y * 90 + x] = 1
    setText(w, b, random)
    landAll(w, random)
    expect(w.count).toBe(0)
    expect(mass(w)).toBe(1200)
    resting(w)

    stampLine(w, 0, 30, 89, 30, 2, random)
    landAll(w, random)
    clearDrawn(w)
    landAll(w, random)
    expect(w.count).toBe(0)
    expect(mass(w)).toBe(1200)
    resting(w)
  })

  it('lands a flake caught inside something solid on top of it', () => {
    const w = createWorld(6, 10)
    w.solid[5 * 6 + 2] = DRAWN
    addFlake(w, 2.5, 5.5, 0, 0, 0)
    landAll(w, seeded(18))
    expect(w.count).toBe(0)
    expect(at(w, 2, 4)).toBe(1)
  })
})
