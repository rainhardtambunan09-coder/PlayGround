// HIRUKO — procedural texture atelier.
// Every surface, poster and talisman is painted at load time so the game ships
// with zero external image requests and boots instantly on any connection.
import * as THREE from 'three'

export function mulberry32(seed) {
  let a = seed >>> 0
  return function () {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const clamp = (v, a = 0, b = 255) => Math.max(a, Math.min(b, v))
const rgb = (r, g, b, a = 1) => `rgba(${r | 0},${g | 0},${b | 0},${a})`

function canvas(w, h) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return c
}

function noiseFill(ctx, w, h, base, variance, rng, alpha = 255) {
  const img = ctx.createImageData(w, h)
  const d = img.data
  const [br, bg, bb] = base
  let i = 0
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const n = (rng() - 0.5) * 2 * variance
      d[i++] = clamp(br + n)
      d[i++] = clamp(bg + n * 0.96)
      d[i++] = clamp(bb + n * 0.9)
      d[i++] = alpha
    }
  }
  ctx.putImageData(img, 0, 0)
}

function wrap9(ctx, size, fn) {
  for (let ox = -1; ox <= 1; ox++) {
    for (let oy = -1; oy <= 1; oy++) {
      ctx.save()
      ctx.translate(ox * size, oy * size)
      fn(ctx)
      ctx.restore()
    }
  }
}

function softBlob(ctx, x, y, r, color, alpha) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r)
  g.addColorStop(0, rgb(...color, alpha))
  g.addColorStop(0.55, rgb(...color, alpha * 0.45))
  g.addColorStop(1, rgb(...color, 0))
  ctx.fillStyle = g
  ctx.fillRect(x - r, y - r, r * 2, r * 2)
}

function crack(ctx, rng, x, y, len, color = 'rgba(18,16,12,0.7)', width = 1.4) {
  ctx.strokeStyle = color
  ctx.lineWidth = width
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(x, y)
  let ang = rng() * Math.PI * 2
  const steps = Math.max(3, Math.floor(len / 10))
  for (let i = 0; i < steps; i++) {
    ang += (rng() - 0.5) * 1.25
    x += Math.cos(ang) * (len / steps)
    y += Math.sin(ang) * (len / steps) * 0.85
    ctx.lineTo(x, y)
    if (rng() < 0.16) {
      const bx = x + Math.cos(ang + 0.9) * 14
      const by = y + Math.sin(ang + 0.9) * 10
      ctx.moveTo(x, y)
      ctx.lineTo(bx, by)
      ctx.moveTo(x, y)
    }
  }
  ctx.stroke()
}

function fibers(ctx, w, h, rng, count = 400, alpha = 0.08) {
  for (let i = 0; i < count; i++) {
    const x = rng() * w
    const y = rng() * h
    const a = rng() * Math.PI
    const l = 2 + rng() * 8
    ctx.strokeStyle = rng() > 0.5 ? `rgba(255,248,225,${alpha})` : `rgba(20,16,10,${alpha})`
    ctx.lineWidth = 0.7
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l)
    ctx.stroke()
  }
}

/* ------------------------------------------------------------------ */
/* Architecture surfaces                                               */
/* ------------------------------------------------------------------ */

function makePlaster(seed = 7, base = [142, 139, 123], damp = 0.85) {
  const S = 512
  const c = canvas(S, S)
  const ctx = c.getContext('2d')
  const rng = mulberry32(seed)
  noiseFill(ctx, S, S, base, 10, rng)

  // Broad, soft trowel clouds
  wrap9(ctx, S, (g) => {
    for (let i = 0; i < 14; i++) {
      const x = rng() * S
      const y = rng() * S
      const r = 50 + rng() * 120
      const dark = rng() > 0.45
      softBlob(g, x, y, r, dark ? [36, 38, 31] : [190, 186, 166], dark ? 0.16 : 0.12)
    }
  })

  // Trowel strokes
  ctx.lineCap = 'round'
  for (let i = 0; i < 90; i++) {
    const x = rng() * S
    const y = rng() * S
    const a = -0.5 + rng() * 1.0
    const l = 25 + rng() * 90
    ctx.strokeStyle = rng() > 0.5 ? 'rgba(210,205,186,0.055)' : 'rgba(30,32,26,0.06)'
    ctx.lineWidth = 2 + rng() * 4
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.quadraticCurveTo(x + Math.cos(a) * l * 0.5, y - 4 + rng() * 8, x + Math.cos(a) * l, y + Math.sin(a) * l * 0.3)
    ctx.stroke()
  }

  // Water streaks and grime running from the ceiling
  wrap9(ctx, S, (g) => {
    const count = Math.round(16 * damp)
    for (let i = 0; i < count; i++) {
      const x = rng() * S
      const y0 = rng() * S * 0.55 - 30
      const len = 120 + rng() * 360
      const w = 3 + rng() * 16
      const grad = g.createLinearGradient(x, y0, x + (rng() - 0.5) * 14, y0 + len)
      const dark = rng() > 0.25
      grad.addColorStop(0, dark ? 'rgba(28,30,22,0.36)' : 'rgba(196,186,152,0.2)')
      grad.addColorStop(0.35, dark ? 'rgba(34,36,26,0.2)' : 'rgba(186,176,144,0.1)')
      grad.addColorStop(1, 'rgba(30,30,22,0)')
      g.fillStyle = grad
      g.beginPath()
      g.ellipse(x, y0 + len / 2, w, len / 2, 0, 0, Math.PI * 2)
      g.fill()
    }
  })

  // Rising damp along the bottom edge
  const bg = ctx.createLinearGradient(0, S * 0.62, 0, S)
  bg.addColorStop(0, 'rgba(24,27,20,0)')
  bg.addColorStop(0.75, `rgba(24,27,20,${0.26 * damp})`)
  bg.addColorStop(1, `rgba(18,21,16,${0.5 * damp})`)
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, S, S)

  // Peeling paint patches
  wrap9(ctx, S, (g) => {
    for (let i = 0; i < 3; i++) {
      const cx = rng() * S
      const cy = S * (0.35 + rng() * 0.6)
      const r = 16 + rng() * 28
      g.beginPath()
      const n = 11
      for (let k = 0; k < n; k++) {
        const a = (k / n) * Math.PI * 2
        const rr = r * (0.55 + rng() * 0.65)
        const px = cx + Math.cos(a) * rr * 1.25
        const py = cy + Math.sin(a) * rr * 0.85
        if (k === 0) g.moveTo(px, py)
        else g.lineTo(px, py)
      }
      g.closePath()
      g.fillStyle = rgb(base[0] - 64, base[1] - 62, base[2] - 52, 0.8)
      g.fill()
      g.strokeStyle = 'rgba(214,208,188,0.3)'
      g.lineWidth = 1.3
      g.stroke()
    }
  })

  // Hairline cracks
  for (let i = 0; i < 5; i++) {
    crack(ctx, rng, rng() * S, rng() * S, 80 + rng() * 150, 'rgba(24,22,17,0.5)', 1 + rng() * 0.8)
  }
  // Speckles and mould
  for (let i = 0; i < 600; i++) {
    ctx.fillStyle = rng() > 0.6 ? 'rgba(16,18,14,0.22)' : 'rgba(210,205,188,0.16)'
    const s = rng() * 1.8 + 0.3
    ctx.fillRect(rng() * S, rng() * S, s, s)
  }
  return c
}

function makeConcrete(seed = 21, base = [104, 104, 98]) {
  const S = 512
  const c = canvas(S, S)
  const ctx = c.getContext('2d')
  const rng = mulberry32(seed)
  noiseFill(ctx, S, S, base, 14, rng)
  wrap9(ctx, S, (g) => {
    for (let i = 0; i < 20; i++) {
      const r = 40 + rng() * 130
      softBlob(g, rng() * S, rng() * S, r, rng() > 0.5 ? [20, 22, 20] : [176, 172, 156], rng() > 0.5 ? 0.18 : 0.1)
    }
  })
  // Cast-in-place form lines and tie holes
  for (const yy of [S * 0.34, S * 0.68]) {
    ctx.fillStyle = 'rgba(16,17,16,0.32)'
    ctx.fillRect(0, yy, S, 2)
    ctx.fillStyle = 'rgba(200,198,186,0.12)'
    ctx.fillRect(0, yy + 2, S, 2)
  }
  for (let gy = 0; gy < 2; gy++) {
    for (let gx = 0; gx < 4; gx++) {
      const x = 64 + gx * 128 + (rng() - 0.5) * 8
      const y = S * (0.17 + gy * 0.34) + (rng() - 0.5) * 8
      ctx.fillStyle = 'rgba(14,15,14,0.7)'
      ctx.beginPath()
      ctx.arc(x, y, 5.5, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = 'rgba(170,165,150,0.18)'
      ctx.lineWidth = 1.5
      ctx.stroke()
    }
  }
  for (let i = 0; i < 4; i++) crack(ctx, rng, rng() * S, rng() * S, 100 + rng() * 150, 'rgba(18,18,15,0.55)', 1.2)
  // Old mop streaks
  wrap9(ctx, S, (g) => {
    for (let i = 0; i < 9; i++) {
      const x = rng() * S
      const y = rng() * S
      const grad = g.createLinearGradient(x, y, x, y + 240)
      grad.addColorStop(0, 'rgba(18,20,16,0.18)')
      grad.addColorStop(1, 'rgba(18,20,16,0)')
      g.fillStyle = grad
      g.fillRect(x, y, 4 + rng() * 12, 240)
    }
  })
  for (let i = 0; i < 500; i++) {
    ctx.fillStyle = rng() > 0.5 ? 'rgba(14,15,13,0.24)' : 'rgba(185,180,165,0.15)'
    const s = rng() * 2 + 0.4
    ctx.fillRect(rng() * S, rng() * S, s, s)
  }
  return c
}

function makeFacade(seed = 33) {
  const S = 512
  const c = canvas(S, S)
  const ctx = c.getContext('2d')
  const rng = mulberry32(seed)
  noiseFill(ctx, S, S, [93, 90, 82], 12, rng)
  // 4 x 4 exterior tiles, each with slight tone variation
  const tile = S / 4
  for (let ty = 0; ty < 4; ty++) {
    for (let tx = 0; tx < 4; tx++) {
      const shade = rng() > 0.5 ? 0 : 255
      ctx.fillStyle = rgb(shade, shade, shade, 0.035 + rng() * 0.05)
      ctx.fillRect(tx * tile, ty * tile, tile, tile)
    }
  }
  // Grout lines
  ctx.fillStyle = 'rgba(18,18,16,0.6)'
  for (let i = 0; i < 4; i++) {
    ctx.fillRect(i * tile - 2, 0, 4, S)
    ctx.fillRect(0, i * tile - 2, S, 4)
  }
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = 'rgba(190,184,166,0.07)'
    ctx.fillRect(i * tile + 3, 0, 2, S)
    ctx.fillRect(0, i * tile + 3, S, 2)
  }
  // Rain grime
  wrap9(ctx, S, (g) => {
    for (let i = 0; i < 20; i++) {
      const x = rng() * S
      const y = rng() * S * 0.6
      const len = 160 + rng() * 380
      const grad = g.createLinearGradient(x, y, x, y + len)
      grad.addColorStop(0, 'rgba(14,16,15,0.42)')
      grad.addColorStop(0.5, 'rgba(18,20,17,0.18)')
      grad.addColorStop(1, 'rgba(18,20,17,0)')
      g.fillStyle = grad
      g.fillRect(x, y, 2 + rng() * 10, len)
    }
    for (let i = 0; i < 10; i++) softBlob(g, rng() * S, rng() * S, 30 + rng() * 80, [24, 38, 26], 0.18)
  })
  for (let i = 0; i < 4; i++) crack(ctx, rng, rng() * S, rng() * S, 60 + rng() * 130, 'rgba(15,15,13,0.5)', 1)
  // Moss flecks
  for (let i = 0; i < 260; i++) {
    ctx.fillStyle = `rgba(44,62,36,${0.1 + rng() * 0.2})`
    ctx.fillRect(rng() * S, rng() * S, 1 + rng() * 3, 1 + rng() * 3)
  }
  return c
}

function makeWoodFloor(seed = 51) {
  const S = 512
  const c = canvas(S, S)
  const ctx = c.getContext('2d')
  const rng = mulberry32(seed)
  const rows = 6
  const H = S / rows
  for (let r = 0; r < rows; r++) {
    const y0 = r * H
    const base = [72 + rng() * 16, 49 + rng() * 11, 31 + rng() * 8]
    const g = ctx.createLinearGradient(0, y0, 0, y0 + H)
    g.addColorStop(0, rgb(base[0] + 12, base[1] + 8, base[2] + 5))
    g.addColorStop(0.5, rgb(base[0], base[1], base[2]))
    g.addColorStop(1, rgb(base[0] - 12, base[1] - 9, base[2] - 6))
    ctx.fillStyle = g
    ctx.fillRect(0, y0, S, H)

    // Grain
    for (let i = 0; i < 46; i++) {
      const yy = y0 + 4 + rng() * (H - 8)
      const amp = rng() * 4
      const freq = 0.005 + rng() * 0.012
      const ph = rng() * 6
      ctx.strokeStyle = rng() > 0.5 ? `rgba(24,14,8,${0.08 + rng() * 0.2})` : `rgba(160,110,66,${0.05 + rng() * 0.12})`
      ctx.lineWidth = 0.6 + rng() * 1.4
      ctx.beginPath()
      for (let x = -8; x <= S + 8; x += 16) {
        const y = yy + Math.sin(x * freq + ph) * amp
        if (x === -8) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.stroke()
    }
    // Knot
    if (rng() < 0.6) {
      const kx = 30 + rng() * (S - 60)
      const ky = y0 + H * (0.3 + rng() * 0.4)
      for (let k = 0; k < 4; k++) {
        ctx.strokeStyle = `rgba(22,12,7,${0.22 - k * 0.04})`
        ctx.lineWidth = 1.2
        ctx.beginPath()
        ctx.ellipse(kx, ky, 4 + k * 4, 2 + k * 2.2, 0.1, 0, Math.PI * 2)
        ctx.stroke()
      }
    }
    // Butt joint
    const jx = rng() * S
    for (const ox of [-S, 0, S]) {
      ctx.fillStyle = 'rgba(9,6,4,0.8)'
      ctx.fillRect(jx + ox, y0, 2, H)
      ctx.fillStyle = 'rgba(190,140,90,0.1)'
      ctx.fillRect(jx + ox + 2, y0, 1, H)
    }
    // Gap between planks
    ctx.fillStyle = 'rgba(8,5,3,0.85)'
    ctx.fillRect(0, y0, S, 2.5)
    ctx.fillStyle = 'rgba(185,132,80,0.13)'
    ctx.fillRect(0, y0 + 2.5, S, 1.2)
  }
  // Scuffs, dust and dark wear
  wrap9(ctx, S, (g) => {
    for (let i = 0; i < 10; i++) softBlob(g, rng() * S, rng() * S, 30 + rng() * 90, [10, 8, 6], 0.2)
    for (let i = 0; i < 6; i++) softBlob(g, rng() * S, rng() * S, 20 + rng() * 50, [180, 150, 110], 0.07)
  })
  for (let i = 0; i < 60; i++) {
    const x = rng() * S
    const y = rng() * S
    const l = 10 + rng() * 50
    ctx.strokeStyle = `rgba(220,196,158,${0.04 + rng() * 0.07})`
    ctx.lineWidth = 0.7
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(x + l, y + (rng() - 0.5) * 8)
    ctx.stroke()
  }
  for (let i = 0; i < 300; i++) {
    ctx.fillStyle = rng() > 0.5 ? 'rgba(8,6,4,0.28)' : 'rgba(170,140,100,0.14)'
    ctx.fillRect(rng() * S, rng() * S, 1 + rng() * 2, 1 + rng() * 2)
  }
  return c
}

function makeWoodDark(seed = 61, base = [52, 35, 24]) {
  const S = 256
  const c = canvas(S, S)
  const ctx = c.getContext('2d')
  const rng = mulberry32(seed)
  noiseFill(ctx, S, S, base, 8, rng)
  for (let i = 0; i < 70; i++) {
    const x = rng() * S
    ctx.strokeStyle = rng() > 0.5 ? `rgba(12,8,5,${0.12 + rng() * 0.25})` : `rgba(150,104,64,${0.05 + rng() * 0.14})`
    ctx.lineWidth = 0.6 + rng() * 2
    ctx.beginPath()
    for (let y = -6; y <= S + 6; y += 14) {
      const xx = x + Math.sin(y * 0.035 + i) * (2 + rng() * 3)
      if (y === -6) ctx.moveTo(xx, y)
      else ctx.lineTo(xx, y)
    }
    ctx.stroke()
  }
  wrap9(ctx, S, (g) => {
    for (let i = 0; i < 5; i++) softBlob(g, rng() * S, rng() * S, 20 + rng() * 40, [8, 6, 4], 0.25)
  })
  return c
}

function makeCheckerTiles(seed = 71) {
  const S = 512
  const c = canvas(S, S)
  const ctx = c.getContext('2d')
  const rng = mulberry32(seed)
  const img = ctx.createImageData(S, S)
  const d = img.data
  const A = [142, 135, 116]
  const B = [39, 55, 52]
  const tile = S / 2
  const grout = 5
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const tx = Math.floor(x / tile)
      const ty = Math.floor(y / tile)
      const lx = x - tx * tile
      const ly = y - ty * tile
      const isGrout = lx < grout || ly < grout
      const even = (tx + ty) % 2 === 0
      const i = (y * S + x) * 4
      if (isGrout) {
        const n = (rng() - 0.5) * 10
        d[i] = clamp(24 + n)
        d[i + 1] = clamp(24 + n)
        d[i + 2] = clamp(21 + n)
      } else {
        const base = even ? A : B
        // per-tile tone variation
        const tone = (((tx * 7 + ty * 13) % 5) - 2) * 5
        const n = (rng() - 0.5) * 16 + tone
        d[i] = clamp(base[0] + n)
        d[i + 1] = clamp(base[1] + n)
        d[i + 2] = clamp(base[2] + n)
      }
      d[i + 3] = 255
    }
  }
  ctx.putImageData(img, 0, 0)
  // Chips along grout, scratches and old wax clouds
  for (let i = 0; i < 28; i++) {
    const gx = rng() > 0.5 ? rng() * S : (rng() > 0.5 ? 250 : 506) + (rng() - 0.5) * 10
    const gy = rng() > 0.5 ? rng() * S : (rng() > 0.5 ? 250 : 506) + (rng() - 0.5) * 10
    ctx.fillStyle = 'rgba(18,18,16,0.5)'
    ctx.beginPath()
    ctx.ellipse(gx, gy, 3 + rng() * 7, 2 + rng() * 4, rng() * 3, 0, Math.PI * 2)
    ctx.fill()
  }
  wrap9(ctx, S, (g) => {
    for (let i = 0; i < 12; i++) softBlob(g, rng() * S, rng() * S, 36 + rng() * 100, rng() > 0.5 ? [12, 12, 10] : [205, 196, 170], rng() > 0.5 ? 0.22 : 0.08)
  })
  for (let i = 0; i < 34; i++) {
    const x = rng() * S
    const y = rng() * S
    const a = rng() * Math.PI
    const l = 20 + rng() * 100
    ctx.strokeStyle = `rgba(215,205,180,${0.03 + rng() * 0.05})`
    ctx.lineWidth = 0.8
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l)
    ctx.stroke()
  }
  for (let i = 0; i < 3; i++) crack(ctx, rng, 40 + rng() * 430, 40 + rng() * 430, 50 + rng() * 90, 'rgba(10,10,8,0.55)', 1.1)
  // dirty foot traffic band
  for (let i = 0; i < 400; i++) {
    ctx.fillStyle = rng() > 0.5 ? 'rgba(10,10,8,0.2)' : 'rgba(190,182,160,0.12)'
    ctx.fillRect(rng() * S, rng() * S, 1 + rng() * 3, 1 + rng() * 3)
  }
  return c
}

function makeWashTiles(seed = 77) {
  const S = 512
  const c = canvas(S, S)
  const ctx = c.getContext('2d')
  const rng = mulberry32(seed)
  const N = 6
  const T = S / N
  const img = ctx.createImageData(S, S)
  const d = img.data
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const tx = Math.floor(x / T)
      const ty = Math.floor(y / T)
      const lx = x - tx * T
      const ly = y - ty * T
      const i = (y * S + x) * 4
      if (lx < 3 || ly < 3) {
        const n = (rng() - 0.5) * 18
        d[i] = clamp(42 + n)
        d[i + 1] = clamp(40 + n)
        d[i + 2] = clamp(34 + n)
      } else {
        const h = ((tx * 13 + ty * 29 + tx * ty * 3) % 7) / 7
        const base = [132 + h * 22, 141 + h * 18, 132 + h * 18]
        const n = (rng() - 0.5) * 14
        // bevel highlight near the top-left of each tile
        const bevel = lx < 6 || ly < 6 ? 12 : 0
        d[i] = clamp(base[0] + n + bevel)
        d[i + 1] = clamp(base[1] + n + bevel)
        d[i + 2] = clamp(base[2] + n + bevel)
      }
      d[i + 3] = 255
    }
  }
  ctx.putImageData(img, 0, 0)
  wrap9(ctx, S, (g) => {
    for (let i = 0; i < 10; i++) softBlob(g, rng() * S, rng() * S, 30 + rng() * 80, rng() > 0.4 ? [35, 42, 34] : [200, 190, 150], rng() > 0.4 ? 0.22 : 0.1)
  })
  // rust runs
  wrap9(ctx, S, (g) => {
    for (let i = 0; i < 5; i++) {
      const x = rng() * S
      const y = rng() * S
      const gr = g.createLinearGradient(x, y, x, y + 180)
      gr.addColorStop(0, 'rgba(96,58,28,0.42)')
      gr.addColorStop(1, 'rgba(96,58,28,0)')
      g.fillStyle = gr
      g.fillRect(x, y, 3 + rng() * 8, 180)
    }
  })
  for (let i = 0; i < 4; i++) crack(ctx, rng, rng() * S, rng() * S, 40 + rng() * 100, 'rgba(16,15,12,0.55)', 1)
  return c
}

function makeCeiling(seed = 91) {
  const S = 512
  const c = canvas(S, S)
  const ctx = c.getContext('2d')
  const rng = mulberry32(seed)
  noiseFill(ctx, S, S, [134, 130, 116], 11, rng)
  // Acoustic pin-holes
  for (let i = 0; i < 3200; i++) {
    ctx.fillStyle = `rgba(32,30,24,${0.18 + rng() * 0.32})`
    const s = 0.6 + rng() * 1.5
    ctx.fillRect(rng() * S, rng() * S, s, s)
  }
  // Four ceiling panels with T-bar grid
  const T = S / 2
  for (let i = 0; i < 2; i++) {
    ctx.fillStyle = 'rgba(14,14,12,0.8)'
    ctx.fillRect(i * T - 3, 0, 6, S)
    ctx.fillRect(0, i * T - 3, S, 6)
    ctx.fillStyle = 'rgba(185,180,162,0.18)'
    ctx.fillRect(i * T + 3, 0, 2, S)
    ctx.fillRect(0, i * T + 3, S, 2)
  }
  // Water stain rings
  wrap9(ctx, S, (g) => {
    const cx = 130
    const cy = 120
    for (let r = 20; r < 110; r += 9 + rng() * 9) {
      g.strokeStyle = `rgba(70,50,24,${0.18 + rng() * 0.12})`
      g.lineWidth = 2 + rng() * 3
      g.beginPath()
      g.ellipse(cx, cy, r * 1.1, r * 0.8, 0.3, 0, Math.PI * 2)
      g.stroke()
    }
    softBlob(g, cx, cy, 120, [62, 48, 24], 0.3)
    for (let i = 0; i < 7; i++) softBlob(g, rng() * S, rng() * S, 40 + rng() * 80, [28, 30, 24], 0.2)
  })
  // Mould dots
  for (let i = 0; i < 260; i++) {
    ctx.fillStyle = 'rgba(20,24,18,0.3)'
    const a = rng() * Math.PI * 2
    const r = rng() * 100
    ctx.beginPath()
    ctx.arc(150 + Math.cos(a) * r * 1.1, 140 + Math.sin(a) * r * 0.8, 0.6 + rng() * 2, 0, Math.PI * 2)
    ctx.fill()
  }
  return c
}

function makeTatami(seed = 101) {
  const S = 512
  const c = canvas(S, S)
  const ctx = c.getContext('2d')
  const rng = mulberry32(seed)
  // Woven rush: fine horizontal rush lines
  const img = ctx.createImageData(S, S)
  const d = img.data
  for (let y = 0; y < S; y++) {
    const band = Math.sin((y / 4) * Math.PI) * 0.5 + 0.5
    for (let x = 0; x < S; x++) {
      const weave = Math.sin(((x + (y % 8 < 4 ? 0 : 4)) / 6) * Math.PI) * 0.5 + 0.5
      const n = (rng() - 0.5) * 12
      const i = (y * S + x) * 4
      const lit = 94 + band * 22 + weave * 12 + n
      d[i] = clamp(lit + 22)
      d[i + 1] = clamp(lit + 15)
      d[i + 2] = clamp(lit - 24)
      d[i + 3] = 255
    }
  }
  ctx.putImageData(img, 0, 0)
  // Cloth borders (heri) along both sides
  const bw = 22
  for (const x of [0, S - bw]) {
    ctx.fillStyle = 'rgba(18,17,14,0.95)'
    ctx.fillRect(x, 0, bw, S)
    for (let y = 0; y < S; y += 4) {
      ctx.fillStyle = 'rgba(80,72,50,0.28)'
      ctx.fillRect(x + 3, y, bw - 6, 1.5)
    }
    ctx.fillStyle = 'rgba(140,116,62,0.35)'
    ctx.fillRect(x === 0 ? bw : S - bw - 2, 0, 2, S)
  }
  // Edge seam + wear
  wrap9(ctx, S, (g) => {
    for (let i = 0; i < 8; i++) softBlob(g, rng() * S, rng() * S, 30 + rng() * 80, [28, 24, 12], 0.24)
    for (let i = 0; i < 3; i++) softBlob(g, rng() * S, rng() * S, 30 + rng() * 50, [224, 204, 134], 0.12)
  })
  // A few darker rush fibers
  for (let i = 0; i < 80; i++) {
    const y = rng() * S
    ctx.fillStyle = `rgba(40,36,16,${0.1 + rng() * 0.15})`
    ctx.fillRect(rng() * S, y, 20 + rng() * 80, 1 + rng() * 1.5)
  }
  return c
}

function makeWetAsphalt(seed = 111) {
  const S = 512
  const c = canvas(S, S)
  const ctx = c.getContext('2d')
  const rng = mulberry32(seed)
  noiseFill(ctx, S, S, [33, 35, 38], 13, rng)
  // Aggregate stones
  for (let i = 0; i < 1400; i++) {
    const x = rng() * S
    const y = rng() * S
    const r = 0.6 + rng() * 2.2
    ctx.fillStyle = rng() > 0.5 ? `rgba(110,112,110,${0.12 + rng() * 0.2})` : `rgba(8,9,11,${0.25 + rng() * 0.25})`
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fill()
  }
  wrap9(ctx, S, (g) => {
    for (let i = 0; i < 10; i++) softBlob(g, rng() * S, rng() * S, 50 + rng() * 110, [9, 12, 16], 0.35)
    for (let i = 0; i < 5; i++) softBlob(g, rng() * S, rng() * S, 30 + rng() * 70, [120, 132, 142], 0.07)
  })
  for (let i = 0; i < 3; i++) crack(ctx, rng, rng() * S, rng() * S, 80 + rng() * 130, 'rgba(5,6,8,0.7)', 1.6)
  return c
}

/* ------------------------------------------------------------------ */
/* Windows and sky                                                     */
/* ------------------------------------------------------------------ */

function makeNightWindow(seed = 131, mode = 'cool') {
  const W = 256
  const H = 256
  const c = canvas(W, H)
  const ctx = c.getContext('2d')
  const rng = mulberry32(seed)
  const g = ctx.createLinearGradient(0, 0, 0, H)
  if (mode === 'warm') {
    g.addColorStop(0, '#24170d')
    g.addColorStop(1, '#59391d')
  } else if (mode === 'dark') {
    g.addColorStop(0, '#060a10')
    g.addColorStop(1, '#101821')
  } else {
    g.addColorStop(0, '#0a1624')
    g.addColorStop(1, '#1e3344')
  }
  ctx.fillStyle = g
  ctx.fillRect(0, 0, W, H)
  // Distant city silhouette
  ctx.fillStyle = mode === 'warm' ? '#140d08' : '#060b11'
  let x = -10
  while (x < W + 10) {
    const w = 16 + rng() * 42
    const h = 40 + rng() * 100
    ctx.fillRect(x, H - h, w, h)
    if (mode !== 'dark') {
      for (let k = 0; k < 7; k++) {
        if (rng() < 0.38) {
          ctx.fillStyle = mode === 'warm' ? 'rgba(255,196,110,0.8)' : rng() > 0.75 ? 'rgba(255,200,120,0.65)' : 'rgba(150,195,225,0.5)'
          ctx.fillRect(x + 3 + rng() * (w - 8), H - h + 8 + rng() * (h - 20), 2 + rng() * 3, 3 + rng() * 2)
          ctx.fillStyle = mode === 'warm' ? '#140d08' : '#060b11'
        }
      }
    }
    x += w + rng() * 8
  }
  // Rain streaks on the glass
  for (let i = 0; i < 46; i++) {
    const rx = rng() * W
    const ry = rng() * H
    const rl = 16 + rng() * 70
    const rg = ctx.createLinearGradient(rx, ry, rx + 2, ry + rl)
    rg.addColorStop(0, 'rgba(190,220,240,0)')
    rg.addColorStop(0.5, 'rgba(190,220,240,0.32)')
    rg.addColorStop(1, 'rgba(190,220,240,0)')
    ctx.strokeStyle = rg
    ctx.lineWidth = 1 + rng()
    ctx.beginPath()
    ctx.moveTo(rx, ry)
    ctx.lineTo(rx + 2, ry + rl)
    ctx.stroke()
  }
  // Condensation and dirt at the edges
  const vg = ctx.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, 180)
  vg.addColorStop(0, 'rgba(0,0,0,0)')
  vg.addColorStop(1, mode === 'warm' ? 'rgba(10,6,3,0.75)' : 'rgba(2,5,9,0.8)')
  ctx.fillStyle = vg
  ctx.fillRect(0, 0, W, H)
  // Curtain folds
  ctx.fillStyle = mode === 'warm' ? 'rgba(112,62,26,0.45)' : 'rgba(10,16,24,0.5)'
  for (let i = 0; i < 5; i++) ctx.fillRect(i * 14 + rng() * 6, 0, 7 + rng() * 5, H)
  ctx.fillStyle = mode === 'warm' ? 'rgba(112,62,26,0.42)' : 'rgba(10,16,24,0.5)'
  for (let i = 0; i < 4; i++) ctx.fillRect(W - 64 + i * 16, 0, 8 + rng() * 4, H)
  // Mist
  if (mode === 'cool') softBlob(ctx, 175, 60, 70, [170, 200, 220], 0.22)
  return c
}

function makeMoon() {
  const S = 256
  const c = canvas(S, S)
  const ctx = c.getContext('2d')
  const g = ctx.createRadialGradient(S / 2, S / 2, 10, S / 2, S / 2, 128)
  g.addColorStop(0, 'rgba(225,235,250,0.95)')
  g.addColorStop(0.28, 'rgba(190,210,238,0.55)')
  g.addColorStop(0.55, 'rgba(120,150,195,0.18)')
  g.addColorStop(1, 'rgba(80,110,160,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, S, S)
  const disc = ctx.createRadialGradient(S / 2 - 8, S / 2 - 8, 2, S / 2, S / 2, 30)
  disc.addColorStop(0, '#f4f1e4')
  disc.addColorStop(1, '#b8c2cf')
  ctx.fillStyle = disc
  ctx.beginPath()
  ctx.arc(S / 2, S / 2, 27, 0, Math.PI * 2)
  ctx.fill()
  const rng = mulberry32(909)
  ctx.globalCompositeOperation = 'source-atop'
  for (let i = 0; i < 16; i++) {
    ctx.fillStyle = `rgba(120,134,154,${0.2 + rng() * 0.25})`
    ctx.beginPath()
    ctx.ellipse(S / 2 + (rng() - 0.5) * 42, S / 2 + (rng() - 0.5) * 42, 2 + rng() * 6, 2 + rng() * 5, 0, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.globalCompositeOperation = 'source-over'
  return c
}

/* ------------------------------------------------------------------ */
/* Paper, ink and lore props                                           */
/* ------------------------------------------------------------------ */

function paperBase(ctx, W, H, rng, tone = [210, 198, 168]) {
  noiseFill(ctx, W, H, tone, 9, rng)
  fibers(ctx, W, H, rng, 350, 0.08)
  const g = ctx.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, Math.max(W, H) * 0.72)
  g.addColorStop(0, 'rgba(255,240,200,0.08)')
  g.addColorStop(0.7, 'rgba(40,30,15,0.06)')
  g.addColorStop(1, 'rgba(30,20,10,0.38)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, W, H)
}

function makeOfuda(seed = 201, glyphs = '御札') {
  const W = 128
  const H = 384
  const c = canvas(W, H)
  const ctx = c.getContext('2d')
  const rng = mulberry32(seed)
  // torn-edged paper
  ctx.beginPath()
  const teeth = 14
  for (let i = 0; i <= teeth; i++) {
    const x = (i / teeth) * W
    ctx.lineTo(x + (rng() - 0.5) * 5, i === 0 ? 2 : i === teeth ? H - 2 : 0)
  }
  for (let i = 0; i <= teeth; i++) {
    const y = H - (i / teeth) * H
    ctx.lineTo(i === 0 ? W - 2 : i === teeth ? 2 : W, y + (rng() - 0.5) * 5)
  }
  ctx.closePath()
  ctx.save()
  ctx.clip()
  paperBase(ctx, W, H, rng, [205, 192, 156])
  // faded red border
  ctx.strokeStyle = 'rgba(132,28,20,0.75)'
  ctx.lineWidth = 4
  ctx.strokeRect(10, 10, W - 20, H - 20)
  ctx.strokeStyle = 'rgba(132,28,20,0.4)'
  ctx.lineWidth = 1.5
  ctx.strokeRect(16, 16, W - 32, H - 32)
  // Vermilion seal
  ctx.fillStyle = 'rgba(150,26,18,0.85)'
  ctx.fillRect(W / 2 - 19, 24, 38, 38)
  ctx.fillStyle = 'rgba(228,210,170,0.95)'
  ctx.font = '700 28px "Shippori Mincho", serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('封', W / 2, 44)
  // Vertical brush glyphs
  const chars = [...glyphs]
  const size = Math.min(84, (H - 140) / chars.length)
  ctx.fillStyle = 'rgba(18,16,13,0.92)'
  ctx.font = `800 ${size}px "Shippori Mincho", serif`
  chars.forEach((ch, i) => {
    ctx.save()
    ctx.translate(W / 2 + (rng() - 0.5) * 6, 96 + i * size * 1.02 + size / 2)
    ctx.rotate((rng() - 0.5) * 0.06)
    ctx.fillText(ch, 0, 0)
    ctx.restore()
  })
  ctx.fillStyle = 'rgba(140,24,18,0.8)'
  ctx.beginPath()
  ctx.arc(W / 2, H - 24, 9, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
  return c
}

function makeNumberPlate(text, small = 'SHIRASAGI-SŌ') {
  const W = 128
  const H = 64
  const c = canvas(W, H)
  const ctx = c.getContext('2d')
  const rng = mulberry32(text.charCodeAt(0) * 7 + text.charCodeAt(2) * 13)
  noiseFill(ctx, W, H, [176, 164, 132], 9, rng)
  ctx.strokeStyle = 'rgba(26,24,18,0.9)'
  ctx.lineWidth = 4
  ctx.strokeRect(3, 3, W - 6, H - 6)
  ctx.strokeStyle = 'rgba(84,30,20,0.45)'
  ctx.lineWidth = 1.5
  ctx.strokeRect(8, 8, W - 16, H - 16)
  ctx.fillStyle = '#171712'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = '600 31px "Cinzel", serif'
  ctx.fillText(text, W / 2, 29)
  ctx.font = '600 6px "Cinzel", serif'
  ctx.fillStyle = 'rgba(30,28,22,0.8)'
  ctx.fillText(small, W / 2, 52)
  // Grime
  for (let i = 0; i < 4; i++) softBlob(ctx, rng() * W, rng() * H, 8 + rng() * 16, [50, 42, 24], 0.3)
  return c
}

function makeSign() {
  const W = 512
  const H = 192
  const c = canvas(W, H)
  const ctx = c.getContext('2d')
  const rng = mulberry32(502)
  noiseFill(ctx, W, H, [12, 17, 15], 4, rng)
  ctx.strokeStyle = 'rgba(176,148,86,0.65)'
  ctx.lineWidth = 3
  ctx.strokeRect(8, 8, W - 16, H - 16)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = '#e9dcb7'
  ctx.shadowColor = 'rgba(255,214,140,0.55)'
  ctx.shadowBlur = 12
  ctx.font = '800 86px "Shippori Mincho", serif'
  ctx.fillText('白鷺荘', W / 2, 80)
  ctx.shadowBlur = 0
  ctx.fillStyle = 'rgba(205,190,152,0.9)'
  ctx.font = '600 21px "Cinzel", serif'
  ctx.fillText('S H I R A S A G I – S Ō', W / 2, 148)
  ctx.font = '500 12px "Cinzel", serif'
  ctx.fillStyle = 'rgba(170,156,124,0.7)'
  ctx.fillText('KOBE · EST. 1974 · RESIDENTS ONLY', W / 2, 172)
  return c
}

function makeClock() {
  const S = 256
  const c = canvas(S, S)
  const ctx = c.getContext('2d')
  const rng = mulberry32(404)
  ctx.clearRect(0, 0, S, S)
  const g = ctx.createRadialGradient(S / 2, S / 2, 10, S / 2, S / 2, 112)
  g.addColorStop(0, '#d7cfb6')
  g.addColorStop(0.8, '#b5ab8e')
  g.addColorStop(1, '#8e8468')
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.arc(S / 2, S / 2, 102, 0, Math.PI * 2)
  ctx.fill()
  ctx.strokeStyle = '#20201b'
  ctx.lineWidth = 10
  ctx.stroke()
  ctx.fillStyle = '#1d1c17'
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2
    ctx.save()
    ctx.translate(S / 2 + Math.cos(a) * 84, S / 2 + Math.sin(a) * 84)
    ctx.rotate(a + Math.PI / 2)
    ctx.fillRect(-3, -9, 6, i % 3 === 0 ? 18 : 11)
    ctx.restore()
  }
  ctx.font = '600 22px "Cinzel", serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('XII', S / 2, 52)
  ctx.fillText('III', S / 2 + 62, S / 2 + 2)
  ctx.fillText('VI', S / 2, S / 2 + 66)
  ctx.fillText('IX', S / 2 - 64, S / 2 + 2)
  // hands frozen at 3:33
  const hand = (angle, len, width, color) => {
    ctx.save()
    ctx.translate(S / 2, S / 2)
    ctx.rotate(angle)
    ctx.strokeStyle = color
    ctx.lineWidth = width
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.moveTo(0, 14)
    ctx.lineTo(0, -len)
    ctx.stroke()
    ctx.restore()
  }
  hand((3 + 33 / 60) / 12 * Math.PI * 2, 52, 8, '#181713')
  hand((33 / 60) * Math.PI * 2, 78, 5, '#181713')
  hand((33 / 60) * Math.PI * 2 + 0.5, 86, 1.6, 'rgba(130,26,18,0.85)')
  ctx.beginPath()
  ctx.arc(S / 2, S / 2, 7, 0, Math.PI * 2)
  ctx.fillStyle = '#1b1a15'
  ctx.fill()
  // cracked glass
  ctx.strokeStyle = 'rgba(240,240,230,0.35)'
  ctx.lineWidth = 1.4
  ctx.beginPath()
  ctx.moveTo(S / 2 + 30, 44)
  ctx.lineTo(S / 2 + 46, 88)
  ctx.lineTo(S / 2 + 36, 118)
  ctx.moveTo(S / 2 + 46, 88)
  ctx.lineTo(S / 2 + 74, 100)
  ctx.stroke()
  // grime
  softBlob(ctx, 70, 190, 40, [40, 34, 20], 0.35)
  return c
}

function makeMissingPoster() {
  const W = 384
  const H = 512
  const c = canvas(W, H)
  const ctx = c.getContext('2d')
  const rng = mulberry32(707)
  paperBase(ctx, W, H, rng, [206, 195, 169])
  ctx.fillStyle = '#7d1712'
  ctx.fillRect(0, 0, W, 74)
  ctx.fillStyle = '#efe4c8'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = '700 38px "Cinzel", serif'
  ctx.fillText('MISSING', W / 2, 32)
  ctx.font = '700 26px "Shippori Mincho", serif'
  ctx.fillStyle = '#1b1915'
  ctx.fillText('行 方 不 明', W / 2, 104)
  // Portrait box
  ctx.fillStyle = '#4a4b47'
  ctx.fillRect(92, 132, 200, 232)
  const pg = ctx.createLinearGradient(0, 132, 0, 364)
  pg.addColorStop(0, '#7e817b')
  pg.addColorStop(1, '#3d403d')
  ctx.fillStyle = pg
  ctx.fillRect(92, 132, 200, 232)
  // Stylised young woman's silhouette
  ctx.fillStyle = '#151717'
  ctx.beginPath()
  ctx.ellipse(192, 226, 48, 62, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.beginPath()
  ctx.moveTo(126, 364)
  ctx.quadraticCurveTo(132, 288, 170, 276)
  ctx.lineTo(214, 276)
  ctx.quadraticCurveTo(254, 288, 258, 364)
  ctx.closePath()
  ctx.fill()
  ctx.fillStyle = '#c9b7a0'
  ctx.beginPath()
  ctx.ellipse(192, 230, 34, 44, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#151717'
  ctx.beginPath()
  ctx.moveTo(150, 220)
  ctx.quadraticCurveTo(160, 158, 200, 164)
  ctx.quadraticCurveTo(240, 170, 236, 238)
  ctx.quadraticCurveTo(222, 200, 200, 196)
  ctx.quadraticCurveTo(172, 196, 162, 236)
  ctx.closePath()
  ctx.fill()
  ctx.fillStyle = '#211a16'
  ctx.beginPath()
  ctx.ellipse(178, 229, 4, 2.5, 0, 0, Math.PI * 2)
  ctx.ellipse(206, 229, 4, 2.5, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.strokeStyle = 'rgba(90,40,32,0.8)'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.arc(192, 246, 7, 0.15 * Math.PI, 0.85 * Math.PI)
  ctx.stroke()
  // Photo grain/vignette
  for (let i = 0; i < 600; i++) {
    ctx.fillStyle = `rgba(255,255,255,${rng() * 0.05})`
    ctx.fillRect(92 + rng() * 200, 132 + rng() * 232, 1.5, 1.5)
  }
  ctx.strokeStyle = 'rgba(235,225,200,0.5)'
  ctx.lineWidth = 3
  ctx.strokeRect(92, 132, 200, 232)
  // Text
  ctx.fillStyle = '#1a1814'
  ctx.font = '700 34px "Cinzel", serif'
  ctx.fillText('YUI SATO', W / 2, 394)
  ctx.font = '700 22px "Shippori Mincho", serif'
  ctx.fillText('佐藤 結衣', W / 2, 427)
  ctx.font = '600 15px "Cormorant Garamond", serif'
  ctx.fillStyle = '#2a2620'
  ctx.fillText('24 · Last seen at Shirasagi-sō, Room 304', W / 2, 452)
  ctx.fillText('Kobe · 3 nights ago · Wearing a grey raincoat', W / 2, 472)
  ctx.font = 'italic 600 15px "Cormorant Garamond", serif'
  ctx.fillStyle = 'rgba(130,24,18,0.82)'
  ctx.fillText('“She said the walls were counting.”', W / 2, 497)
  // Damp stains and torn corner
  softBlob(ctx, 40, 470, 80, [70, 55, 28], 0.35)
  softBlob(ctx, 350, 100, 90, [70, 55, 28], 0.25)
  ctx.fillStyle = 'rgba(0,0,0,0)'
  // tape strips
  ctx.fillStyle = 'rgba(214,204,170,0.5)'
  ctx.save()
  ctx.translate(30, 20)
  ctx.rotate(-0.45)
  ctx.fillRect(-28, -9, 56, 18)
  ctx.restore()
  ctx.save()
  ctx.translate(352, 24)
  ctx.rotate(0.5)
  ctx.fillRect(-28, -9, 56, 18)
  ctx.restore()
  return c
}

function makeInvestigationBoard() {
  const W = 768
  const H = 432
  const c = canvas(W, H)
  const ctx = c.getContext('2d')
  const rng = mulberry32(1201)
  noiseFill(ctx, W, H, [82, 62, 43], 10, rng)
  for (let i = 0; i < 600; i++) {
    ctx.fillStyle = rng() > 0.5 ? 'rgba(30,20,12,0.25)' : 'rgba(150,118,82,0.2)'
    ctx.fillRect(rng() * W, rng() * H, 1 + rng() * 3, 1 + rng() * 3)
  }
  // wood frame
  ctx.strokeStyle = '#2c1e14'
  ctx.lineWidth = 20
  ctx.strokeRect(10, 10, W - 20, H - 20)
  ctx.strokeStyle = 'rgba(160,120,80,0.25)'
  ctx.lineWidth = 2
  ctx.strokeRect(21, 21, W - 42, H - 42)

  const papers = [
    { x: 58, y: 48, w: 148, h: 190, rot: -0.05, title: 'HIRUKO', sub: '蛭子', ink: '#1c1a16', paper: [214, 204, 178], big: true },
    { x: 232, y: 38, w: 170, h: 130, rot: 0.04, title: 'KOBE · 1998', sub: '3 missing children', ink: '#2a211a', paper: [202, 190, 160] },
    { x: 432, y: 54, w: 146, h: 176, rot: -0.03, title: '1  2  3  4', sub: 'counting?', ink: '#8e1a14', paper: [214, 205, 180] },
    { x: 606, y: 46, w: 112, h: 150, rot: 0.06, title: '404', sub: 'sealed 1974', ink: '#1c1a16', paper: [196, 184, 150] },
    { x: 80, y: 268, w: 150, h: 120, rot: 0.03, title: 'SUBJECT', sub: 'female, child', ink: '#1c1a16', paper: [206, 196, 168] },
    { x: 270, y: 210, w: 160, h: 176, rot: -0.04, title: 'ROOM 404', sub: 'do not open', ink: '#811812', paper: [216, 206, 180] },
    { x: 470, y: 256, w: 118, h: 92, rot: 0.05, title: 'SALT', sub: 'tape · doll', ink: '#1c1a16', paper: [204, 194, 166] },
    { x: 620, y: 224, w: 94, h: 142, rot: -0.05, title: 'YUI', sub: 'don’t answer', ink: '#811812', paper: [200, 188, 158] },
  ]

  const pins = []
  for (const p of papers) {
    ctx.save()
    ctx.translate(p.x + p.w / 2, p.y + p.h / 2)
    ctx.rotate(p.rot)
    ctx.translate(-p.w / 2, -p.h / 2)
    // shadow
    ctx.fillStyle = 'rgba(0,0,0,0.35)'
    ctx.fillRect(5, 6, p.w, p.h)
    ctx.fillStyle = rgb(...p.paper)
    ctx.fillRect(0, 0, p.w, p.h)
    // paper noise
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle = `rgba(60,48,30,${0.04 + rng() * 0.08})`
      ctx.fillRect(rng() * p.w, rng() * p.h, 1 + rng() * 3, 1 + rng() * 2)
    }
    ctx.fillStyle = p.ink
    ctx.textAlign = 'left'
    ctx.textBaseline = 'top'
    if (p.big) {
      ctx.font = '800 30px "Cinzel", serif'
      ctx.fillText(p.title, 10, 14)
      ctx.font = '800 46px "Shippori Mincho", serif'
      ctx.fillStyle = '#7c1711'
      ctx.fillText(p.sub, 36, 52)
      ctx.fillStyle = '#1c1a16'
      ctx.font = '600 11px "Cormorant Garamond", serif'
      ctx.fillText('born without limbs', 12, 118)
      ctx.fillText('“leech child”', 12, 134)
      ctx.fillText('given to the river', 12, 150)
      ctx.fillStyle = '#7c1711'
      for (let i = 0; i < 4; i++) ctx.fillRect(12, 164 + i * 7, 30 + rng() * 80, 1.5)
      // tiny sketch of a long-haired girl
      ctx.strokeStyle = '#211e19'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.arc(118, 150, 9, 0, Math.PI * 2)
      ctx.moveTo(108, 148)
      ctx.quadraticCurveTo(96, 180, 112, 192)
      ctx.moveTo(128, 148)
      ctx.quadraticCurveTo(140, 180, 124, 192)
      ctx.stroke()
    } else {
      ctx.font = `700 ${p.title.length > 8 ? 13 : 18}px "Cinzel", serif`
      ctx.fillText(p.title, 10, 10)
      if (/[ぁ-ん一-龯]/.test(p.sub)) {
        ctx.font = '800 34px "Shippori Mincho", serif'
        ctx.fillStyle = '#7c1711'
        ctx.fillText(p.sub, 14, 38)
      } else {
        ctx.font = '600 12px "Cormorant Garamond", serif'
        ctx.fillText(p.sub, 10, 34)
      }
      ctx.fillStyle = 'rgba(30,26,20,0.7)'
      const lines = Math.floor((p.h - 52) / 10)
      for (let i = 0; i < lines; i++) {
        ctx.fillRect(10, 56 + i * 10, 20 + rng() * (p.w - 30), 1.4)
      }
    }
    ctx.restore()
    pins.push({ x: p.x + p.w / 2 + Math.sin(p.rot) * p.h * 0.4, y: p.y + 10 })
  }
  // Red string web between pins
  ctx.strokeStyle = 'rgba(160,24,18,0.82)'
  ctx.lineWidth = 2.2
  ctx.shadowColor = 'rgba(0,0,0,0.4)'
  ctx.shadowBlur = 3
  const links = [[0, 1], [1, 2], [2, 3], [0, 4], [4, 5], [1, 5], [5, 6], [2, 5], [2, 7], [6, 7], [3, 7], [0, 5]]
  for (const [a, b] of links) {
    const A = pins[a]
    const B = pins[b]
    ctx.beginPath()
    ctx.moveTo(A.x, A.y)
    ctx.quadraticCurveTo((A.x + B.x) / 2, (A.y + B.y) / 2 + 12, B.x, B.y)
    ctx.stroke()
  }
  ctx.shadowBlur = 0
  for (const p of pins) {
    ctx.fillStyle = '#b5261c'
    ctx.beginPath()
    ctx.arc(p.x, p.y, 5, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = 'rgba(255,220,200,0.5)'
    ctx.beginPath()
    ctx.arc(p.x - 1.5, p.y - 1.5, 1.8, 0, Math.PI * 2)
    ctx.fill()
  }
  // Overall grime + polaroid photo
  softBlob(ctx, 30, 400, 120, [10, 8, 5], 0.4)
  softBlob(ctx, 740, 40, 110, [10, 8, 5], 0.35)
  return c
}

function crayon(ctx, rng, pts, color, width = 6) {
  ctx.strokeStyle = color
  ctx.lineWidth = width
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  for (let pass = 0; pass < 2; pass++) {
    ctx.beginPath()
    pts.forEach(([x, y], i) => {
      const jx = x + (rng() - 0.5) * 3
      const jy = y + (rng() - 0.5) * 3
      if (i === 0) ctx.moveTo(jx, jy)
      else ctx.lineTo(jx, jy)
    })
    ctx.stroke()
  }
}

function makeChildDrawing() {
  const W = 512
  const H = 384
  const c = canvas(W, H)
  const ctx = c.getContext('2d')
  const rng = mulberry32(991)
  paperBase(ctx, W, H, rng, [208, 199, 174])
  // Night sky scribble
  ctx.fillStyle = 'rgba(34,44,72,0.65)'
  ctx.fillRect(0, 0, W, 130)
  // Moon
  crayon(ctx, rng, [[410, 42], [432, 60], [430, 86], [410, 98], [392, 82], [394, 58], [410, 42]], '#e8d27a', 7)
  // Rain
  for (let i = 0; i < 26; i++) {
    const x = 30 + rng() * 450
    const y = 16 + rng() * 120
    crayon(ctx, rng, [[x, y], [x - 8, y + 22]], '#8fb5d8', 4)
  }
  // River waves
  for (let w = 0; w < 4; w++) {
    const y = 262 + w * 26
    const pts = []
    for (let x = -10; x <= W + 10; x += 26) pts.push([x, y + (Math.floor(x / 26) % 2 === 0 ? -10 : 10)])
    crayon(ctx, rng, pts, '#3e6fa8', 7)
  }
  // Mother figure on the bank
  ctx.save()
  ctx.translate(112, 70)
  // dress
  ctx.fillStyle = 'rgba(62,38,30,0.82)'
  ctx.beginPath()
  ctx.moveTo(52, 120)
  ctx.lineTo(86, 200)
  ctx.lineTo(40, 226)
  ctx.lineTo(88, 226)
  ctx.lineTo(106, 110)
  ctx.closePath()
  ctx.fill()
  // hair
  crayon(ctx, rng, [[50, 60], [72, 42], [102, 58], [112, 120], [102, 160]], '#1c1716', 8)
  crayon(ctx, rng, [[46, 60], [40, 120], [48, 160]], '#1c1716', 8)
  // face
  ctx.fillStyle = '#d6bca2'
  ctx.beginPath()
  ctx.ellipse(76, 82, 24, 28, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#171412'
  ctx.beginPath()
  ctx.arc(67, 80, 3.5, 0, Math.PI * 2)
  ctx.arc(86, 80, 3.5, 0, Math.PI * 2)
  ctx.fill()
  // downturned mouth
  crayon(ctx, rng, [[66, 98], [76, 93], [87, 98]], '#6d201c', 3)
  // arm pointing to water
  crayon(ctx, rng, [[98, 128], [150, 156], [186, 190]], '#d6bca2', 11)
  ctx.restore()
  // Small child figure in the water, reaching up
  ctx.save()
  ctx.translate(322, 186)
  ctx.fillStyle = '#d9c9bd'
  ctx.beginPath()
  ctx.ellipse(0, 0, 25, 29, 0, 0, Math.PI * 2)
  ctx.fill()
  // wet hair
  crayon(ctx, rng, [[-25, -8], [-18, -30], [4, -34], [22, -22], [28, 12], [36, 44]], '#141110', 8)
  crayon(ctx, rng, [[-26, 2], [-36, 40], [-30, 72]], '#141110', 8)
  ctx.fillStyle = '#141110'
  ctx.beginPath()
  ctx.arc(-8, 0, 4.5, 0, Math.PI * 2)
  ctx.arc(10, 0, 4.5, 0, Math.PI * 2)
  ctx.fill()
  crayon(ctx, rng, [[-6, 14], [2, 11], [10, 14]], '#5d1c1a', 3)
  // arms reaching up toward mother
  crayon(ctx, rng, [[-16, 42], [-44, 20], [-64, -8], [-80, -26]], '#d9c9bd', 10)
  crayon(ctx, rng, [[16, 42], [40, 16], [60, -12]], '#d9c9bd', 10)
  // little fingers
  crayon(ctx, rng, [[-80, -26], [-88, -36]], '#d9c9bd', 4)
  crayon(ctx, rng, [[-80, -26], [-92, -24]], '#d9c9bd', 4)
  crayon(ctx, rng, [[60, -12], [70, -22]], '#d9c9bd', 4)
  // white dress under water
  ctx.fillStyle = 'rgba(232,226,208,0.7)'
  ctx.beginPath()
  ctx.moveTo(-10, 50)
  ctx.lineTo(-26, 108)
  ctx.lineTo(26, 108)
  ctx.lineTo(12, 50)
  ctx.closePath()
  ctx.fill()
  ctx.restore()
  // Counting numerals in orange/red
  const nums = ['1', '2', '3', '4']
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  nums.forEach((n, i) => {
    ctx.save()
    ctx.translate(58 + i * 54, 344)
    ctx.rotate((rng() - 0.5) * 0.25)
    ctx.fillStyle = i === 3 ? 'rgba(164,28,20,0.92)' : 'rgba(190,104,26,0.9)'
    ctx.font = '800 52px "Comic Sans MS", "Shippori Mincho", cursive'
    ctx.fillText(n, 0, 0)
    ctx.restore()
  })
  // heart and "mama" scribble
  crayon(ctx, rng, [[402, 320], [420, 300], [438, 320], [420, 348], [402, 320]], '#a5231b', 6)
  ctx.fillStyle = 'rgba(48,38,28,0.72)'
  ctx.font = 'italic 600 22px "Cormorant Garamond", serif'
  ctx.fillText('why won’t you count with me?', 300, 364)
  // tape and damp
  softBlob(ctx, 40, 360, 80, [80, 62, 32], 0.3)
  ctx.fillStyle = 'rgba(210,198,160,0.5)'
  ctx.save()
  ctx.translate(20, 30)
  ctx.rotate(-0.5)
  ctx.fillRect(-30, -9, 60, 18)
  ctx.restore()
  return c
}

function makeGraffiti(text = 'だれか かぞえてる', color = '#8f1c17') {
  const W = 1024
  const H = 256
  const c = canvas(W, H)
  const ctx = c.getContext('2d')
  const rng = mulberry32(1337)
  ctx.clearRect(0, 0, W, H)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = '800 140px "Shippori Mincho", serif'
  ctx.shadowColor = 'rgba(20,0,0,0.7)'
  ctx.shadowBlur = 6
  ctx.shadowOffsetY = 4
  ctx.fillStyle = color
  ctx.save()
  ctx.translate(W / 2, H / 2 + 4)
  ctx.rotate(-0.015)
  ctx.fillText(text, 0, 0)
  ctx.restore()
  ctx.shadowBlur = 0
  ctx.shadowOffsetY = 0
  // drips
  for (let i = 0; i < 16; i++) {
    const x = 90 + rng() * (W - 180)
    const len = 20 + rng() * 78
    const y0 = H - 90 + rng() * 20
    const g = ctx.createLinearGradient(x, y0, x, y0 + len)
    g.addColorStop(0, color)
    g.addColorStop(1, 'rgba(90,10,8,0)')
    ctx.strokeStyle = g
    ctx.lineWidth = 2 + rng() * 4
    ctx.beginPath()
    ctx.moveTo(x, y0)
    ctx.lineTo(x + (rng() - 0.5) * 6, y0 + len)
    ctx.stroke()
  }
  return c
}

function makeMirrorBase() {
  const W = 256
  const H = 512
  const c = canvas(W, H)
  const ctx = c.getContext('2d')
  const rng = mulberry32(1515)
  const g = ctx.createLinearGradient(0, 0, W, H)
  g.addColorStop(0, '#30414c')
  g.addColorStop(0.35, '#657c84')
  g.addColorStop(0.55, '#3d5059')
  g.addColorStop(1, '#18232c')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, W, H)
  // Fake reflected room shapes
  ctx.fillStyle = 'rgba(8,12,16,0.55)'
  ctx.fillRect(0, 320, W, 192)
  ctx.fillStyle = 'rgba(175,200,205,0.16)'
  ctx.fillRect(140, 0, 80, 512)
  // Fog & condensation
  for (let i = 0; i < 18; i++) softBlob(ctx, rng() * W, rng() * H, 30 + rng() * 80, [190, 210, 214], 0.08)
  for (let i = 0; i < 12; i++) softBlob(ctx, rng() * W, rng() * H, 20 + rng() * 60, [20, 30, 36], 0.25)
  // Drips
  for (let i = 0; i < 28; i++) {
    const x = rng() * W
    const y = rng() * H * 0.7
    ctx.strokeStyle = 'rgba(215,230,232,0.18)'
    ctx.lineWidth = 1 + rng()
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(x, y + 20 + rng() * 90)
    ctx.stroke()
  }
  // Cracked corner
  ctx.strokeStyle = 'rgba(230,240,240,0.55)'
  ctx.lineWidth = 1.5
  ctx.beginPath()
  ctx.moveTo(256, 60)
  ctx.lineTo(206, 96)
  ctx.lineTo(186, 150)
  ctx.lineTo(156, 168)
  ctx.moveTo(206, 96)
  ctx.lineTo(222, 142)
  ctx.stroke()
  // Rust bleeding from the frame
  for (let i = 0; i < 10; i++) {
    ctx.fillStyle = `rgba(84,48,22,${0.25 + rng() * 0.25})`
    ctx.fillRect(0, rng() * H, 3 + rng() * 10, 10 + rng() * 60)
  }
  return c
}

function makeMirrorGhost() {
  const W = 256
  const H = 512
  const c = canvas(W, H)
  const ctx = c.getContext('2d')
  const rng = mulberry32(1616)
  ctx.clearRect(0, 0, W, H)
  // Long wet hair silhouette
  ctx.fillStyle = 'rgba(6,8,10,0.88)'
  ctx.beginPath()
  ctx.moveTo(68, 30)
  ctx.quadraticCurveTo(128, -6, 188, 30)
  ctx.quadraticCurveTo(230, 150, 214, 320)
  ctx.quadraticCurveTo(206, 430, 232, 500)
  ctx.lineTo(30, 500)
  ctx.quadraticCurveTo(54, 420, 40, 314)
  ctx.quadraticCurveTo(26, 146, 68, 30)
  ctx.closePath()
  ctx.fill()
  // Face
  const fg = ctx.createRadialGradient(128, 184, 8, 128, 190, 94)
  fg.addColorStop(0, 'rgba(226,224,208,0.95)')
  fg.addColorStop(0.7, 'rgba(184,184,170,0.88)')
  fg.addColorStop(1, 'rgba(120,124,120,0)')
  ctx.fillStyle = fg
  ctx.beginPath()
  ctx.ellipse(128, 190, 48, 72, 0, 0, Math.PI * 2)
  ctx.fill()
  // Dark eye hollows
  ctx.fillStyle = 'rgba(5,7,8,0.92)'
  ctx.beginPath()
  ctx.ellipse(108, 184, 12, 17, 0.1, 0, Math.PI * 2)
  ctx.ellipse(150, 184, 12, 17, -0.1, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = 'rgba(220,222,214,0.8)'
  ctx.beginPath()
  ctx.arc(109, 184, 2.5, 0, Math.PI * 2)
  ctx.arc(149, 184, 2.5, 0, Math.PI * 2)
  ctx.fill()
  // Mouth
  ctx.fillStyle = 'rgba(22,12,12,0.85)'
  ctx.beginPath()
  ctx.ellipse(128, 232, 10, 5, 0, 0, Math.PI * 2)
  ctx.fill()
  // Hair strands across the face
  ctx.strokeStyle = 'rgba(4,5,6,0.9)'
  ctx.lineWidth = 3
  for (let i = 0; i < 16; i++) {
    const x = 62 + i * 9 + (rng() - 0.5) * 8
    ctx.beginPath()
    ctx.moveTo(x, 20 + rng() * 20)
    ctx.quadraticCurveTo(x + (rng() - 0.5) * 30, 150, x + (rng() - 0.5) * 22, 270 + rng() * 130)
    ctx.stroke()
  }
  // White dress shoulders
  ctx.fillStyle = 'rgba(196,198,186,0.48)'
  ctx.beginPath()
  ctx.moveTo(46, 500)
  ctx.quadraticCurveTo(68, 390, 128, 368)
  ctx.quadraticCurveTo(188, 390, 210, 500)
  ctx.closePath()
  ctx.fill()
  // Overall wet blur & fade to transparent at edges
  ctx.globalCompositeOperation = 'destination-in'
  const m = ctx.createRadialGradient(128, 256, 100, 128, 256, 330)
  m.addColorStop(0, 'rgba(0,0,0,1)')
  m.addColorStop(0.75, 'rgba(0,0,0,0.8)')
  m.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = m
  ctx.fillRect(0, 0, W, H)
  ctx.globalCompositeOperation = 'source-over'
  return c
}

function makeCassetteLabel() {
  const W = 256
  const H = 160
  const c = canvas(W, H)
  const ctx = c.getContext('2d')
  const rng = mulberry32(1818)
  noiseFill(ctx, W, H, [206, 190, 156], 7, rng)
  ctx.fillStyle = '#a23a1e'
  ctx.fillRect(0, 0, W, 30)
  ctx.fillStyle = '#efe2c4'
  ctx.font = '700 17px "Cinzel", serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('HIRUKO', W / 2, 16)
  // Reel windows
  for (const cx of [70, 186]) {
    ctx.fillStyle = '#17191a'
    ctx.beginPath()
    ctx.arc(cx, 76, 25, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#d7ccb2'
    ctx.beginPath()
    ctx.arc(cx, 76, 9, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#1a1b1c'
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2
      ctx.fillRect(cx + Math.cos(a) * 15 - 2, 76 + Math.sin(a) * 15 - 2, 4, 4)
    }
  }
  ctx.fillStyle = '#1c1a16'
  ctx.font = 'italic 700 24px "Cormorant Garamond", serif'
  ctx.fillText('3:33 AM — do not erase', W / 2, 126)
  ctx.strokeStyle = 'rgba(140,36,22,0.7)'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(38, 145)
  ctx.lineTo(214, 145)
  ctx.stroke()
  // grime
  softBlob(ctx, 20, 140, 40, [40, 32, 20], 0.35)
  return c
}

function makeSaltLabel() {
  const W = 128
  const H = 160
  const c = canvas(W, H)
  const ctx = c.getContext('2d')
  const rng = mulberry32(1888)
  noiseFill(ctx, W, H, [216, 204, 174], 7, rng)
  ctx.strokeStyle = '#7d1812'
  ctx.lineWidth = 5
  ctx.strokeRect(8, 8, W - 16, H - 16)
  ctx.fillStyle = '#1e1b16'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = '800 72px "Shippori Mincho", serif'
  ctx.fillText('塩', W / 2, 68)
  ctx.font = '600 15px "Cinzel", serif'
  ctx.fillStyle = '#7d1812'
  ctx.fillText('SEA SALT', W / 2, 124)
  ctx.font = 'italic 600 13px "Cormorant Garamond", serif'
  ctx.fillStyle = '#3a3228'
  ctx.fillText('for the first night', W / 2, 144)
  fibers(ctx, W, H, rng, 80, 0.1)
  return c
}

function makeVendingFront() {
  const W = 256
  const H = 512
  const c = canvas(W, H)
  const ctx = c.getContext('2d')
  const rng = mulberry32(808)
  // Body
  const bg = ctx.createLinearGradient(0, 0, W, H)
  bg.addColorStop(0, '#a51f1c')
  bg.addColorStop(0.5, '#7e1615')
  bg.addColorStop(1, '#470d0e')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, W, H)
  // Header sign
  ctx.fillStyle = '#e6ddc4'
  ctx.fillRect(14, 14, W - 28, 58)
  ctx.fillStyle = '#8a1512'
  ctx.font = '700 26px "Cinzel", serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('DRINK', W / 2, 32)
  ctx.font = '700 15px "Shippori Mincho", serif'
  ctx.fillText('つめたい 飲みもの', W / 2, 56)
  // Display window
  ctx.fillStyle = '#0e1416'
  ctx.fillRect(14, 86, W - 28, 286)
  const palette = ['#d8d2c0', '#2e6f8e', '#b63820', '#3a7a4a', '#d7a12d', '#7a3d8c', '#c7c7c7', '#1f4a73']
  for (let row = 0; row < 4; row++) {
    const y = 98 + row * 68
    ctx.fillStyle = 'rgba(150,190,200,0.16)'
    ctx.fillRect(20, y + 50, W - 40, 3)
    for (let col = 0; col < 5; col++) {
      const x = 27 + col * 42
      const colr = palette[Math.floor(rng() * palette.length)]
      // can / bottle
      ctx.fillStyle = colr
      ctx.beginPath()
      ctx.roundRect(x, y + 8, 28, 44, 5)
      ctx.fill()
      ctx.fillStyle = 'rgba(255,255,255,0.25)'
      ctx.fillRect(x + 4, y + 12, 5, 34)
      ctx.fillStyle = 'rgba(0,0,0,0.35)'
      ctx.fillRect(x, y + 28, 28, 8)
      // small price light
      ctx.fillStyle = rng() > 0.25 ? 'rgba(120,220,180,0.85)' : 'rgba(240,90,70,0.85)'
      ctx.fillRect(x + 7, y + 55, 14, 3)
    }
  }
  // Glass reflection
  const gr = ctx.createLinearGradient(0, 86, W, 372)
  gr.addColorStop(0, 'rgba(255,255,255,0.14)')
  gr.addColorStop(0.35, 'rgba(255,255,255,0.02)')
  gr.addColorStop(0.6, 'rgba(255,255,255,0.1)')
  gr.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = gr
  ctx.fillRect(14, 86, W - 28, 286)
  // Lower panel
  ctx.fillStyle = '#1a1212'
  ctx.fillRect(14, 386, W - 28, 110)
  ctx.fillStyle = '#d9cfb4'
  ctx.font = '600 11px "Cinzel", serif'
  ctx.fillText('COIN  ¥120', 76, 406)
  ctx.fillStyle = '#0a0a0a'
  ctx.fillRect(148, 396, 54, 12)
  ctx.fillStyle = '#c73a2c'
  ctx.fillRect(36, 434, 86, 26)
  ctx.fillStyle = '#e9dfc7'
  ctx.font = '700 13px "Cinzel", serif'
  ctx.fillText('SOLD OUT', 79, 448)
  ctx.fillStyle = '#0b0b0b'
  ctx.fillRect(154, 432, 52, 42)
  ctx.fillStyle = 'rgba(190,200,200,0.4)'
  ctx.fillRect(160, 438, 40, 4)
  // Grime and scratches
  for (let i = 0; i < 40; i++) {
    ctx.strokeStyle = `rgba(15,10,8,${0.1 + rng() * 0.2})`
    ctx.lineWidth = 1 + rng() * 2
    ctx.beginPath()
    const x = rng() * W
    const y = rng() * H
    ctx.moveTo(x, y)
    ctx.lineTo(x + (rng() - 0.5) * 60, y + rng() * 40)
    ctx.stroke()
  }
  // fade scanline at the top to suggest a lit sign
  const top = ctx.createLinearGradient(0, 0, 0, 80)
  top.addColorStop(0, 'rgba(255,220,180,0.12)')
  top.addColorStop(1, 'rgba(255,220,180,0)')
  ctx.fillStyle = top
  ctx.fillRect(0, 0, W, 80)
  return c
}

/* ------------------------------------------------------------------ */
/* FX sprites                                                          */
/* ------------------------------------------------------------------ */

function makeGlow() {
  const S = 128
  const c = canvas(S, S)
  const ctx = c.getContext('2d')
  const g = ctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.22, 'rgba(255,255,255,0.65)')
  g.addColorStop(0.55, 'rgba(255,255,255,0.18)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, S, S)
  return c
}

function makeDust() {
  const S = 32
  const c = canvas(S, S)
  const ctx = c.getContext('2d')
  const g = ctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2)
  g.addColorStop(0, 'rgba(255,245,220,1)')
  g.addColorStop(0.4, 'rgba(255,240,210,0.35)')
  g.addColorStop(1, 'rgba(255,240,210,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, S, S)
  return c
}

function makeRainDrop() {
  const W = 16
  const H = 128
  const c = canvas(W, H)
  const ctx = c.getContext('2d')
  const g = ctx.createLinearGradient(0, 0, 0, H)
  g.addColorStop(0, 'rgba(200,220,240,0)')
  g.addColorStop(0.45, 'rgba(200,220,240,0.5)')
  g.addColorStop(0.85, 'rgba(220,235,250,0.9)')
  g.addColorStop(1, 'rgba(220,235,250,0)')
  ctx.fillStyle = g
  ctx.fillRect(W / 2 - 1.2, 0, 2.4, H)
  return c
}

function makePool() {
  const S = 256
  const c = canvas(S, S)
  const ctx = c.getContext('2d')
  const g = ctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2)
  g.addColorStop(0, 'rgba(255,255,255,0.9)')
  g.addColorStop(0.25, 'rgba(255,255,255,0.42)')
  g.addColorStop(0.6, 'rgba(255,255,255,0.12)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, S, S)
  return c
}

function makeVignetteGrime() {
  // smudged, dirty mirror-glass edges for windows / grime overlays
  const S = 256
  const c = canvas(S, S)
  const ctx = c.getContext('2d')
  const rng = mulberry32(1771)
  ctx.clearRect(0, 0, S, S)
  for (let i = 0; i < 22; i++) {
    softBlob(ctx, rng() * S, rng() * S, 20 + rng() * 60, [34, 38, 26], 0.16)
  }
  const g = ctx.createRadialGradient(S / 2, S / 2, 50, S / 2, S / 2, 190)
  g.addColorStop(0, 'rgba(0,0,0,0)')
  g.addColorStop(1, 'rgba(8,10,8,0.65)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, S, S)
  return c
}

function makeRitualCircle() {
  const S = 512
  const c = canvas(S, S)
  const ctx = c.getContext('2d')
  const rng = mulberry32(2323)
  ctx.clearRect(0, 0, S, S)
  ctx.translate(S / 2, S / 2)
  const chalk = (draw, width = 2.2) => {
    for (let pass = 0; pass < 3; pass++) {
      ctx.save()
      ctx.globalAlpha = 0.22 + pass * 0.06
      ctx.strokeStyle = pass === 1 ? 'rgba(150,32,24,0.9)' : 'rgba(228,218,190,0.95)'
      ctx.lineWidth = width + (rng() - 0.5) * 1.6
      ctx.beginPath()
      draw()
      ctx.stroke()
      ctx.restore()
    }
  }
  for (const [r, w] of [[224, 3], [210, 1.5], [150, 2], [140, 1]]) {
    chalk(() => ctx.arc(0, 0, r, 0, Math.PI * 2), w)
  }
  // eight-pointed star / intersecting squares
  chalk(() => {
    for (let k = 0; k < 2; k++) {
      const n = 4
      for (let i = 0; i <= n; i++) {
        const a = (i / n) * Math.PI * 2 + k * Math.PI / 4 + Math.PI / 4
        const x = Math.cos(a) * 210
        const y = Math.sin(a) * 210
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
    }
  }, 1.8)
  // Inner triangle
  chalk(() => {
    for (let i = 0; i <= 3; i++) {
      const a = (i / 3) * Math.PI * 2 - Math.PI / 2
      const x = Math.cos(a) * 140
      const y = Math.sin(a) * 140
      if (i === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
  }, 1.6)
  // Brushed glyphs around the ring
  const glyphs = ['封', '鎮', '戻', '名', '水', '母', '子', '声']
  ctx.fillStyle = 'rgba(222,212,184,0.9)'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = '800 30px "Shippori Mincho", serif'
  glyphs.forEach((ch, i) => {
    const a = (i / glyphs.length) * Math.PI * 2 - Math.PI / 2
    ctx.save()
    ctx.translate(Math.cos(a) * 180, Math.sin(a) * 180)
    ctx.rotate(a + Math.PI / 2)
    ctx.globalAlpha = 0.82
    ctx.fillText(ch, 0, 0)
    ctx.restore()
  })
  // Red thread spiraling out
  ctx.strokeStyle = 'rgba(150,28,22,0.7)'
  ctx.lineWidth = 2
  ctx.beginPath()
  for (let i = 0; i <= 120; i++) {
    const a = i * 0.12
    const r = 6 + i * 1.6
    const x = Math.cos(a) * r
    const y = Math.sin(a) * r
    if (i === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  }
  ctx.stroke()
  // rub away some chalk
  ctx.globalCompositeOperation = 'destination-out'
  for (let i = 0; i < 160; i++) {
    const a = rng() * Math.PI * 2
    const r = rng() * 256
    ctx.fillStyle = `rgba(0,0,0,${0.25 + rng() * 0.5})`
    ctx.beginPath()
    ctx.arc(Math.cos(a) * r, Math.sin(a) * r, 1 + rng() * 6, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.globalCompositeOperation = 'source-over'
  return c
}

function makeChalkNote(text, color = 'rgba(204,196,176,0.85)') {
  const W = 512
  const H = 128
  const c = canvas(W, H)
  const ctx = c.getContext('2d')
  ctx.clearRect(0, 0, W, H)
  ctx.font = '800 62px "Shippori Mincho", serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = color
  ctx.fillText(text, W / 2, H / 2)
  return c
}

/* ------------------------------------------------------------------ */
/* Public builder                                                      */
/* ------------------------------------------------------------------ */

export function createTextures(renderer) {
  const aniso = Math.min(renderer?.capabilities?.getMaxAnisotropy?.() || 4, 8)
  const make = (draw, { srgb = true, wrap = true, aniso: useAniso = true } = {}) => {
    const c = typeof draw === 'function' ? draw() : draw
    const t = new THREE.CanvasTexture(c)
    t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace
    if (wrap) t.wrapS = t.wrapT = THREE.RepeatWrapping
    if (useAniso) t.anisotropy = aniso
    t.needsUpdate = true
    return t
  }
  const T = {}
  T.plaster = make(() => makePlaster(7, [142, 139, 123], 0.85))
  T.plasterClean = make(() => makePlaster(17, [158, 150, 132], 0.45))
  T.plasterPeel = make(() => makePlaster(27, [128, 121, 105], 1.1))
  T.concrete = make(() => makeConcrete(21, [106, 105, 99]))
  T.concreteDark = make(() => makeConcrete(31, [72, 74, 72]))
  T.facade = make(() => makeFacade(33))
  T.woodFloor = make(() => makeWoodFloor(51))
  T.woodDark = make(() => makeWoodDark(61))
  T.woodMid = make(() => makeWoodDark(66, [86, 60, 38]))
  T.tileLobby = make(() => makeCheckerTiles(71))
  T.tileWash = make(() => makeWashTiles(77))
  T.ceiling = make(() => makeCeiling(91))
  T.tatami = make(() => makeTatami(101))
  T.asphalt = make(() => makeWetAsphalt(111))

  T.windowCool = make(() => makeNightWindow(131, 'cool'), { wrap: false })
  T.windowDark = make(() => makeNightWindow(137, 'dark'), { wrap: false })
  T.windowWarm = make(() => makeNightWindow(141, 'warm'), { wrap: false })
  T.moon = make(makeMoon, { wrap: false })

  T.ofuda = [201, 202, 203, 204].map((s, i) => make(() => makeOfuda(s, ['御札', '封鎮', '戻栞', '蛭子'][i]), { wrap: false }))
  T.plates = {}
  for (const n of ['203', '304', '403', '404']) T.plates[n] = make(() => makeNumberPlate(n), { wrap: false })
  T.sign = make(makeSign, { wrap: false })
  T.clock = make(makeClock, { wrap: false })
  T.poster = make(makeMissingPoster, { wrap: false })
  T.board = make(makeInvestigationBoard, { wrap: false })
  T.drawing = make(makeChildDrawing, { wrap: false })
  T.graffiti = make(() => makeGraffiti('だれか かぞえてる'), { wrap: false })
  T.graffitiSmall = make(() => makeGraffiti('よん', '#7f1a15'), { wrap: false })
  T.graffiti404 = make(() => makeGraffiti('でないで', '#7f1a15'), { wrap: false })
  T.mirrorBase = make(makeMirrorBase, { wrap: false })
  T.mirrorGhost = make(makeMirrorGhost, { wrap: false })
  T.cassetteLabel = make(makeCassetteLabel, { wrap: false })
  T.saltLabel = make(makeSaltLabel, { wrap: false })
  T.vending = make(makeVendingFront, { wrap: false })
  T.ritualCircle = make(makeRitualCircle, { wrap: false })
  T.glow = make(makeGlow, { wrap: false })
  T.dust = make(makeDust, { wrap: false })
  T.raindrop = make(makeRainDrop, { wrap: false })
  T.pool = make(makePool, { wrap: false })
  T.grime = make(makeVignetteGrime, { wrap: false })
  T.chalkName = make(() => makeChalkNote('ありがとう'), { wrap: false })
  T.paper = make(() => {
    const c = canvas(256, 256)
    const ctx = c.getContext('2d')
    const rng = mulberry32(444)
    paperBase(ctx, 256, 256, rng, [206, 195, 166])
    // a few faded ruled lines and an ink blot so blank notices read as printed slips
    ctx.strokeStyle = 'rgba(64,52,38,0.16)'
    ctx.lineWidth = 2
    for (let i = 0; i < 9; i++) {
      ctx.beginPath()
      ctx.moveTo(26, 42 + i * 22)
      ctx.lineTo(230 - (i % 3) * 18, 42 + i * 22)
      ctx.stroke()
    }
    softBlob(ctx, 196, 200, 30, [78, 58, 34], 0.18)
    return c
  })
  return T
}
