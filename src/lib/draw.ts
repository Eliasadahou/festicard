import type { Palette, Rect } from '../types';
import type { Rng } from './rng';
import { between } from './rng';

type Ctx = CanvasRenderingContext2D;

/* ---------- Couleurs ---------- */

export function hexToRgb(hex: string): [number, number, number] {
  let h = hex.replace('#', '');
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  const n = parseInt(h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function rgba(hex: string, a: number): string {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r},${g},${b},${a})`;
}

export function mix(a: string, b: string, t: number): string {
  const [r1, g1, b1] = hexToRgb(a);
  const [r2, g2, b2] = hexToRgb(b);
  const f = (x: number, y: number) => Math.round(x + (y - x) * t).toString(16).padStart(2, '0');
  return `#${f(r1, r2)}${f(g1, g2)}${f(b1, b2)}`;
}

export function linearGradient(
  ctx: Ctx,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  stops: [number, string][],
): CanvasGradient {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  stops.forEach(([o, c]) => g.addColorStop(o, c));
  return g;
}

/* ---------- Fonds ---------- */

export function radialBg(ctx: Ctx, w: number, h: number, p: Palette, cx = 0.5, cy = 0.4): void {
  const r = Math.hypot(Math.max(cx, 1 - cx) * w, Math.max(cy, 1 - cy) * h);
  const g = ctx.createRadialGradient(cx * w, cy * h, 0, cx * w, cy * h, r);
  g.addColorStop(0, p.bg[0]);
  g.addColorStop(0.55, p.bg[1]);
  g.addColorStop(1, p.bg[2]);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

export function verticalBg(ctx: Ctx, w: number, h: number, p: Palette): void {
  ctx.fillStyle = linearGradient(ctx, 0, 0, 0, h, [
    [0, p.bg[0]],
    [0.55, p.bg[1]],
    [1, p.bg[2]],
  ]);
  ctx.fillRect(0, 0, w, h);
}

export function vignette(ctx: Ctx, w: number, h: number, strength = 0.35): void {
  const g = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.hypot(w, h) / 2);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, `rgba(0,0,0,${strength})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

export function glow(ctx: Ctx, x: number, y: number, r: number, color: string, alpha = 1): void {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, rgba(color, alpha));
  g.addColorStop(0.4, rgba(color, alpha * 0.35));
  g.addColorStop(1, rgba(color, 0));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

/* ---------- Formes ---------- */

export function roundRectSub(ctx: Ctx, x: number, y: number, w: number, h: number, r: number): void {
  const rr = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.moveTo(x + rr, y);
  ctx.lineTo(x + w - rr, y);
  ctx.arcTo(x + w, y, x + w, y + rr, rr);
  ctx.lineTo(x + w, y + h - rr);
  ctx.arcTo(x + w, y + h, x + w - rr, y + h, rr);
  ctx.lineTo(x + rr, y + h);
  ctx.arcTo(x, y + h, x, y + h - rr, rr);
  ctx.lineTo(x, y + rr);
  ctx.arcTo(x, y, x + rr, y, rr);
  ctx.closePath();
}

export function roundRect(ctx: Ctx, x: number, y: number, w: number, h: number, r: number): void {
  ctx.beginPath();
  roundRectSub(ctx, x, y, w, h, r);
}

export function heartSub(ctx: Ctx, x: number, y: number, w: number, h: number): void {
  const X = (u: number) => x + u * w;
  const Y = (v: number) => y + v * h;
  ctx.moveTo(X(0.5), Y(0.26));
  ctx.bezierCurveTo(X(0.5), Y(0.26), X(0.42), Y(0), X(0.24), Y(0));
  ctx.bezierCurveTo(X(-0.02), Y(0), X(-0.06), Y(0.5), X(0.5), Y(1));
  ctx.bezierCurveTo(X(1.06), Y(0.5), X(1.02), Y(0), X(0.76), Y(0));
  ctx.bezierCurveTo(X(0.58), Y(0), X(0.5), Y(0.26), X(0.5), Y(0.26));
  ctx.closePath();
}

export function octagonSub(ctx: Ctx, x: number, y: number, w: number, h: number, cut = 0.16): void {
  const c = Math.min(w, h) * cut;
  ctx.moveTo(x + c, y);
  ctx.lineTo(x + w - c, y);
  ctx.lineTo(x + w, y + c);
  ctx.lineTo(x + w, y + h - c);
  ctx.lineTo(x + w - c, y + h);
  ctx.lineTo(x + c, y + h);
  ctx.lineTo(x, y + h - c);
  ctx.lineTo(x, y + c);
  ctx.closePath();
}

export function starPath(ctx: Ctx, cx: number, cy: number, spikes: number, outer: number, inner: number, rot = -Math.PI / 2): void {
  ctx.beginPath();
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = rot + (i * Math.PI) / spikes;
    const px = cx + Math.cos(a) * r;
    const py = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

/** Étincelle à quatre branches aux flancs concaves. */
export function sparkle(ctx: Ctx, cx: number, cy: number, r: number, color: string, alpha = 1): void {
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(cx, cy - r);
  ctx.quadraticCurveTo(cx + r * 0.12, cy - r * 0.12, cx + r, cy);
  ctx.quadraticCurveTo(cx + r * 0.12, cy + r * 0.12, cx, cy + r);
  ctx.quadraticCurveTo(cx - r * 0.12, cy + r * 0.12, cx - r, cy);
  ctx.quadraticCurveTo(cx - r * 0.12, cy - r * 0.12, cx, cy - r);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function diamond(ctx: Ctx, cx: number, cy: number, r: number): void {
  ctx.beginPath();
  ctx.moveTo(cx, cy - r);
  ctx.lineTo(cx + r, cy);
  ctx.lineTo(cx, cy + r);
  ctx.lineTo(cx - r, cy);
  ctx.closePath();
}

export function heart(ctx: Ctx, cx: number, cy: number, size: number): void {
  ctx.beginPath();
  heartSub(ctx, cx - size / 2, cy - size / 2, size, size * 0.92);
}

export function snowflake(ctx: Ctx, cx: number, cy: number, r: number, color: string, lw = 3, alpha = 1): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = color;
  ctx.globalAlpha *= alpha;
  ctx.lineWidth = lw;
  ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI) / 3);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -r);
    ctx.moveTo(0, -r * 0.55);
    ctx.lineTo(r * 0.25, -r * 0.78);
    ctx.moveTo(0, -r * 0.55);
    ctx.lineTo(-r * 0.25, -r * 0.78);
    ctx.moveTo(0, -r * 0.3);
    ctx.lineTo(r * 0.16, -r * 0.44);
    ctx.moveTo(0, -r * 0.3);
    ctx.lineTo(-r * 0.16, -r * 0.44);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

/** Boule de Noël suspendue (le fil est dessiné par l'appelant). */
export function bauble(ctx: Ctx, x: number, y: number, r: number, color: string): void {
  const capW = r * 0.55;
  const capH = r * 0.3;
  ctx.fillStyle = linearGradient(ctx, x - capW, y - r - capH, x + capW, y - r, [
    [0, '#f7e6b8'],
    [0.5, '#c9a45a'],
    [1, '#8f6f2e'],
  ]);
  roundRect(ctx, x - capW / 2, y - r - capH * 0.75, capW, capH, 3);
  ctx.fill();

  const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r * 1.05);
  g.addColorStop(0, mix(color, '#ffffff', 0.65));
  g.addColorStop(0.35, color);
  g.addColorStop(1, mix(color, '#000000', 0.55));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.beginPath();
  ctx.ellipse(x - r * 0.38, y - r * 0.42, r * 0.16, r * 0.1, -0.7, 0, Math.PI * 2);
  ctx.fill();
}

/** Silhouette de sapin à étages. */
export function firTree(ctx: Ctx, cx: number, baseY: number, w: number, h: number, tiers = 4): void {
  const trunk = h * 0.08;
  const body = h - trunk;
  const top = baseY - h;
  const tierH = body * 0.46;
  const step = tiers > 1 ? (body - tierH) / (tiers - 1) : 0;
  ctx.beginPath();
  for (let i = 0; i < tiers; i++) {
    const tierW = w * (tiers > 1 ? 0.46 + 0.54 * (i / (tiers - 1)) : 1);
    const ty = top + step * i;
    ctx.moveTo(cx, ty);
    ctx.lineTo(cx + tierW / 2, ty + tierH);
    ctx.lineTo(cx - tierW / 2, ty + tierH);
    ctx.closePath();
  }
  ctx.rect(cx - w * 0.04, baseY - trunk, w * 0.08, trunk);
  ctx.fill();
}

/** Branche de sapin : tige + aiguilles, avec baies optionnelles. */
export function firBranch(ctx: Ctx, x: number, y: number, len: number, angle: number, color: string, rng: Rng, berries?: string): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.lineCap = 'round';

  const passes: [string, number, number][] = [
    [mix(color, '#000000', 0.35), 5.5, 1],
    [color, 4, 1],
    [mix(color, '#ffffff', 0.2), 2.2, 0.85],
  ];
  for (const [col, lw, scale] of passes) {
    ctx.strokeStyle = col;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(len, 0);
    ctx.stroke();
    const step = len / 26;
    for (let i = 1; i <= 26; i++) {
      const t = i / 26;
      const px = i * step;
      const nl = len * 0.26 * (1 - t * 0.65) * scale;
      ctx.beginPath();
      for (const side of [-1, 1]) {
        const jitter = between(rng, -0.12, 0.12);
        const a = side * (0.95 + jitter);
        ctx.moveTo(px, 0);
        ctx.lineTo(px + Math.cos(a) * nl * 0.55, Math.sin(a) * nl);
        ctx.moveTo(px, 0);
        ctx.lineTo(px + Math.cos(a * 0.55) * nl * 0.9, Math.sin(a * 0.55) * nl * 0.7);
      }
      ctx.stroke();
    }
  }
  if (berries) {
    ctx.fillStyle = berries;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(len * (0.25 + i * 0.12), between(rng, -14, 14), 8, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

/** Texte à espacement de lettres manuel (ctx.letterSpacing n'est pas disponible partout). */
export function spacedText(ctx: Ctx, text: string, x: number, y: number, spacing: number, align: CanvasTextAlign = 'center'): void {
  const chars = Array.from(text);
  const widths = chars.map((c) => ctx.measureText(c).width);
  const total = widths.reduce((a, b) => a + b, 0) + spacing * Math.max(0, chars.length - 1);
  let cx = align === 'center' ? x - total / 2 : align === 'right' ? x - total : x;
  const prev = ctx.textAlign;
  ctx.textAlign = 'left';
  chars.forEach((c, i) => {
    ctx.fillText(c, cx, y);
    cx += widths[i] + spacing;
  });
  ctx.textAlign = prev;
}

export function measureSpaced(ctx: Ctx, text: string, spacing: number): number {
  const chars = Array.from(text);
  return chars.reduce((a, c) => a + ctx.measureText(c).width, 0) + spacing * Math.max(0, chars.length - 1);
}

/** Guirlande : renvoie les points le long d'une courbe quadratique. */
export function quadPoint(x0: number, y0: number, cx: number, cy: number, x1: number, y1: number, t: number): [number, number] {
  const u = 1 - t;
  return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1];
}

export function insetRect(r: Rect, d: number): Rect {
  return { x: r.x + d, y: r.y + d, w: r.w - 2 * d, h: r.h - 2 * d };
}
