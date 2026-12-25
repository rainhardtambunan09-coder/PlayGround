// ============================================================
// ReFarm — Procedural canvas textures
// Everything is painted at runtime so the whole game ships as
// code: no image downloads, no missing assets, fast first paint.
// ============================================================
import * as THREE from 'three';

const TAU = Math.PI * 2;

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function toTexture(canvas, { repeat = true, aniso = 4, wrapS = null, wrapT = null, mip = true } = {}) {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = wrapS ?? (repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping);
  t.wrapT = wrapT ?? (repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping);
  t.anisotropy = aniso;
  t.generateMipmaps = mip;
  t.minFilter = mip ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.needsUpdate = true;
  return t;
}

// Draw at wrapped offsets so tiling textures don't show seams.
function drawWrapped(ctx, S, x, y, reach, fn) {
  for (let dx = -S; dx <= S; dx += S) {
    for (let dy = -S; dy <= S; dy += S) {
      const px = x + dx;
      const py = y + dy;
      if (px + reach < 0 || px - reach > S || py + reach < 0 || py - reach > S) continue;
      fn(px, py);
    }
  }
}

function makeGrass(aniso) {
  const S = 512;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const r = rng(1337);
  ctx.fillStyle = '#7ea457';
  ctx.fillRect(0, 0, S, S);

  const palette = ['#6a964a', '#8ab15f', '#96ba67', '#5f8c46', '#a6c273', '#759d4d', '#b0bd74'];
  for (let i = 0; i < 95; i++) {
    const x = r() * S, y = r() * S, rad = 24 + r() * 70;
    const col = palette[Math.floor(r() * palette.length)];
    ctx.globalAlpha = 0.12 + r() * 0.12;
    ctx.fillStyle = col;
    drawWrapped(ctx, S, x, y, rad, (px, py) => {
      ctx.beginPath();
      ctx.ellipse(px, py, rad, rad * (0.55 + r() * 0.4), r() * TAU, 0, TAU);
      ctx.fill();
    });
  }
  ctx.globalAlpha = 1;

  // soft blades
  const bladePalettes = ['#5b8644', '#6f9a4e', '#9bbd6c', '#86ab5d', '#4f7b3c', '#c3cb82'];
  for (let i = 0; i < 2600; i++) {
    const x = r() * S, y = r() * S;
    const len = 4 + r() * 9;
    const ang = -Math.PI / 2 + (r() - 0.5) * 1.5;
    const col = bladePalettes[Math.floor(r() * bladePalettes.length)];
    ctx.strokeStyle = col;
    ctx.globalAlpha = 0.32 + r() * 0.34;
    ctx.lineWidth = 1 + r() * 1.5;
    ctx.lineCap = 'round';
    drawWrapped(ctx, S, x, y, 16, (px, py) => {
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.quadraticCurveTo(px + Math.cos(ang) * len * 0.4 + (r() - 0.5) * 3, py + Math.sin(ang) * len * 0.6, px + Math.cos(ang) * len, py + Math.sin(ang) * len);
      ctx.stroke();
    });
  }
  // tiny warm flecks & clover
  for (let i = 0; i < 180; i++) {
    const x = r() * S, y = r() * S, rad = 1 + r() * 2.2;
    ctx.globalAlpha = 0.25 + r() * 0.25;
    ctx.fillStyle = r() < 0.6 ? '#d5cf8b' : '#e7e2ae';
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, TAU);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  return toTexture(c, { aniso });
}

function makePath(aniso) {
  const S = 256;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const r = rng(4242);
  const grad = ctx.createLinearGradient(0, 0, S, 0);
  grad.addColorStop(0, '#b8976d');
  grad.addColorStop(0.5, '#c4a37a');
  grad.addColorStop(1, '#b8976d');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, S, S);
  // packed-earth mottling
  const tones = ['#a6855c', '#cdae86', '#b18f65', '#d3b68e', '#9f805b'];
  for (let i = 0; i < 80; i++) {
    const x = r() * S, y = r() * S, rad = 8 + r() * 26;
    ctx.globalAlpha = 0.16 + r() * 0.15;
    ctx.fillStyle = tones[Math.floor(r() * tones.length)];
    drawWrapped(ctx, S, x, y, rad, (px, py) => {
      ctx.beginPath();
      ctx.ellipse(px, py, rad, rad * (0.4 + r() * 0.4), r() * 0.8, 0, TAU);
      ctx.fill();
    });
  }
  // ruts and fine streaks
  for (let i = 0; i < 70; i++) {
    const x = 30 + r() * (S - 60), y = r() * S, len = 14 + r() * 40;
    ctx.globalAlpha = 0.12 + r() * 0.15;
    ctx.strokeStyle = r() < 0.5 ? '#866844' : '#e2c9a3';
    ctx.lineWidth = 1 + r() * 2.4;
    ctx.lineCap = 'round';
    drawWrapped(ctx, S, x, y, 60, (px, py) => {
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + (r() - 0.5) * 6, py + len);
      ctx.stroke();
    });
  }
  // pebbles
  for (let i = 0; i < 55; i++) {
    const x = 18 + r() * (S - 36), y = r() * S, rad = 1.5 + r() * 3.6;
    ctx.globalAlpha = 0.72;
    ctx.fillStyle = ['#dfd2ba', '#a49a86', '#efe4cf', '#8e836f'][Math.floor(r() * 4)];
    drawWrapped(ctx, S, x, y, 8, (px, py) => {
      ctx.beginPath();
      ctx.ellipse(px, py, rad, rad * 0.72, r() * 3, 0, TAU);
      ctx.fill();
    });
    ctx.globalAlpha = 0.3;
    ctx.fillStyle = '#5e5242';
    ctx.beginPath();
    ctx.ellipse(x + 1, y + rad * 0.55, rad, rad * 0.35, 0, 0, TAU);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  // Feather both edges so paths melt into the meadow.
  ctx.globalCompositeOperation = 'destination-in';
  const mask = ctx.createLinearGradient(0, 0, S, 0);
  mask.addColorStop(0, 'rgba(0,0,0,0)');
  mask.addColorStop(0.16, 'rgba(0,0,0,0.82)');
  mask.addColorStop(0.3, 'rgba(0,0,0,1)');
  mask.addColorStop(0.7, 'rgba(0,0,0,1)');
  mask.addColorStop(0.84, 'rgba(0,0,0,0.82)');
  mask.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = mask;
  ctx.fillRect(0, 0, S, S);
  ctx.globalCompositeOperation = 'source-over';
  return toTexture(c, { aniso, wrapS: THREE.ClampToEdgeWrapping, wrapT: THREE.RepeatWrapping });
}

function makeSoil(aniso) {
  const S = 256;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const r = rng(7171);
  ctx.fillStyle = '#705038';
  ctx.fillRect(0, 0, S, S);
  // warm/cool loam patches
  for (let i = 0; i < 70; i++) {
    const x = r() * S, y = r() * S, rad = 8 + r() * 22;
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = ['#5e402c', '#7d5a3f', '#8a6547', '#634631'][Math.floor(r() * 4)];
    ctx.beginPath();
    ctx.ellipse(x, y, rad, rad * 0.55, r() * 0.5 - 0.25, 0, TAU);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  // Raised furrows running left-right (local X)
  const ridges = 4;
  for (let i = 0; i < ridges; i++) {
    const cy = (i + 0.5) * (S / ridges);
    // shadow valley
    const shadow = ctx.createLinearGradient(0, cy - 32, 0, cy + 32);
    shadow.addColorStop(0, 'rgba(53,34,22,0)');
    shadow.addColorStop(0.42, 'rgba(53,34,22,0.52)');
    shadow.addColorStop(0.5, 'rgba(40,25,16,0.72)');
    shadow.addColorStop(0.58, 'rgba(53,34,22,0.42)');
    shadow.addColorStop(1, 'rgba(53,34,22,0)');
    ctx.fillStyle = shadow;
    ctx.fillRect(0, cy - 32, S, 64);
    // light crest
    const crest = ctx.createLinearGradient(0, cy - 28, 0, cy + 28);
    crest.addColorStop(0, 'rgba(178,134,94,0)');
    crest.addColorStop(0.5, 'rgba(178,134,94,0.3)');
    crest.addColorStop(1, 'rgba(178,134,94,0)');
    ctx.fillStyle = crest;
    ctx.fillRect(0, cy - 28, S, 56);
    // wavy furrow line
    ctx.strokeStyle = 'rgba(48,30,19,0.55)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    for (let x = 0; x <= S; x += 8) {
      const y = cy + Math.sin(x * 0.07 + i * 1.9) * 3.5;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  // clods & crumbs
  for (let i = 0; i < 420; i++) {
    const x = r() * S, y = r() * S, rad = 0.8 + r() * 2.8;
    ctx.globalAlpha = 0.3 + r() * 0.45;
    ctx.fillStyle = r() < 0.5 ? '#3f2a1b' : r() < 0.8 ? '#9a7352' : '#b08a66';
    ctx.beginPath();
    ctx.ellipse(x, y, rad, rad * (0.5 + r() * 0.5), r() * 3, 0, TAU);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  return toTexture(c, { aniso, repeat: false, wrapS: THREE.ClampToEdgeWrapping, wrapT: THREE.ClampToEdgeWrapping });
}

function makeWood(aniso) {
  const S = 256;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const r = rng(9001);
  ctx.fillStyle = '#e1cfaf';
  ctx.fillRect(0, 0, S, S);
  // planks
  for (let p = 0; p < 4; p++) {
    const x0 = p * 64;
    ctx.fillStyle = ['rgba(255,246,222,0.22)', 'rgba(142,104,60,0.10)', 'rgba(255,246,222,0.1)', 'rgba(110,80,45,0.12)'][p];
    ctx.fillRect(x0, 0, 64, S);
    // grain
    for (let i = 0; i < 16; i++) {
      const gx = x0 + 6 + r() * 52;
      ctx.strokeStyle = r() < 0.55 ? 'rgba(107,76,42,0.26)' : 'rgba(255,247,226,0.24)';
      ctx.lineWidth = 0.8 + r() * 1.6;
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      for (let y = 0; y <= S; y += 16) {
        ctx.lineTo(gx + Math.sin(y * 0.045 + r() * 4) * 2.2, y);
      }
      ctx.stroke();
    }
    // knot
    if (r() < 0.6) {
      const kx = x0 + 18 + r() * 28, ky = 30 + r() * 196;
      ctx.strokeStyle = 'rgba(96,66,36,0.35)';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.ellipse(kx, ky, 4.5, 7.5, 0.2, 0, TAU);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(kx, ky, 2, 3.6, 0.2, 0, TAU);
      ctx.stroke();
    }
    // seam
    ctx.fillStyle = 'rgba(82,56,30,0.34)';
    ctx.fillRect(x0, 0, 2, S);
    ctx.fillStyle = 'rgba(255,247,228,0.3)';
    ctx.fillRect(x0 + 2, 0, 1.5, S);
  }
  return toTexture(c, { aniso });
}

function makeRoof(aniso) {
  const S = 256;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const r = rng(2211);
  ctx.fillStyle = '#b96746';
  ctx.fillRect(0, 0, S, S);
  const rows = 8, rh = S / rows, tw = 42;
  for (let row = 0; row < rows; row++) {
    const y = row * rh;
    const offset = row % 2 === 0 ? 0 : -tw / 2;
    for (let x = offset; x < S + tw; x += tw) {
      const tone = ['#c97450', '#bd6545', '#d2835c', '#b25a3f', '#c66f4d', '#cf7c55'][Math.floor(r() * 6)];
      ctx.fillStyle = tone;
      ctx.beginPath();
      ctx.roundRect(x + 1.5, y + 1, tw - 3, rh - 3, [1, 1, 7, 7]);
      ctx.fill();
      // weathered flecks
      ctx.fillStyle = 'rgba(80,44,28,0.16)';
      ctx.fillRect(x + 4, y + rh - 8, tw - 8, 3);
      ctx.fillStyle = 'rgba(255,220,180,0.2)';
      ctx.fillRect(x + 5, y + 4, tw - 10, 2.5);
    }
    ctx.fillStyle = 'rgba(70,35,22,0.36)';
    ctx.fillRect(0, y + rh - 2.5, S, 3);
  }
  return toTexture(c, { aniso });
}

function makeStone(aniso) {
  const S = 256;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const r = rng(5555);
  ctx.fillStyle = '#8d897e';
  ctx.fillRect(0, 0, S, S);
  const rows = 5, rh = S / rows;
  for (let row = 0; row < rows; row++) {
    const y = row * rh;
    const offset = row % 2 === 0 ? -10 : -35;
    for (let x = offset; x < S + 50; x += 52 + r() * 10) {
      const w = 44 + r() * 8, h = rh - 8;
      ctx.fillStyle = ['#b4ad9c', '#a39d90', '#c2b9a5', '#98948a', '#b9b09c', '#a8a08f'][Math.floor(r() * 6)];
      ctx.beginPath();
      ctx.roundRect(x + 3, y + 4, w, h, 9 + r() * 6);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,250,235,0.2)';
      ctx.beginPath();
      ctx.roundRect(x + 8, y + 7, w - 12, h * 0.3, 6);
      ctx.fill();
    }
  }
  // subtle grit
  for (let i = 0; i < 350; i++) {
    ctx.fillStyle = r() < 0.5 ? 'rgba(70,68,62,0.16)' : 'rgba(255,250,238,0.18)';
    ctx.fillRect(r() * S, r() * S, 1.5 + r() * 2.5, 1.5 + r() * 2);
  }
  return toTexture(c, { aniso });
}

function makeBrick(aniso) {
  const S = 256;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const r = rng(8123);
  ctx.fillStyle = '#d8c6ab';
  ctx.fillRect(0, 0, S, S);
  const bh = 21, bw = 52, gap = 5;
  let row = 0;
  for (let y = 0; y < S + bh; y += bh + gap, row++) {
    const offset = row % 2 === 0 ? 0 : -(bw + gap) / 2;
    for (let x = offset; x < S + bw; x += bw + gap) {
      ctx.fillStyle = ['#b86a52', '#a85c47', '#c47a5f', '#b1614a', '#cf8a6e', '#9e5541'][Math.floor(r() * 6)];
      ctx.beginPath();
      ctx.roundRect(x, y, bw, bh, 3);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,220,190,0.16)';
      ctx.fillRect(x + 3, y + 3, bw - 6, 3);
    }
  }
  return toTexture(c, { aniso });
}

function makePlaster(aniso) {
  const S = 256;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const r = rng(3311);
  ctx.fillStyle = '#f2e6d1';
  ctx.fillRect(0, 0, S, S);
  for (let i = 0; i < 55; i++) {
    const x = r() * S, y = r() * S, rad = 15 + r() * 45;
    ctx.fillStyle = r() < 0.5 ? 'rgba(212,190,155,0.16)' : 'rgba(255,250,238,0.3)';
    ctx.beginPath();
    ctx.ellipse(x, y, rad, rad * 0.6, r() * 3, 0, TAU);
    ctx.fill();
  }
  for (let i = 0; i < 850; i++) {
    ctx.fillStyle = r() < 0.5 ? 'rgba(150,125,90,0.13)' : 'rgba(255,255,250,0.3)';
    ctx.fillRect(r() * S, r() * S, 1 + r() * 2.4, 1 + r() * 2.4);
  }
  return toTexture(c, { aniso });
}

function makeBark(aniso) {
  const S = 128;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const r = rng(6060);
  ctx.fillStyle = '#8d6b4e';
  ctx.fillRect(0, 0, S, S);
  for (let i = 0; i < 46; i++) {
    const x = r() * S, w = 1.5 + r() * 4;
    ctx.strokeStyle = r() < 0.55 ? 'rgba(68,47,32,0.45)' : 'rgba(190,156,116,0.36)';
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(x, -5);
    for (let y = 0; y <= S + 8; y += 12) ctx.lineTo(x + Math.sin(y * 0.08 + i) * 4, y);
    ctx.stroke();
  }
  return toTexture(c, { aniso });
}

function makeBarkWhite(aniso) {
  const S = 128;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const r = rng(6161);
  ctx.fillStyle = '#e9e1d1';
  ctx.fillRect(0, 0, S, S);
  for (let i = 0; i < 34; i++) {
    const x = r() * S, y = r() * S, w = 5 + r() * 14, h = 2 + r() * 4;
    ctx.fillStyle = 'rgba(55,48,40,0.72)';
    ctx.beginPath();
    ctx.ellipse(x, y, w, h, 0, 0, TAU);
    ctx.fill();
  }
  for (let i = 0; i < 14; i++) {
    ctx.fillStyle = 'rgba(170,154,128,0.35)';
    ctx.fillRect(r() * S, r() * S, 2 + r() * 3, 20 + r() * 40);
  }
  return toTexture(c, { aniso });
}

function makeAwning(aniso) {
  const S = 64;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#f6ecd7' : '#5d8a64';
    ctx.fillRect(i * 16, 0, 16, S);
  }
  // canvas weave
  ctx.fillStyle = 'rgba(60,70,50,0.05)';
  for (let y = 0; y < S; y += 3) ctx.fillRect(0, y, S, 1);
  return toTexture(c, { aniso });
}

function makeTuft(aniso) {
  const W = 128, H = 128;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');
  const r = rng(3030);
  const cols = ['#5c8a3e', '#6f9c49', '#84ad56', '#98bd64', '#4f7c38', '#a8c873'];
  ctx.lineCap = 'round';
  for (let i = 0; i < 13; i++) {
    const bx = W / 2 + (r() - 0.5) * 42;
    const tipX = bx + (r() - 0.5) * 78;
    const tipY = 8 + r() * 44;
    const cx = bx + (tipX - bx) * 0.2 + (r() - 0.5) * 16;
    const cy = H - (H - tipY) * 0.62;
    ctx.strokeStyle = cols[Math.floor(r() * cols.length)];
    ctx.lineWidth = 3.5 + r() * 3.5;
    ctx.beginPath();
    ctx.moveTo(bx, H + 4);
    ctx.quadraticCurveTo(cx, cy, tipX, tipY);
    ctx.stroke();
    // lighter highlight along inner edge
    ctx.strokeStyle = 'rgba(210,230,150,0.35)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(bx + 1, H - 4);
    ctx.quadraticCurveTo(cx + 1, cy, tipX, tipY + 3);
    ctx.stroke();
  }
  return toTexture(c, { aniso, repeat: false, wrapS: THREE.ClampToEdgeWrapping, wrapT: THREE.ClampToEdgeWrapping });
}

function makeFlower(petal, petalDark, center, aniso) {
  const W = 64, H = 96;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');
  ctx.lineCap = 'round';
  // stem
  ctx.strokeStyle = '#5f8a48';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(32, 96);
  ctx.quadraticCurveTo(28, 72, 32, 46);
  ctx.stroke();
  // leaves
  ctx.fillStyle = '#6d9850';
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.ellipse(32 + side * 10, 72 - (side > 0 ? 8 : 0), 10, 4.4, side * 0.6, 0, TAU);
    ctx.fill();
  }
  // petals
  ctx.fillStyle = petal;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU + 0.2;
    ctx.beginPath();
    ctx.ellipse(32 + Math.cos(a) * 11, 36 + Math.sin(a) * 11, 10, 7, a, 0, TAU);
    ctx.fill();
  }
  ctx.fillStyle = petalDark;
  ctx.globalAlpha = 0.35;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU + 0.2;
    ctx.beginPath();
    ctx.ellipse(32 + Math.cos(a) * 15, 36 + Math.sin(a) * 15, 4, 3, a, 0, TAU);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = center;
  ctx.beginPath();
  ctx.arc(32, 36, 6.5, 0, TAU);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.45)';
  ctx.beginPath();
  ctx.arc(30, 34, 2.4, 0, TAU);
  ctx.fill();
  return toTexture(c, { aniso, repeat: false, wrapS: THREE.ClampToEdgeWrapping, wrapT: THREE.ClampToEdgeWrapping });
}

function makeGlow(aniso) {
  const S = 64;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.25, 'rgba(255,240,200,0.9)');
  g.addColorStop(0.6, 'rgba(255,220,140,0.3)');
  g.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  return toTexture(c, { aniso, repeat: false, wrapS: THREE.ClampToEdgeWrapping, wrapT: THREE.ClampToEdgeWrapping });
}

export function makeLabelTexture({ title, subtitle = '', width = 512, height = 160, bg = '#2f5135', fg = '#f8efdc', accent = '#e9b554', radius = 28, border = '#e9b554', transparent = false }) {
  const c = makeCanvas(width, height);
  const ctx = c.getContext('2d');
  if (!transparent) {
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.roundRect(4, 4, width - 8, height - 8, radius);
    ctx.fill();
    ctx.strokeStyle = border;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(12, 12, width - 24, height - 24, radius - 8);
    ctx.stroke();
  }
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = fg;
  const hasSub = !!subtitle;
  const titleSize = hasSub ? height * 0.4 : height * 0.5;
  ctx.font = `600 ${titleSize}px "Fraunces Variable", Georgia, serif`;
  ctx.fillText(title, width / 2, hasSub ? height * 0.42 : height * 0.52);
  if (hasSub) {
    ctx.fillStyle = accent;
    ctx.font = `800 ${height * 0.16}px "Nunito Variable", system-ui, sans-serif`;
    ctx.fillText(subtitle.toUpperCase(), width / 2, height * 0.73);
  }
  return toTexture(c, { repeat: false, mip: false });
}

export function makeRipeTexture(crop) {
  const S = 128;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  // soft drop shadow
  ctx.fillStyle = 'rgba(20,35,24,0.24)';
  ctx.beginPath();
  ctx.ellipse(64, 118, 28, 6, 0, 0, TAU);
  ctx.fill();
  // badge
  ctx.fillStyle = '#fff8e8';
  ctx.strokeStyle = '#2f5135';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(64, 56, 44, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = 'rgba(233,181,84,0.8)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(64, 56, 35, 0, TAU);
  ctx.stroke();

  if (crop === 'wheat') {
    for (const [dx, rot] of [[-13, -0.32], [0, 0], [13, 0.32]]) {
      ctx.save();
      ctx.translate(64 + dx * 0.45, 86);
      ctx.rotate(rot);
      ctx.strokeStyle = '#b38032';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -36);
      ctx.stroke();
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = i % 2 ? '#f1c45e' : '#e7b247';
        ctx.strokeStyle = '#b38032';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(-6, -38 - i * 8, 6, 9, -0.5, 0, TAU);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(6, -41 - i * 8, 6, 9, 0.5, 0, TAU);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }
  } else if (crop === 'carrot') {
    ctx.save();
    ctx.translate(64, 62);
    // leaves
    ctx.strokeStyle = '#5e9245';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    for (const [a, len] of [[-0.5, 24], [0, 30], [0.5, 24]]) {
      ctx.beginPath();
      ctx.moveTo(0, 4);
      ctx.quadraticCurveTo(Math.sin(a) * len * 0.5, -len * 0.55, Math.sin(a) * len, -len);
      ctx.stroke();
    }
    // carrot body
    ctx.fillStyle = '#ef8b3a';
    ctx.strokeStyle = '#b05a22';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(-15, 2);
    ctx.quadraticCurveTo(-14, 16, 0, 36);
    ctx.quadraticCurveTo(14, 16, 15, 2);
    ctx.quadraticCurveTo(0, -5, -15, 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = 'rgba(160,75,25,0.6)';
    ctx.lineWidth = 2.4;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(-8 + i * 1.2, 8 + i * 7);
      ctx.lineTo(3 + i * 0.8, 7 + i * 7);
      ctx.stroke();
    }
    ctx.restore();
  } else {
    // pumpkin
    ctx.fillStyle = '#eb8b3c';
    ctx.strokeStyle = '#a9541e';
    ctx.lineWidth = 3.5;
    for (const [x, rx, ry] of [[-17, 14, 21], [17, 14, 21], [0, 15, 24]]) {
      ctx.beginPath();
      ctx.ellipse(64 + x, 62, rx, ry, 0, 0, TAU);
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillStyle = '#f5a553';
    ctx.beginPath();
    ctx.ellipse(64, 60, 8, 21, 0, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#4e7a3d';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(64, 42);
    ctx.quadraticCurveTo(65, 31, 73, 29);
    ctx.stroke();
  }
  return toTexture(c, { repeat: false, mip: false });
}

export function makeSignTexture(lines, opts = {}) {
  const { width = 512, height = 144, bg = '#2d4a33', fg = '#f8efdc', accent = '#e9b554', border = '#e9b554' } = opts;
  const c = makeCanvas(width, height);
  const ctx = c.getContext('2d');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.roundRect(3, 3, width - 6, height - 6, 22);
  ctx.fill();
  ctx.strokeStyle = border;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(12, 12, width - 24, height - 24, 15);
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = fg;
  ctx.font = `600 ${height * 0.46}px "Fraunces Variable", Georgia, serif`;
  ctx.fillText(lines[0], width / 2, lines[1] ? height * 0.42 : height * 0.52);
  if (lines[1]) {
    ctx.fillStyle = accent;
    ctx.font = `800 ${height * 0.17}px "Nunito Variable", system-ui, sans-serif`;
    ctx.fillText(lines[1].toUpperCase(), width / 2, height * 0.74);
  }
  return toTexture(c, { repeat: false, mip: false });
}

export function makeGateSignTexture() {
  const width = 640, height = 190;
  const c = makeCanvas(width, height);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f6ecd8';
  ctx.beginPath();
  ctx.roundRect(6, 6, width - 12, height - 12, 34);
  ctx.fill();
  ctx.strokeStyle = '#2f5135';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.roundRect(14, 14, width - 28, height - 28, 28);
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#2f5135';
  ctx.font = '600 92px "Fraunces Variable", Georgia, serif';
  ctx.fillText('ReFarm', width / 2, 100);
  ctx.fillStyle = '#b18036';
  ctx.font = '800 24px "Nunito Variable", system-ui, sans-serif';
  ctx.fillText('GROWN WITH CARE', width / 2, 154);
  // little leaves
  ctx.fillStyle = '#6f9852';
  for (const sx of [-1, 1]) {
    ctx.save();
    ctx.translate(width / 2 + sx * 185, 72);
    ctx.rotate(sx * 0.55);
    ctx.beginPath();
    ctx.ellipse(0, 0, 24, 11, 0, 0, TAU);
    ctx.fill();
    ctx.restore();
  }
  return toTexture(c, { repeat: false, mip: false });
}

export function buildTextures(renderer) {
  const aniso = Math.min(4, renderer.capabilities.getMaxAnisotropy?.() || 1);
  const textures = {
    grass: makeGrass(aniso),
    path: makePath(aniso),
    soil: makeSoil(aniso),
    wood: makeWood(aniso),
    roof: makeRoof(aniso),
    stone: makeStone(aniso),
    brick: makeBrick(aniso),
    plaster: makePlaster(aniso),
    bark: makeBark(aniso),
    barkWhite: makeBarkWhite(aniso),
    awning: makeAwning(aniso),
    tuft: makeTuft(aniso),
    glow: makeGlow(aniso),
    flowerWhite: makeFlower('#fffdf4', '#e8e1cf', '#f0bf3f', aniso),
    flowerYellow: makeFlower('#f5cd4f', '#dba73c', '#b87a2a', aniso),
    flowerPink: makeFlower('#f3a6b8', '#da7f98', '#f2c84a', aniso),
    flowerLilac: makeFlower('#b9a4e3', '#927cc5', '#f2cc58', aniso),
  };
  return textures;
}
