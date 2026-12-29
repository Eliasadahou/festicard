import type { FrameKind, Palette, PhotoShape, PhotoSlot, PhotoState, Rect } from '../types';
import { heartSub, linearGradient, mix, octagonSub, rgba, roundRectSub } from './draw';

type Ctx = CanvasRenderingContext2D;

export const FRAME_LABELS: Record<FrameKind, string> = {
  none: 'Sans cadre',
  fine: 'Filet',
  double: 'Double filet',
  thick: 'Cadre épais',
  glow: 'Lumineux',
};

/** Trace (sans remplir) la forme de la photo, éventuellement agrandie de `grow` pixels. */
export function shapePath(ctx: Ctx, shape: PhotoShape, rc: Rect, grow = 0, radius = 44): void {
  const x = rc.x - grow;
  const y = rc.y - grow;
  const w = rc.w + grow * 2;
  const h = rc.h + grow * 2;
  ctx.beginPath();
  switch (shape) {
    case 'rect':
      ctx.rect(x, y, w, h);
      break;
    case 'rounded':
      roundRectSub(ctx, x, y, w, h, radius + grow);
      break;
    case 'circle': {
      const r = Math.min(w, h) / 2;
      ctx.arc(x + w / 2, y + h / 2, r, 0, Math.PI * 2);
      break;
    }
    case 'oval':
      ctx.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2);
      break;
    case 'arch': {
      const r = w / 2;
      ctx.moveTo(x, y + h);
      ctx.lineTo(x, y + r);
      ctx.arc(x + r, y + r, r, Math.PI, 0);
      ctx.lineTo(x + w, y + h);
      ctx.closePath();
      break;
    }
    case 'heart':
      heartSub(ctx, x, y, w, h);
      break;
    case 'octagon':
      octagonSub(ctx, x, y, w, h);
      break;
  }
}

/** Corrige le décalage pour que l'image couvre toujours entièrement le cadre. */
export function photoMetrics(photo: PhotoState, rc: Rect) {
  const iw = photo.source.width;
  const ih = photo.source.height;
  const zoom = Math.min(4, Math.max(1, photo.zoom));
  const scale = Math.max(rc.w / iw, rc.h / ih) * zoom;
  const dw = iw * scale;
  const dh = ih * scale;
  const maxX = Math.max(0, (dw - rc.w) / 2 / rc.w);
  const maxY = Math.max(0, (dh - rc.h) / 2 / rc.h);
  const x = Math.min(maxX, Math.max(-maxX, photo.x));
  const y = Math.min(maxY, Math.max(-maxY, photo.y));
  return { dw, dh, x, y, maxX, maxY, zoom };
}

export function drawPhoto(ctx: Ctx, photo: PhotoState, slot: PhotoSlot): void {
  const m = photoMetrics(photo, slot);
  ctx.save();
  shapePath(ctx, slot.shape, slot, 0, slot.radius);
  ctx.clip();
  const cx = slot.x + slot.w / 2 + m.x * slot.w;
  const cy = slot.y + slot.h / 2 + m.y * slot.h;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(photo.source, cx - m.dw / 2, cy - m.dh / 2, m.dw, m.dh);
  ctx.restore();
}

export type PlaceholderMode = 'hint' | 'sample' | 'clean';

/** Cadre vide : dégradé doux + silhouette (aperçu) ou simple étincelle (export sans photo). */
export function drawPlaceholder(ctx: Ctx, slot: PhotoSlot, p: Palette, mode: PlaceholderMode, fontFamily: string): void {
  ctx.save();
  shapePath(ctx, slot.shape, slot, 0, slot.radius);
  ctx.clip();
  ctx.fillStyle = linearGradient(ctx, slot.x, slot.y, slot.x + slot.w, slot.y + slot.h, [
    [0, mix(p.bg[1], p.accent, 0.28)],
    [1, mix(p.bg[2], p.accent, 0.12)],
  ]);
  ctx.fillRect(slot.x, slot.y, slot.w, slot.h);

  const cx = slot.x + slot.w / 2;
  const cy = slot.y + slot.h / 2;
  const s = Math.min(slot.w, slot.h);
  if (mode === 'clean') {
    ctx.fillStyle = rgba(p.accent2, 0.5);
    ctx.beginPath();
    ctx.moveTo(cx, cy - s * 0.16);
    ctx.quadraticCurveTo(cx + s * 0.02, cy - s * 0.02, cx + s * 0.16, cy);
    ctx.quadraticCurveTo(cx + s * 0.02, cy + s * 0.02, cx, cy + s * 0.16);
    ctx.quadraticCurveTo(cx - s * 0.02, cy + s * 0.02, cx - s * 0.16, cy);
    ctx.quadraticCurveTo(cx - s * 0.02, cy - s * 0.02, cx, cy - s * 0.16);
    ctx.fill();
  } else {
    const yOff = mode === 'hint' ? -s * 0.08 : 0;
    ctx.fillStyle = rgba(p.text, 0.2);
    ctx.beginPath();
    ctx.arc(cx, cy - s * 0.1 + yOff, s * 0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(cx, cy + s * 0.34 + yOff, s * 0.3, s * 0.26, 0, Math.PI, 0);
    ctx.fill();
    if (mode === 'hint') {
      ctx.fillStyle = rgba(p.text, 0.9);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `600 ${Math.max(28, s * 0.058)}px ${fontFamily}`;
      ctx.fillText('+ Ajouter ma photo', cx, cy + s * 0.3);
    }
  }
  ctx.restore();
}

export function drawFrame(ctx: Ctx, kind: FrameKind, slot: PhotoSlot, p: Palette): void {
  if (kind === 'none') return;
  const stroke = (grow: number, lw: number, style: string | CanvasGradient) => {
    shapePath(ctx, slot.shape, slot, grow, slot.radius);
    ctx.lineWidth = lw;
    ctx.strokeStyle = style;
    ctx.lineJoin = 'round';
    ctx.stroke();
  };
  const metal = linearGradient(ctx, slot.x, slot.y, slot.x + slot.w, slot.y + slot.h, [
    [0, p.accent2],
    [0.5, p.accent],
    [1, mix(p.accent, '#000000', 0.25)],
  ]);
  ctx.save();
  switch (kind) {
    case 'fine':
      stroke(3, 6, metal);
      break;
    case 'double':
      stroke(4, 7, metal);
      stroke(22, 2.5, p.accent);
      break;
    case 'thick':
      stroke(12, 24, metal);
      stroke(1, 3, rgba('#000000', 0.25));
      stroke(24, 2, rgba(p.accent2, 0.9));
      break;
    case 'glow':
      ctx.shadowColor = p.accent2;
      ctx.shadowBlur = 56;
      stroke(4, 6, mix(p.accent2, '#ffffff', 0.55));
      ctx.shadowBlur = 22;
      stroke(4, 6, mix(p.accent2, '#ffffff', 0.55));
      ctx.shadowBlur = 0;
      stroke(4, 3, '#ffffff');
      break;
  }
  ctx.restore();
}
