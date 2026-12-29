import type { Palette, TextStyle } from '../types';
import { linearGradient, measureSpaced, spacedText } from './draw';

type Ctx = CanvasRenderingContext2D;

export interface TextBlock {
  lines: string[];
  size: number;
  lineH: number;
  height: number;
  style: TextStyle;
}

function setFont(ctx: Ctx, style: TextStyle, size: number): void {
  ctx.font = `${style.italic ? 'italic ' : ''}${style.weight} ${size}px ${style.family}`;
}

function width(ctx: Ctx, text: string, style: TextStyle): number {
  return style.spacing ? measureSpaced(ctx, text, style.spacing) : ctx.measureText(text).width;
}

function wrap(ctx: Ctx, text: string, style: TextStyle, maxW: number): string[] {
  const out: string[] = [];
  for (const para of text.split(/\r?\n/)) {
    const words = para.split(/\s+/).filter(Boolean);
    if (words.length === 0) continue;
    let line = words[0];
    for (let i = 1; i < words.length; i++) {
      const test = `${line} ${words[i]}`;
      if (width(ctx, test, style) <= maxW) line = test;
      else {
        out.push(line);
        line = words[i];
      }
    }
    out.push(line);
  }
  return out;
}

/** Réduit la taille jusqu'à ce que le texte tienne dans la largeur et le nombre de lignes voulus. */
export function fitText(ctx: Ctx, raw: string, style: TextStyle, maxW: number, startSize: number, maxLines: number): TextBlock | null {
  const text = (style.upper ? raw.toUpperCase() : raw).trim();
  if (!text) return null;
  let size = startSize;
  const minSize = Math.max(18, startSize * 0.38);
  for (;;) {
    setFont(ctx, style, size);
    const lines = wrap(ctx, text, style, maxW);
    const widest = Math.max(...lines.map((l) => width(ctx, l, style)));
    if ((lines.length <= maxLines && widest <= maxW) || size <= minSize) {
      const balanced = lines.length > 1 && widest <= maxW ? balance(ctx, text, style, lines.length, widest) : lines;
      const lineH = size * (style.lineHeight ?? 1.2);
      return { lines: balanced, size, lineH, height: lineH * balanced.length, style };
    }
    size = Math.floor(size * 0.94);
  }
}

/** Rééquilibre les retours à la ligne (évite un dernier mot orphelin) sans changer le nombre de lignes. */
function balance(ctx: Ctx, text: string, style: TextStyle, count: number, widest: number): string[] {
  if (text.includes('\n')) return wrap(ctx, text, style, widest);
  let lo = widest / count;
  let hi = widest;
  let best = wrap(ctx, text, style, widest);
  for (let i = 0; i < 10; i++) {
    const mid = (lo + hi) / 2;
    const lines = wrap(ctx, text, style, mid);
    if (lines.length === count) {
      best = lines;
      hi = mid;
    } else lo = mid;
  }
  return best;
}

function colorOf(style: TextStyle, p: Palette): string {
  return p[style.color];
}

export function drawBlock(
  ctx: Ctx,
  block: TextBlock,
  x: number,
  top: number,
  align: CanvasTextAlign,
  p: Palette,
): void {
  const { style, size, lineH, lines, height } = block;
  setFont(ctx, style, size);
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  if (style.gradient) {
    ctx.fillStyle = linearGradient(ctx, 0, top, 0, top + height, [
      [0, p.accent2],
      [0.5, p.accent],
      [1, p.accent2],
    ]);
  } else {
    ctx.fillStyle = colorOf(style, p);
  }
  lines.forEach((line, i) => {
    const y = top + lineH * (i + 0.5);
    if (style.spacing) spacedText(ctx, line, x, y, style.spacing, align);
    else ctx.fillText(line, x, y);
  });
}
