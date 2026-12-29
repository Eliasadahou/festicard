import type { CardState, FormatId, PaintCtx, TemplateDef, TemplateLayout } from '../types';
import { DECOR_LAYER, drawDecor } from './decor';
import { drawFrame, drawPhoto, drawPlaceholder, type PlaceholderMode } from './frames';
import { FONT } from './fonts';
import { drawBlock, fitText, type TextBlock } from './text';
import { getTemplate } from '../templates';

export const FORMATS: Record<FormatId, { w: number; h: number; label: string; hint: string }> = {
  feed: { w: 1080, h: 1350, label: 'Post 4:5', hint: 'Instagram, Facebook, WhatsApp' },
  story: { w: 1080, h: 1920, label: 'Story 9:16', hint: 'Statut WhatsApp, Stories, TikTok' },
};

export interface RenderOptions {
  /** Facteur appliqué au contexte (ex. devicePixelRatio × largeur affichée / 1080). */
  scale?: number;
  placeholder?: PlaceholderMode;
}

export function getLayout(state: CardState): { tpl: TemplateDef; layout: TemplateLayout; w: number; h: number } {
  const tpl = getTemplate(state.templateId);
  const { w, h } = FORMATS[state.format];
  return { tpl, layout: tpl.layout(w, h), w, h };
}

/** Dessine toute la carte en coordonnées logiques (1080 × 1350 ou 1080 × 1920). */
export function renderCard(ctx: CanvasRenderingContext2D, state: CardState, opts: RenderOptions = {}): void {
  const { tpl, layout, w, h } = getLayout(state);
  const p = tpl.palettes[Math.min(state.paletteIndex, tpl.palettes.length - 1)];
  const scale = opts.scale ?? 1;
  const c: PaintCtx = { ctx, w, h, p, tpl, layout, state };

  ctx.save();
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;
  ctx.textBaseline = 'middle';

  const active = state.decors.filter((d) => tpl.decors.includes(d));
  const layer = (name: 'back' | 'overlay' | 'front') => {
    for (const d of active) if (DECOR_LAYER[d] === name) drawDecor(c, d);
  };

  // 1. fond + ornements du modèle
  tpl.paintBackground(c);
  tpl.paintBack?.(c);
  layer('back');

  // 2. photo + cadre
  if (state.photo) drawPhoto(ctx, state.photo, layout.photo);
  else drawPlaceholder(ctx, layout.photo, p, opts.placeholder ?? 'clean', FONT.dm);
  drawFrame(ctx, state.frame, layout.photo, p);

  // 3. ornements devant la photo, décorations
  tpl.paintFront?.(c);
  layer('overlay');
  layer('front');

  // 4. textes
  paintTexts(c);
  ctx.restore();
}

function paintTexts(c: PaintCtx): void {
  const { ctx, tpl, layout, state, p, h } = c;
  const t = layout.text;
  const shift = (state.textOffset / 100) * h;
  const { type } = tpl;

  if (layout.titleSlot) {
    const s = layout.titleSlot;
    const block = fitText(ctx, state.title, type.title, s.w, s.size, 2);
    if (block) {
      const top = s.y + (s.h - block.height) / 2;
      const x = s.align === 'left' ? s.x : s.align === 'right' ? s.x + s.w : s.x + s.w / 2;
      drawBlock(ctx, block, x, top, s.align, p);
    }
  }

  const ts = 1 + 0.3 * (h / 1350 - 1);
  const gaps = { title: 30 * ts, message: 34 * ts, sender: 8 * ts };
  const top = t.top + shift;
  const avail = t.bottom - t.top;

  let blocks: { key: 'title' | 'message' | 'sender' | 'signature'; block: TextBlock; gap: number }[] = [];
  for (let s = 1; s >= 0.45; s -= 0.05) {
    const next: typeof blocks = [];
    const items: ['title' | 'message' | 'sender' | 'signature', string, number, number][] = [
      ['title', state.title, t.sizes.title * s * ts, t.maxLines?.title ?? 3],
      ['message', state.message, t.sizes.message * s * ts, t.maxLines?.message ?? 5],
      ['sender', state.sender, t.sizes.sender * s * ts, 2],
      ['signature', state.signature, t.sizes.signature * s * ts, 2],
    ];
    for (const [key, text, size, maxLines] of items) {
      if (key === 'title' && layout.titleSlot) continue;
      const block = fitText(ctx, text, type[key], t.maxW, size, maxLines);
      if (block) next.push({ key, block, gap: key === 'title' ? gaps.title * s : key === 'message' ? gaps.message * s : gaps.sender * s });
    }
    const total = next.reduce((acc, b, i) => acc + b.block.height + (i > 0 ? next[i - 1].gap : 0), 0);
    blocks = next;
    if (total <= avail) break;
  }
  if (blocks.length === 0) return;

  const total = blocks.reduce((acc, b, i) => acc + b.block.height + (i > 0 ? blocks[i - 1].gap : 0), 0);
  const valign = t.valign ?? 'center';
  let y = valign === 'top' ? top : valign === 'bottom' ? top + avail - total : top + (avail - total) / 2;
  for (const b of blocks) {
    drawBlock(ctx, b.block, t.x, y, t.align, p);
    y += b.block.height + b.gap;
  }
}
