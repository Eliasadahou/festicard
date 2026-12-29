import type { DecorId, PaintCtx } from '../types';
import {
  bauble,
  firBranch,
  glow,
  hexToRgb,
  linearGradient,
  mix,
  quadPoint,
  rgba,
  snowflake,
  sparkle,
} from './draw';
import { between, pick, rngFor } from './rng';

/** Couches : "back" derrière la photo, "overlay" juste après, "front" devant (avant le texte). */
export const DECOR_LAYER: Record<DecorId, 'back' | 'overlay' | 'front'> = {
  bokeh: 'back',
  stars: 'back',
  particles: 'back',
  fireworks: 'back',
  snow: 'overlay',
  flakes: 'overlay',
  confetti: 'overlay',
  branches: 'front',
  baubles: 'front',
  lights: 'front',
};

export const DECOR_LABELS: Record<DecorId, string> = {
  snow: 'Neige',
  flakes: 'Flocons',
  stars: 'Étoiles',
  lights: 'Lumières',
  particles: 'Particules',
  branches: 'Branches de sapin',
  baubles: 'Boules de Noël',
  confetti: 'Confettis',
  fireworks: "Feux d'artifice",
  bokeh: 'Bokeh festif',
};

export function ornamentColors(c: PaintCtx): string[] {
  return c.p.ornaments && c.p.ornaments.length > 0 ? c.p.ornaments : [c.p.accent, c.p.accent2, mix(c.p.accent, '#ffffff', 0.5)];
}

export function drawDecor(c: PaintCtx, id: DecorId): void {
  const { ctx } = c;
  ctx.save();
  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;
  switch (id) {
    case 'snow':
      snow(c);
      break;
    case 'flakes':
      flakes(c);
      break;
    case 'stars':
      stars(c);
      break;
    case 'lights':
      lights(c);
      break;
    case 'particles':
      particles(c);
      break;
    case 'branches':
      branches(c);
      break;
    case 'baubles':
      baubles(c);
      break;
    case 'confetti':
      confetti(c);
      break;
    case 'fireworks':
      fireworks(c);
      break;
    case 'bokeh':
      bokeh(c);
      break;
  }
  ctx.restore();
}

/** Zones à garder dégagées (photo et bloc de texte) pour que les décorations ne gênent pas la lecture. */
function isFree(c: PaintCtx, x: number, y: number, pad = 0): boolean {
  const ph = c.layout.photo;
  if (x > ph.x - pad && x < ph.x + ph.w + pad && y > ph.y - pad && y < ph.y + ph.h + pad) return false;
  const t = c.layout.text;
  const left = t.align === 'left' ? t.x : t.align === 'right' ? t.x - t.maxW : t.x - t.maxW / 2;
  if (x > left - pad && x < left + t.maxW + pad && y > t.top - pad && y < t.bottom + pad) return false;
  const ts = c.layout.titleSlot;
  if (ts && x > ts.x - pad && x < ts.x + ts.w + pad && y > ts.y - pad && y < ts.y + ts.h + pad) return false;
  return true;
}

/** Tire un point libre (jusqu'à 8 essais), sinon null. */
function freePoint(c: PaintCtx, r: () => number, pad: number): [number, number] | null {
  for (let i = 0; i < 8; i++) {
    const x = r() * c.w;
    const y = r() * c.h;
    if (isFree(c, x, y, pad)) return [x, y];
  }
  return null;
}

export function isLight(c: PaintCtx): boolean {
  const [r, g, b] = hexToRgb(c.p.bg[1]);
  return (r * 299 + g * 587 + b * 114) / 1000 > 150;
}

function snow(c: PaintCtx): void {
  const { ctx, w, h } = c;
  const r = rngFor(c.tpl.id, 'snow');
  const light = isLight(c);
  const col = light ? '#ffffff' : '#ffffff';
  for (let i = 0; i < 70; i++) {
    const x = r() * w;
    const y = r() * h;
    const s = between(r, 2, 7.5);
    const a = between(r, 0.35, 0.9);
    if (!isFree(c, x, y, 0) && r() > 0.25) continue;
    if (light) {
      ctx.fillStyle = rgba('#9fb4cc', a * 0.55);
      ctx.beginPath();
      ctx.arc(x, y, s + 1, 0, Math.PI * 2);
      ctx.fill();
    }
    glow(ctx, x, y, s * 2.2, col, a * 0.55);
    ctx.fillStyle = rgba(col, a);
    ctx.beginPath();
    ctx.arc(x, y, s, 0, Math.PI * 2);
    ctx.fill();
  }
}

function flakes(c: PaintCtx): void {
  const { ctx } = c;
  const r = rngFor(c.tpl.id, 'flakes');
  const light = isLight(c);
  for (let i = 0; i < 12; i++) {
    const s = between(r, 16, 42);
    const pt = freePoint(c, r, s);
    if (!pt) continue;
    const [x, y] = pt;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(r() * Math.PI);
    snowflake(ctx, 0, 0, s, light ? '#7d97b8' : '#ffffff', 2.6, between(r, 0.4, 0.8));
    ctx.restore();
  }
}

function stars(c: PaintCtx): void {
  const { ctx, p } = c;
  const r = rngFor(c.tpl.id, 'stars');
  for (let i = 0; i < 46; i++) {
    const big = r() > 0.82;
    const s = big ? between(r, 14, 26) : between(r, 4, 11);
    const pt = freePoint(c, r, s + 6);
    if (!pt) continue;
    const [x, y] = pt;
    const col = r() > 0.5 ? p.accent2 : '#ffffff';
    if (big) glow(ctx, x, y, s * 2.4, col, 0.45);
    sparkle(ctx, x, y, s, col, between(r, 0.5, 1));
  }
}

function particles(c: PaintCtx): void {
  const { ctx, p } = c;
  const r = rngFor(c.tpl.id, 'particles');
  for (let i = 0; i < 80; i++) {
    const s = between(r, 1.6, 5.5);
    const pt = freePoint(c, r, 4);
    if (!pt) continue;
    const [x, y] = pt;
    const col = r() > 0.4 ? p.accent2 : p.accent;
    glow(ctx, x, y, s * 3, col, between(r, 0.25, 0.6));
    ctx.fillStyle = rgba(col, between(r, 0.5, 0.95));
    ctx.beginPath();
    ctx.arc(x, y, s, 0, Math.PI * 2);
    ctx.fill();
  }
}

function branches(c: PaintCtx): void {
  const { ctx, w, h, p } = c;
  const r = rngFor(c.tpl.id, 'branches');
  const col = p.branch ?? '#1f5a3a';
  const berry = '#c8283f';
  const len = Math.min(w, h) * 0.4;
  ctx.save();
  ctx.globalAlpha = 0.96;
  firBranch(ctx, -30, h * 0.03, len, 0.5, col, r, berry);
  firBranch(ctx, -30, h * 0.07, len * 0.7, 0.95, mix(col, '#000000', 0.12), r);
  firBranch(ctx, w + 30, h * 0.03, len, Math.PI - 0.5, col, r, berry);
  firBranch(ctx, w + 30, h * 0.07, len * 0.7, Math.PI - 0.95, mix(col, '#000000', 0.12), r);
  firBranch(ctx, -30, h * 0.99, len * 0.62, -0.55, col, r);
  firBranch(ctx, w + 30, h * 0.99, len * 0.62, Math.PI + 0.55, col, r, berry);
  ctx.restore();
}

function baubles(c: PaintCtx): void {
  const { ctx, w, h } = c;
  const r = rngFor(c.tpl.id, 'baubles');
  const cols = ornamentColors(c);
  const spots = [0.1, 0.2, 0.31, 0.69, 0.8, 0.9];
  spots.forEach((fx, i) => {
    const x = fx * w + between(r, -10, 10);
    const drop = h * between(r, 0.035, 0.11) + (i % 2) * h * 0.03;
    const rad = between(r, 24, 38) * Math.min(1.3, h / 1350);
    ctx.strokeStyle = rgba('#e8d9a8', 0.75);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, -4);
    ctx.lineTo(x, drop);
    ctx.stroke();
    bauble(ctx, x, drop + rad + rad * 0.3, rad, cols[i % cols.length]);
  });
}

function lights(c: PaintCtx): void {
  const { ctx, w, h } = c;
  const cols = ornamentColors(c);
  const swags = 3;
  const baseY = h * 0.028;
  const sag = h * 0.045;
  let n = 0;
  ctx.strokeStyle = rgba('#10130f', 0.75);
  ctx.lineWidth = 3;
  for (let s = 0; s < swags; s++) {
    const x0 = (s / swags) * w;
    const x1 = ((s + 1) / swags) * w;
    ctx.beginPath();
    ctx.moveTo(x0, baseY);
    ctx.quadraticCurveTo((x0 + x1) / 2, baseY + sag * 2, x1, baseY);
    ctx.stroke();
    const count = 7;
    for (let i = 1; i <= count; i++) {
      const [px, py] = quadPoint(x0, baseY, (x0 + x1) / 2, baseY + sag * 2, x1, baseY, i / (count + 1));
      const col = cols[n++ % cols.length];
      glow(ctx, px, py + 22, 46, col, 0.55);
      ctx.fillStyle = mix(col, '#000000', 0.45);
      ctx.fillRect(px - 5, py - 2, 10, 10);
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.ellipse(px, py + 20, 9, 14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.6)';
      ctx.beginPath();
      ctx.ellipse(px - 3, py + 15, 2.6, 5, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function confetti(c: PaintCtx): void {
  const { ctx, p } = c;
  const r = rngFor(c.tpl.id, 'confetti');
  const cols = [...ornamentColors(c), p.accent, p.accent2, p.text];
  for (let i = 0; i < 120; i++) {
    const pt = freePoint(c, r, 18);
    if (!pt) continue;
    const [x, y] = pt;
    const col = pick(r, cols);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(r() * Math.PI * 2);
    ctx.fillStyle = rgba(col, between(r, 0.7, 1));
    if (r() > 0.7) {
      ctx.beginPath();
      ctx.arc(0, 0, between(r, 4, 8), 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillRect(-between(r, 4, 9), -between(r, 8, 16), between(r, 8, 18), between(r, 14, 30));
    }
    ctx.restore();
  }
}

function fireworks(c: PaintCtx): void {
  const { ctx, w, h, p } = c;
  const r = rngFor(c.tpl.id, 'fireworks');
  const count = c.tpl.fireworks ?? 3;
  const cols = [p.accent, p.accent2, '#ffffff', ...ornamentColors(c)];
  const k = Math.max(1, h / 1350);
  const spots: [number, number][] = [
    [0.2, 0.16],
    [0.82, 0.12],
    [0.5, 0.05],
    [0.08, 0.42],
    [0.93, 0.4],
    [0.3, 0.46],
  ];
  for (let b = 0; b < count; b++) {
    const [fx, fy] = spots[b % spots.length];
    const cx = fx * w;
    const cy = fy * h;
    const col = cols[b % cols.length];
    const reach = between(r, 120, 190) * k;
    const rays = 30;
    glow(ctx, cx, cy, reach * 1.3, col, 0.28);
    for (let i = 0; i < rays; i++) {
      const a = (i / rays) * Math.PI * 2 + between(r, -0.05, 0.05);
      const len = reach * between(r, 0.72, 1);
      const x1 = cx + Math.cos(a) * len;
      const y1 = cy + Math.sin(a) * len;
      ctx.strokeStyle = linearGradient(ctx, cx + Math.cos(a) * len * 0.3, cy + Math.sin(a) * len * 0.3, x1, y1, [
        [0, rgba(col, 0)],
        [1, rgba(col, 0.9)],
      ]);
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * len * 0.3, cy + Math.sin(a) * len * 0.3);
      ctx.lineTo(x1, y1);
      ctx.stroke();
      glow(ctx, x1, y1, 16, col, 0.7);
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(x1, y1, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
    sparkle(ctx, cx, cy, 20, '#ffffff', 0.9);
  }
}

function bokeh(c: PaintCtx): void {
  const { ctx, w, h, p } = c;
  const r = rngFor(c.tpl.id, 'bokeh');
  for (let i = 0; i < 16; i++) {
    const x = r() * w;
    const y = r() * h;
    const rad = between(r, 40, 120) * Math.min(1.3, h / 1350);
    const col = r() > 0.5 ? p.accent2 : p.accent;
    const g = ctx.createRadialGradient(x, y, rad * 0.2, x, y, rad);
    g.addColorStop(0, rgba(col, 0.06));
    g.addColorStop(0.85, rgba(col, between(r, 0.12, 0.26)));
    g.addColorStop(1, rgba(col, 0));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();
  }
}
