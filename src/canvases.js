import * as THREE from 'three';
import { TAU, mulberry32, fbm, clamp } from './utils.js';

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function tex(c, { srgb = true, repeat = false } = {}) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  if (repeat) {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
  }
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}

export function makeShojiTexture() {
  const c = canvas(256, 256);
  const g = c.getContext('2d');
  const rng = mulberry32(91);
  g.fillStyle = '#d8cdb4';
  g.fillRect(0, 0, 256, 256);
  // paper fibres & stains
  for (let i = 0; i < 900; i++) {
    g.fillStyle = `rgba(${110 + rng() * 60},${100 + rng() * 50},${80 + rng() * 40},${rng() * 0.08})`;
    g.fillRect(rng() * 256, rng() * 256, 2 + rng() * 22, 1 + rng() * 2);
  }
  for (let i = 0; i < 8; i++) {
    const gr = g.createRadialGradient(rng() * 256, rng() * 256, 4, rng() * 256, rng() * 256, 80);
    gr.addColorStop(0, 'rgba(70,55,35,0.13)');
    gr.addColorStop(1, 'rgba(70,55,35,0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, 256, 256);
  }
  // kumiko lattice: 3 columns x 5 rows of panes, plus outer frame
  g.fillStyle = '#2b2119';
  for (let i = 0; i <= 3; i++) g.fillRect(i === 0 ? 0 : i * 85 - 3, 0, i === 0 || i === 3 ? 8 : 6, 256);
  for (let j = 0; j <= 5; j++) g.fillRect(0, j === 0 || j === 5 ? 0 : j * 51 - 3, 256, j === 0 || j === 5 ? 8 : 6);
  // delicate inner slats
  g.fillStyle = 'rgba(43,33,25,0.7)';
  for (let i = 1; i < 3; i++) for (let k = 1; k < 2; k++) g.fillRect(i * 85 - 1, 0, 2, 256);
  for (let j = 1; j < 5; j++) for (let k = 1; k < 2; k++) g.fillRect(0, j * 51 - 1, 256, 2);
  // muddy splash at the bottom
  const grad = g.createLinearGradient(0, 185, 0, 256);
  grad.addColorStop(0, 'rgba(30,22,14,0)');
  grad.addColorStop(1, 'rgba(30,22,14,0.55)');
  g.fillStyle = grad;
  g.fillRect(0, 185, 256, 71);
  return tex(c, { srgb: true });
}

export function makeOfudaTexture(kanji) {
  const c = canvas(180, 420);
  const g = c.getContext('2d');
  const rng = mulberry32(kanji.charCodeAt(0) * 17 + 3);
  // aged washi
  const base = g.createLinearGradient(0, 0, 180, 420);
  base.addColorStop(0, '#e5d7b6');
  base.addColorStop(0.55, '#d8c8a2');
  base.addColorStop(1, '#c8b58b');
  g.fillStyle = base;
  g.fillRect(0, 0, 180, 420);
  for (let i = 0; i < 500; i++) {
    g.strokeStyle = `rgba(${90 + rng() * 60},${70 + rng() * 50},${45 + rng() * 30},${0.04 + rng() * 0.08})`;
    g.lineWidth = 0.6 + rng() * 1.1;
    const x = rng() * 180, y = rng() * 420;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rng() - 0.5) * 26, y + (rng() - 0.5) * 12); g.stroke();
  }
  for (const [sx, sy, r] of [[20, 30, 70], [165, 380, 90], [160, 40, 50]]) {
    const gr = g.createRadialGradient(sx, sy, 2, sx, sy, r);
    gr.addColorStop(0, 'rgba(78,52,24,0.28)');
    gr.addColorStop(1, 'rgba(78,52,24,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 180, 420);
  }
  // vermilion border
  g.strokeStyle = 'rgba(140,25,18,0.85)';
  g.lineWidth = 7;
  g.strokeRect(11, 11, 158, 398);
  g.strokeStyle = 'rgba(90,15,10,0.5)';
  g.lineWidth = 2;
  g.strokeRect(22, 22, 136, 376);
  // red seal circle
  g.strokeStyle = 'rgba(158,30,22,0.9)';
  g.lineWidth = 8;
  g.beginPath(); g.arc(90, 100, 52, 0, TAU); g.stroke();
  g.fillStyle = 'rgba(158,30,22,0.12)';
  g.fill();
  // brush kanji
  g.fillStyle = '#17120e';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '92px "Yuji Syuku", "Noto Serif JP", serif';
  g.fillText(kanji, 90, 214);
  g.font = '72px "Yuji Syuku", "Noto Serif JP", serif';
  g.fillStyle = 'rgba(20,15,11,0.9)';
  g.fillText(kanji, 90, 328);
  // seal stamp lower right
  g.fillStyle = 'rgba(160,28,20,0.88)';
  g.fillRect(118, 336, 34, 34);
  g.fillStyle = 'rgba(232,216,186,0.9)';
  g.font = '26px "Yuji Syuku", serif';
  g.fillText('封', 135, 355);
  const t = tex(c, { srgb: true });
  return t;
}

export function makeLanternPaperTexture() {
  const c = canvas(512, 256);
  const g = c.getContext('2d');
  const rng = mulberry32(55);
  const base = g.createLinearGradient(0, 0, 0, 256);
  base.addColorStop(0, '#d7b77c');
  base.addColorStop(0.5, '#f0d7a2');
  base.addColorStop(1, '#c79f66');
  g.fillStyle = base;
  g.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 700; i++) {
    g.strokeStyle = `rgba(${80 + rng() * 50},${50 + rng() * 40},${20 + rng() * 30},${rng() * 0.09})`;
    g.lineWidth = 1;
    const y = rng() * 256, x = rng() * 512;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + 20 + rng() * 40, y + (rng() - 0.5) * 3); g.stroke();
  }
  // bamboo ribs
  g.fillStyle = 'rgba(52,32,16,0.82)';
  for (let j = 0; j < 8; j++) g.fillRect(0, 14 + j * 32, 512, 3.5);
  // two visible faces of calligraphy
  for (const cx of [128, 384]) {
    g.strokeStyle = 'rgba(150,26,18,0.92)';
    g.lineWidth = 9;
    g.beginPath(); g.arc(cx, 128, 76, 0, TAU); g.stroke();
    g.fillStyle = '#18110b';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '112px "Yuji Syuku", serif';
    g.fillText('蛭', cx - 30, 108);
    g.fillText('子', cx + 34, 152);
    g.fillStyle = 'rgba(150,26,18,0.9)';
    g.fillRect(cx + 66, 166, 26, 26);
  }
  const t = tex(c, { srgb: true });
  t.wrapS = THREE.RepeatWrapping;
  return t;
}

export function makeGlowTexture() {
  const c = canvas(128, 128);
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)');
  gr.addColorStop(0.14, 'rgba(255,255,255,0.85)');
  gr.addColorStop(0.38, 'rgba(255,255,255,0.3)');
  gr.addColorStop(0.7, 'rgba(255,255,255,0.07)');
  gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr;
  g.fillRect(0, 0, 128, 128);
  return tex(c, { srgb: true });
}

export function makeFogTexture() {
  const c = canvas(256, 128);
  const g = c.getContext('2d');
  const rng = mulberry32(111);
  g.clearRect(0, 0, 256, 128);
  for (let i = 0; i < 16; i++) {
    const x = 50 + rng() * 156;
    const y = 44 + rng() * 44;
    const r = 28 + rng() * 46;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, 'rgba(255,255,255,0.22)');
    gr.addColorStop(0.5, 'rgba(255,255,255,0.09)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, 256, 128);
  }
  return tex(c, { srgb: true });
}

export function makeFoliageTexture() {
  const c = canvas(256, 256);
  const g = c.getContext('2d');
  const rng = mulberry32(404);
  g.clearRect(0, 0, 256, 256);
  const palette = ['#5e785b', '#4d674f', '#6e8867', '#415a47', '#7b9270', '#566f55', '#364c3c'];
  // twig structure
  g.strokeStyle = '#2a3328';
  g.lineCap = 'round';
  for (let i = 0; i < 8; i++) {
    g.lineWidth = 2 + rng() * 2;
    g.beginPath();
    const a = rng() * TAU;
    g.moveTo(128, 150);
    g.quadraticCurveTo(128 + Math.cos(a) * 60, 128 + Math.sin(a) * 60, 128 + Math.cos(a) * (80 + rng() * 30), 128 + Math.sin(a) * (80 + rng() * 30));
    g.stroke();
  }
  for (let i = 0; i < 440; i++) {
    const a = rng() * TAU;
    const rr = Math.pow(rng(), 0.62) * 112;
    const x = 128 + Math.cos(a) * rr;
    const y = 128 + Math.sin(a) * rr;
    if (rr > 96 && rng() < (rr - 96) / 26) continue;
    const len = 9 + rng() * 13;
    const wid = 4 + rng() * 6;
    g.save();
    g.translate(x, y);
    g.rotate(rng() * TAU);
    g.fillStyle = palette[Math.floor(rng() * palette.length)];
    g.globalAlpha = 0.82 + rng() * 0.18;
    g.beginPath();
    g.ellipse(0, 0, len, wid, 0, 0, TAU);
    g.fill();
    g.restore();
  }
  return tex(c, { srgb: true });
}

export function makeBambooLeafTexture() {
  const c = canvas(128, 128);
  const g = c.getContext('2d');
  const rng = mulberry32(808);
  g.clearRect(0, 0, 128, 128);
  const palette = ['#718f62', '#5f7c55', '#86a172', '#536e4d', '#94aa7c'];
  g.lineCap = 'round';
  for (let i = 0; i < 16; i++) {
    const x = 12 + rng() * 100;
    const y = 40 + rng() * 76;
    const ang = -Math.PI * 0.5 + (rng() - 0.5) * 1.9;
    const len = 26 + rng() * 26;
    g.save();
    g.translate(x, y);
    g.rotate(ang);
    g.fillStyle = palette[Math.floor(rng() * palette.length)];
    g.beginPath();
    g.moveTo(0, 0);
    g.quadraticCurveTo(len * 0.45, -5 - rng() * 3, len, 0);
    g.quadraticCurveTo(len * 0.45, 5 + rng() * 3, 0, 0);
    g.fill();
    g.restore();
  }
  return tex(c, { srgb: true });
}

export function makePlumeTexture() {
  const c = canvas(96, 256);
  const g = c.getContext('2d');
  const rng = mulberry32(212);
  g.clearRect(0, 0, 96, 256);
  g.lineCap = 'round';
  // central stem
  g.strokeStyle = 'rgba(150,135,98,0.9)';
  g.lineWidth = 2;
  g.beginPath(); g.moveTo(48, 252); g.quadraticCurveTo(50, 160, 46, 64); g.stroke();
  // feathery strands
  for (let i = 0; i < 72; i++) {
    const t = i / 72;
    const y0 = 230 - t * 188;
    const spread = Math.sin(Math.pow(t, 0.7) * Math.PI) * 34 + 4;
    const dir = i % 2 ? 1 : -1;
    const len = 22 + rng() * 36 + t * 12;
    g.strokeStyle = `rgba(${214 + rng() * 30},${200 + rng() * 26},${168 + rng() * 26},${0.5 + rng() * 0.42})`;
    g.lineWidth = 1.2 + rng() * 1.7;
    g.beginPath();
    g.moveTo(48, y0);
    g.quadraticCurveTo(48 + dir * spread * 0.6, y0 - len * 0.35, 48 + dir * (spread + 8 + rng() * 18), y0 - len * (0.72 + rng() * 0.3));
    g.stroke();
    // fine barbs
    g.lineWidth = 0.8;
    g.strokeStyle = 'rgba(236,226,200,0.42)';
    for (let k = 0; k < 3; k++) {
      const px = 48 + dir * (spread * (0.5 + k * 0.2)), py = y0 - len * (0.3 + k * 0.2);
      g.beginPath(); g.moveTo(px, py); g.lineTo(px + dir * (6 + rng() * 8), py - 7 - rng() * 8); g.stroke();
    }
  }
  return tex(c, { srgb: true });
}

export function makeFootprintTexture() {
  const c = canvas(128, 256);
  const g = c.getContext('2d');
  g.clearRect(0, 0, 128, 256);
  g.shadowColor = 'rgba(0,0,0,0.9)';
  g.shadowBlur = 9;
  g.fillStyle = 'rgba(8,7,5,0.9)';
  // sole
  g.beginPath();
  g.ellipse(64, 96, 34, 72, 0, 0, TAU);
  g.fill();
  // heel
  g.beginPath();
  g.ellipse(64, 208, 27, 34, 0, 0, TAU);
  g.fill();
  // arch cutout
  g.globalCompositeOperation = 'destination-out';
  g.shadowBlur = 0;
  g.beginPath();
  g.ellipse(36, 162, 12, 30, 0.25, 0, TAU);
  g.fill();
  g.globalCompositeOperation = 'source-over';
  // tread lines
  g.strokeStyle = 'rgba(0,0,0,0.55)';
  g.lineWidth = 3;
  for (let i = 0; i < 7; i++) {
    const y = 48 + i * 20;
    g.beginPath(); g.moveTo(38, y); g.lineTo(92, y + 4); g.stroke();
  }
  g.shadowBlur = 0;
  // wet darkening
  g.globalCompositeOperation = 'source-atop';
  g.fillStyle = 'rgba(20,16,10,0.5)';
  g.fillRect(0, 0, 128, 256);
  return tex(c, { srgb: true });
}

export function makePlaqueTexture() {
  const c = canvas(160, 240);
  const g = c.getContext('2d');
  g.fillStyle = '#0d0b09';
  g.fillRect(0, 0, 160, 240);
  g.strokeStyle = '#b59655';
  g.lineWidth = 8;
  g.strokeRect(8, 8, 144, 224);
  g.strokeStyle = 'rgba(181,150,85,0.45)';
  g.lineWidth = 2;
  g.strokeRect(20, 20, 120, 200);
  g.fillStyle = '#c7a760';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '58px "Yuji Syuku", serif';
  const chars = ['蛭', '子', '神', '社'];
  chars.forEach((ch, i) => g.fillText(ch, 80, 50 + i * 48));
  return tex(c, { srgb: true });
}

export function makeHirukoFaceTexture() {
  const c = canvas(256, 256);
  const g = c.getContext('2d');
  g.clearRect(0, 0, 256, 256);
  const rng = mulberry32(666);
  // veins
  for (let i = 0; i < 26; i++) {
    const sx = 40 + rng() * 176, sy = 60 + rng() * 130;
    g.strokeStyle = `rgba(40,52,66,${0.2 + rng() * 0.25})`;
    g.lineWidth = 1 + rng() * 1.6;
    g.beginPath(); g.moveTo(sx, sy);
    let x = sx, y = sy;
    for (let k = 0; k < 4; k++) { x += (rng() - 0.5) * 24; y += (rng() - 0.5) * 22; g.lineTo(x, y); }
    g.stroke();
  }
  // eyes: black hollows with wet highlight
  for (const side of [-1, 1]) {
    const ex = 128 + side * 43, ey = 110;
    const gr = g.createRadialGradient(ex, ey, 2, ex, ey, 33);
    gr.addColorStop(0, 'rgba(0,0,0,1)');
    gr.addColorStop(0.55, 'rgba(2,3,5,0.98)');
    gr.addColorStop(0.82, 'rgba(14,20,28,0.75)');
    gr.addColorStop(1, 'rgba(20,28,36,0)');
    g.fillStyle = gr;
    g.beginPath();
    g.ellipse(ex, ey, 27, 34, side * 0.12, 0, TAU);
    g.fill();
    // tear streaks
    const sg = g.createLinearGradient(0, ey + 14, 0, ey + 95);
    sg.addColorStop(0, 'rgba(0,0,0,0.82)');
    sg.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = sg;
    g.fillRect(ex - 6 + side * 3, ey + 12, 11, 86);
    g.fillRect(ex - 15 + side * 5, ey + 20, 6, 62);
    // faint glint
    g.fillStyle = 'rgba(185,208,224,0.7)';
    g.beginPath(); g.ellipse(ex - 6, ey - 7, 3.8, 5.2, 0.3, 0, TAU); g.fill();
  }
  // nose shadow
  g.fillStyle = 'rgba(15,20,26,0.5)';
  g.beginPath(); g.ellipse(128, 153, 7, 4, 0, 0, TAU); g.fill();
  // gaping mouth
  const mg = g.createRadialGradient(128, 202, 2, 128, 202, 52);
  mg.addColorStop(0, 'rgba(0,0,0,1)');
  mg.addColorStop(0.6, 'rgba(4,2,3,0.97)');
  mg.addColorStop(0.88, 'rgba(30,8,10,0.75)');
  mg.addColorStop(1, 'rgba(30,8,10,0)');
  g.fillStyle = mg;
  g.beginPath();
  g.ellipse(128, 200, 26, 37, 0, 0, TAU);
  g.fill();
  g.strokeStyle = 'rgba(70,18,20,0.65)';
  g.lineWidth = 3;
  g.beginPath(); g.ellipse(128, 200, 26, 37, 0, 0, TAU); g.stroke();
  // tiny teeth
  g.fillStyle = 'rgba(190,186,160,0.75)';
  for (let i = 0; i < 5; i++) {
    const tx = 108 + i * 10;
    g.beginPath(); g.moveTo(tx, 170 + (i % 2) * 2); g.lineTo(tx + 4, 181); g.lineTo(tx + 8, 170); g.fill();
  }
  // lower jaw streaks
  g.strokeStyle = 'rgba(0,0,0,0.4)';
  g.lineWidth = 2;
  for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(116 + i * 6, 238); g.lineTo(115 + i * 6, 252); g.stroke(); }
  return tex(c, { srgb: true });
}

export function makeWaterRippleNormal() {
  // A small tileable normal map used for pond sparkle, built from layered sines.
  const size = 128;
  const data = new Uint8Array(size * size * 4);
  const h = (x, y) => {
    const u = (x / size) * TAU, v = (y / size) * TAU;
    return Math.sin(u * 3 + v * 2) * 0.5 + Math.sin(u * 5 - v * 4 + 1.3) * 0.3 + Math.sin(u * 8 + v * 7 + 0.4) * 0.2;
  };
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = h((x + 1) % size, y) - h((x - 1 + size) % size, y);
      const dy = h(x, (y + 1) % size) - h(x, (y - 1 + size) % size);
      let nx = -dx * 1.6, ny = -dy * 1.6, nz = 1;
      const l = Math.hypot(nx, ny, nz); nx /= l; ny /= l; nz /= l;
      const i = (y * size + x) * 4;
      data[i] = (nx * 0.5 + 0.5) * 255;
      data[i + 1] = (ny * 0.5 + 0.5) * 255;
      data[i + 2] = (nz * 0.5 + 0.5) * 255;
      data[i + 3] = 255;
    }
  }
  const t = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.needsUpdate = true;
  return t;
}

export function makeJizoTexture() {
  const c = canvas(128, 256);
  const g = c.getContext('2d');
  const rng = mulberry32(77);
  g.fillStyle = '#777b75';
  g.fillRect(0, 0, 128, 256);
  for (let i = 0; i < 800; i++) {
    const v = 70 + rng() * 70;
    g.fillStyle = `rgba(${v},${v + 3},${v - 4},${0.1 + rng() * 0.2})`;
    g.fillRect(rng() * 128, rng() * 256, 1 + rng() * 5, 1 + rng() * 5);
  }
  const gr = g.createLinearGradient(0, 140, 0, 256);
  gr.addColorStop(0, 'rgba(38,62,38,0)');
  gr.addColorStop(1, 'rgba(38,62,38,0.75)');
  g.fillStyle = gr; g.fillRect(0, 140, 128, 116);
  return tex(c, { srgb: true });
}
