/**
 * Generate realistic-looking textures for poker chip, balls, and dice using canvas.
 * No external image dependencies or CORS.
 */

import * as THREE from 'three';

const TEX_SIZE = 512;

/** Real clay-style chip colors by value (face + edge). */
export const CHIP_COLORS: Record<number, string> = {
  1: '#e5e7eb',
  5: '#b91c1c',
  10: '#15803d',
  20: '#6b21a8',
  25: '#1e40af',
  100: '#292524',
  500: '#9a3412',
};

/** VOLT-brand chip: dark purple outer, gold ring, lightning bolt center. */
export function createPokerChipTexture(_denomination?: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = TEX_SIZE;
  canvas.height = TEX_SIZE;
  const ctx = canvas.getContext('2d')!;
  const r = TEX_SIZE / 2;

  // 1) Outer ring – dark purple (electric-purple / navy)
  ctx.fillStyle = '#1e1b4b';
  ctx.beginPath();
  ctx.arc(r, r, r - 2, 0, Math.PI * 2);
  ctx.fill();

  // 2) Gold trim line (lightning-gold)
  ctx.strokeStyle = '#FDE68A';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(r, r, r - 22, 0, Math.PI * 2);
  ctx.stroke();

  // 3) Inner band – slightly lighter purple
  ctx.fillStyle = '#312e81';
  ctx.beginPath();
  ctx.arc(r, r, r - 32, 0, Math.PI * 2);
  ctx.fill();

  // 4) Small gold dots on the band (casino chip style)
  const dotR = r - 52;
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    const x = r + Math.cos(a) * dotR;
    const y = r + Math.sin(a) * dotR;
    ctx.fillStyle = '#FDE68A';
    ctx.beginPath();
    ctx.arc(x, y, 6, 0, Math.PI * 2);
    ctx.fill();
  }

  // 5) Inner gold trim
  ctx.strokeStyle = '#FDE68A';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(r, r, r * 0.52, 0, Math.PI * 2);
  ctx.stroke();

  // 6) Center inlay – dark for contrast
  ctx.fillStyle = '#1e1b4b';
  ctx.beginPath();
  ctx.arc(r, r, r * 0.48, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#4c1d95';
  ctx.lineWidth = 2;
  ctx.stroke();

  // 7) Lightning bolt in center (VOLT branding) – Zap-style path
  const boltScale = (r * 0.48) / 55;
  ctx.save();
  ctx.translate(r, r);
  ctx.scale(boltScale, boltScale);
  ctx.fillStyle = '#FDE68A';
  ctx.beginPath();
  ctx.moveTo(12, -50);
  ctx.lineTo(-38, 2);
  ctx.lineTo(12, 2);
  ctx.lineTo(-38, 52);
  ctx.lineTo(28, 18);
  ctx.lineTo(-22, 18);
  ctx.lineTo(42, -50);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

/** Soccer ball: white hexagons + black pentagons (simplified classic pattern) */
export function createSoccerBallTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = TEX_SIZE;
  canvas.height = TEX_SIZE;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, TEX_SIZE, TEX_SIZE);

  const drawPentagon = (cx: number, cy: number, size: number, fill: string) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const a = (i * Math.PI * 2) / 5 - Math.PI / 2;
      const x = cx + Math.cos(a) * size;
      const y = cy + Math.sin(a) * size;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = fill === '#000000' ? '#333' : '#ddd';
    ctx.lineWidth = 2;
    ctx.stroke();
  };

  // Simplified soccer pattern: black pentagons in a grid that wraps
  const step = TEX_SIZE / 4;
  for (let row = 0; row <= 4; row++) {
    for (let col = 0; col <= 4; col++) {
      const cx = col * step + (row % 2) * (step / 2);
      const cy = row * step;
      if (cx < TEX_SIZE + 20 && cy < TEX_SIZE + 20) {
        drawPentagon(cx, cy, step * 0.4, '#000000');
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

/** Basketball: orange with black curved seam lines */
export function createBasketballTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = TEX_SIZE;
  canvas.height = TEX_SIZE;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#e8792a';
  ctx.fillRect(0, 0, TEX_SIZE, TEX_SIZE);

  ctx.strokeStyle = '#1a1a1a';
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Two curved bands (basketball seam)
  const cx = TEX_SIZE / 2;
  const cy = TEX_SIZE / 2;
  ctx.beginPath();
  ctx.ellipse(cx, cy, TEX_SIZE * 0.48, TEX_SIZE * 0.35, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(cx, cy, TEX_SIZE * 0.35, TEX_SIZE * 0.48, Math.PI / 2, 0, Math.PI * 2);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

/** Tennis ball: fluorescent yellow-green with white curved seam */
export function createTennisBallTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = TEX_SIZE;
  canvas.height = TEX_SIZE;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#c6e00e';
  ctx.fillRect(0, 0, TEX_SIZE, TEX_SIZE);

  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 18;
  ctx.lineCap = 'round';
  const cx = TEX_SIZE / 2;
  const cy = TEX_SIZE / 2;
  ctx.beginPath();
  ctx.ellipse(cx, cy, TEX_SIZE * 0.45, TEX_SIZE * 0.38, 0, 0, Math.PI * 2);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

/** Single dice face texture (1–6 pips). Used with material array for correct per-face mapping. */
export function createDiceFaceTexture(face: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = TEX_SIZE;
  canvas.height = TEX_SIZE;
  const ctx = canvas.getContext('2d')!;
  const cell = TEX_SIZE;
  const r = cell * 0.12;

  ctx.fillStyle = '#f0f0f0';
  ctx.fillRect(0, 0, cell, cell);
  ctx.strokeStyle = '#d0d0d0';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, cell - 2, cell - 2);

  const pip = (x: number, y: number) => {
    ctx.fillStyle = '#1a1a1a';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  };

  const c = cell / 2;
  const q = cell / 4;
  const t = (3 * cell) / 4;

  switch (face) {
    case 1:
      pip(c, c);
      break;
    case 2:
      pip(q, q);
      pip(t, t);
      break;
    case 3:
      pip(q, q);
      pip(c, c);
      pip(t, t);
      break;
    case 4:
      pip(q, q);
      pip(t, q);
      pip(q, t);
      pip(t, t);
      break;
    case 5:
      pip(q, q);
      pip(t, q);
      pip(c, c);
      pip(q, t);
      pip(t, t);
      break;
    case 6:
      pip(q, q);
      pip(t, q);
      pip(q, c);
      pip(t, c);
      pip(q, t);
      pip(t, t);
      break;
    default:
      pip(c, c);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

/** Dice: white faces with black pips (1–6). Returns array of 6 textures for +x, -x, +y, -y, +z, -z (faces 1,6,2,5,3,4). */
export function createDiceTextures(): THREE.CanvasTexture[] {
  return [1, 6, 2, 5, 3, 4].map((face) => createDiceFaceTexture(face));
}

/** Chip rim: classic alternating stripes so it reads as chip edge, not a single ring. */
export function createChipEdgeTexture(_denomination?: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  const w = 64;
  const h = 256;
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  const stripeH = 12;
  for (let y = 0; y < h; y += stripeH) {
    ctx.fillStyle = (y / stripeH) % 2 === 0 ? '#1e1b4b' : '#FDE68A';
    ctx.fillRect(0, y, w, stripeH);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}
