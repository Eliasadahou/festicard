import type { TemplateDef } from '../types';
import { FONT } from '../lib/fonts';
import { firTree, glow, mix, rgba, sparkle, verticalBg } from '../lib/draw';
import { between, rngFor } from '../lib/rng';

const noelForet: TemplateDef = {
  id: 'noel-foret',
  name: 'Forêt enchantée',
  subtitle: 'Sapins, lune et magie nordique',
  event: 'noel',
  categories: ['Noël', 'Famille', 'Amis'],
  palettes: [
    {
      id: 'foret',
      name: 'Forêt profonde',
      bg: ['#1b5a41', '#0e3a29', '#071c15'],
      accent: '#e1bf7a',
      accent2: '#f5e3b0',
      text: '#f1eedd',
      muted: '#b9d3c0',
      branch: '#2f7a4f',
      ornaments: ['#e1bf7a', '#c8283f', '#f5e3b0'],
    },
    {
      id: 'nuit-neige',
      name: 'Nuit enneigée',
      bg: ['#24506a', '#133247', '#08151f'],
      accent: '#d6e6f2',
      accent2: '#ffffff',
      text: '#eaf3f8',
      muted: '#a6c1d2',
      branch: '#3b7d6a',
      ornaments: ['#d6e6f2', '#e8a1a8', '#ffffff'],
    },
    {
      id: 'sapin-rouge',
      name: 'Sapin & baies',
      bg: ['#235c42', '#123828', '#061a12'],
      accent: '#e5655f',
      accent2: '#ffd3c9',
      text: '#fbf1e6',
      muted: '#c3d6c7',
      branch: '#37805a',
      ornaments: ['#e5655f', '#f5e3b0', '#ffd3c9'],
    },
  ],
  decors: ['stars', 'snow', 'particles', 'branches', 'lights', 'baubles', 'bokeh', 'flakes'],
  defaultDecors: ['stars', 'snow', 'branches'],
  frames: ['thick', 'double', 'fine', 'glow', 'none'],
  defaultFrame: 'thick',
  type: {
    title: { family: FONT.playfair, weight: 700, italic: true, color: 'text', lineHeight: 1.12 },
    message: { family: FONT.dm, weight: 400, color: 'muted', lineHeight: 1.35 },
    sender: { family: FONT.playfair, weight: 600, color: 'accent' },
    signature: { family: FONT.dm, weight: 400, color: 'muted' },
  },
  layout(w, h) {
    return {
      photo: { x: 150, y: h * 0.085, w: w - 300, h: h * 0.395, shape: 'rounded', radius: 40 },
      text: {
        x: w / 2,
        maxW: 800,
        align: 'center',
        top: h * 0.52,
        bottom: h * 0.815,
        sizes: { title: 104, message: 42, sender: 44, signature: 30 },
        maxLines: { title: 2, message: 4 },
      },
    };
  },
  paintBackground(c) {
    const { ctx, w, h, p } = c;
    verticalBg(ctx, w, h, p);
    glow(ctx, w * 0.82, h * 0.09, 320, p.accent2, 0.22);
    ctx.fillStyle = rgba(p.accent2, 0.9);
    ctx.beginPath();
    ctx.arc(w * 0.82, h * 0.09, 46, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = mix(p.bg[1], '#000000', 0.0);
    ctx.beginPath();
    ctx.arc(w * 0.82 + 22, h * 0.09 - 10, 42, 0, Math.PI * 2);
    ctx.fillStyle = mix(p.bg[1], p.bg[0], 0.5);
    ctx.fill();
    // forêt en trois plans
    const rows: [number, number, number, number][] = [
      [0.885, 0.45, 130, 170],
      [0.935, 0.62, 150, 210],
      [1.0, 0.82, 170, 260],
    ];
    rows.forEach(([base, dark, wMin, hMin], i) => {
      const r = rngFor('foret', i);
      ctx.fillStyle = mix(p.bg[1], '#000000', dark);
      ctx.fillRect(0, h * base - 6, w, h * (1 - base) + 6);
      let x = -40;
      while (x < w + 80) {
        const tw = between(r, wMin * 0.5, wMin * 0.8);
        const th = between(r, hMin * 0.45, hMin * 0.8) * Math.min(1.15, h / 1350);
        firTree(ctx, x, h * base, tw, th, 5);
        x += tw * between(r, 0.55, 0.8);
      }
    });
  },
  paintFront(c) {
    const { ctx, p, layout } = c;
    const { x, y, w } = layout.photo;
    sparkle(ctx, x + w / 2, y - 22, 26, p.accent2, 0.95);
  },
};

export default noelForet;
