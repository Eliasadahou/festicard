import type { TemplateDef } from '../types';
import { FONT } from '../lib/fonts';
import { diamond, glow, linearGradient, radialBg, rgba, sparkle, vignette } from '../lib/draw';

const noelClassique: TemplateDef = {
  id: 'noel-classique',
  name: 'Rouge & Or',
  subtitle: 'Le grand classique de Noël',
  event: 'noel',
  categories: ['Noël', 'Famille', 'Élégant'],
  palettes: [
    {
      id: 'bordeaux',
      name: 'Bordeaux doré',
      bg: ['#8a1c35', '#5c0f22', '#2e0712'],
      accent: '#e3c27d',
      accent2: '#f7e6b8',
      text: '#fbeedd',
      muted: '#e7c9c0',
      branch: '#1f5a3a',
      ornaments: ['#e3c27d', '#c8283f', '#f7e6b8', '#1f7a4f'],
    },
    {
      id: 'sapin',
      name: 'Sapin doré',
      bg: ['#1d6b49', '#0f3f2b', '#06201a'],
      accent: '#e3c27d',
      accent2: '#f7e6b8',
      text: '#f4f0e2',
      muted: '#bcd7c6',
      branch: '#2f7a4f',
      ornaments: ['#e3c27d', '#c8283f', '#f7e6b8'],
    },
    {
      id: 'ivoire',
      name: 'Ivoire & rouge',
      bg: ['#fffaf0', '#f6ead4', '#e7d3ae'],
      accent: '#a3182f',
      accent2: '#c9a14a',
      text: '#4a1a22',
      muted: '#7a4a50',
      branch: '#2b6a45',
      ornaments: ['#a3182f', '#c9a14a', '#2b6a45'],
    },
  ],
  decors: ['stars', 'baubles', 'snow', 'lights', 'branches', 'particles', 'bokeh', 'flakes'],
  defaultDecors: ['stars', 'baubles', 'snow'],
  frames: ['double', 'thick', 'fine', 'glow', 'none'],
  defaultFrame: 'double',
  type: {
    title: { family: FONT.script, weight: 400, color: 'accent', gradient: true, lineHeight: 1.05 },
    message: { family: FONT.cormorant, weight: 600, italic: true, color: 'text', lineHeight: 1.22 },
    sender: { family: FONT.playfair, weight: 600, color: 'accent2' },
    signature: { family: FONT.cormorant, weight: 500, italic: true, color: 'muted' },
  },
  layout(w, h) {
    const pw = 560;
    return {
      photo: { x: (w - pw) / 2, y: h * 0.11, w: pw, h: h * 0.42, shape: 'arch' },
      text: {
        x: w / 2,
        maxW: 830,
        align: 'center',
        top: h * 0.565,
        bottom: h * 0.925,
        sizes: { title: 150, message: 50, sender: 46, signature: 34 },
        maxLines: { title: 2, message: 4 },
      },
    };
  },
  paintBackground(c) {
    const { ctx, w, h, p } = c;
    radialBg(ctx, w, h, p, 0.5, 0.32);
    vignette(ctx, w, h, 0.4);
    // double filet doré avec losanges aux angles
    const g = linearGradient(ctx, 0, 0, w, h, [
      [0, p.accent2],
      [0.5, p.accent],
      [1, p.accent2],
    ]);
    ctx.strokeStyle = g;
    ctx.lineWidth = 4;
    ctx.strokeRect(38, 38, w - 76, h - 76);
    ctx.lineWidth = 1.5;
    ctx.strokeRect(56, 56, w - 112, h - 112);
    ctx.fillStyle = g;
    for (const [x, y] of [
      [38, 38],
      [w - 38, 38],
      [38, h - 38],
      [w - 38, h - 38],
    ]) {
      diamond(ctx, x, y, 14);
      ctx.fill();
    }
    ctx.fillStyle = rgba(p.accent, 0.6);
    for (const [x, y] of [
      [w / 2, 38],
      [w / 2, h - 38],
    ]) {
      diamond(ctx, x, y, 8);
      ctx.fill();
    }
  },
  paintFront(c) {
    const { ctx, p, layout } = c;
    const { x, y, w } = layout.photo;
    glow(ctx, x + w / 2, y - 26, 70, p.accent2, 0.7);
    sparkle(ctx, x + w / 2, y - 26, 34, p.accent2);
  },
};

export default noelClassique;
