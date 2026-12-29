import type { TemplateDef } from '../types';
import { FONT } from '../lib/fonts';
import { glow, heart, linearGradient, radialBg, rgba, sparkle } from '../lib/draw';
import { between, rngFor } from '../lib/rng';

const noelRomantique: TemplateDef = {
  id: 'noel-romantique',
  name: 'Noël Romantique',
  subtitle: 'Cœurs, rose poudré et étincelles',
  event: 'noel',
  categories: ['Noël', 'Amour', 'Élégant'],
  palettes: [
    {
      id: 'poudre',
      name: 'Rose poudré',
      bg: ['#fff3f4', '#f7d6dc', '#e5a9b8'],
      accent: '#a8294f',
      accent2: '#d98a9d',
      text: '#6b1a37',
      muted: '#8f4a60',
      ornaments: ['#c9446a', '#d98a9d', '#f5c2cd', '#a8294f'],
    },
    {
      id: 'passion',
      name: 'Bordeaux passion',
      bg: ['#7a1d3b', '#4a0f24', '#240812'],
      accent: '#f0b9a4',
      accent2: '#ffd9cc',
      text: '#fde9e2',
      muted: '#e3b9b3',
      ornaments: ['#f0b9a4', '#e0577a', '#ffd9cc', '#c9446a'],
    },
    {
      id: 'rose-or',
      name: 'Rose & or',
      bg: ['#fff0ee', '#f4cfc9', '#d9958f'],
      accent: '#b0714f',
      accent2: '#e2b08d',
      text: '#6a2f2a',
      muted: '#8e5650',
      ornaments: ['#b0714f', '#e2b08d', '#e58f98', '#f6d5cf'],
    },
  ],
  decors: ['particles', 'stars', 'bokeh', 'snow', 'confetti', 'lights', 'baubles'],
  defaultDecors: ['particles', 'bokeh'],
  frames: ['thick', 'double', 'fine', 'glow', 'none'],
  defaultFrame: 'thick',
  type: {
    title: { family: FONT.script, weight: 400, color: 'accent', gradient: true, lineHeight: 1.08 },
    message: { family: FONT.cormorant, weight: 600, italic: true, color: 'text', lineHeight: 1.25 },
    sender: { family: FONT.playfair, weight: 600, italic: true, color: 'accent' },
    signature: { family: FONT.cormorant, weight: 500, italic: true, color: 'muted' },
  },
  layout(w, h) {
    const hw = 640;
    return {
      photo: { x: (w - hw) / 2, y: h * 0.095, w: hw, h: Math.min(h * 0.43, hw * 0.94), shape: 'heart' },
      text: {
        x: w / 2,
        maxW: 840,
        align: 'center',
        top: h * 0.095 + Math.min(h * 0.43, hw * 0.94) + h * 0.045,
        bottom: h * 0.93,
        sizes: { title: 140, message: 50, sender: 48, signature: 34 },
        maxLines: { title: 2, message: 4 },
      },
    };
  },
  paintBackground(c) {
    const { ctx, w, h, p } = c;
    radialBg(ctx, w, h, p, 0.5, 0.3);
    glow(ctx, w * 0.5, h * 0.3, 520, p.accent2, 0.18);
  },
  paintBack(c) {
    const { ctx, w, h, p } = c;
    const r = rngFor('romantique');
    const cols = [p.accent, p.accent2, ...(p.ornaments ?? [])];
    for (let i = 0; i < 34; i++) {
      const x = r() * w;
      const y = r() * h;
      const s = between(r, 16, 54);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(between(r, -0.5, 0.5));
      ctx.fillStyle = rgba(cols[i % cols.length], between(r, 0.14, 0.34));
      heart(ctx, 0, 0, s);
      ctx.fill();
      ctx.restore();
    }
    for (let i = 0; i < 14; i++) sparkle(ctx, r() * w, r() * h, between(r, 8, 18), p.accent2, between(r, 0.5, 0.9));
  },
  paintFront(c) {
    const { ctx, p, layout } = c;
    const { x, y, w, h } = layout.photo;
    const g = linearGradient(ctx, x, y, x + w, y + h, [
      [0, p.accent2],
      [1, p.accent],
    ]);
    ctx.fillStyle = g;
    heart(ctx, x + w - 8, y + h * 0.92, 54);
    ctx.fill();
    heart(ctx, x + 18, y + h * 0.1, 34);
    ctx.fill();
  },
};

export default noelRomantique;
