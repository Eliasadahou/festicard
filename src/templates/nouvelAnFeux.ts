import type { TemplateDef } from '../types';
import { FONT } from '../lib/fonts';
import { glow, linearGradient, mix, rgba } from '../lib/draw';
import { between, rngFor } from '../lib/rng';

const nouvelAnFeux: TemplateDef = {
  id: 'nouvel-an-feux',
  name: 'Feux d’artifice',
  subtitle: 'Minuit sonne sur la ville en fête',
  event: 'nouvel-an',
  categories: ['Nouvel An', 'Amis'],
  fireworks: 5,
  palettes: [
    {
      id: 'neon',
      name: 'Néon magenta',
      bg: ['#3a1456', '#1a0836', '#07030f'],
      accent: '#ff5fa8',
      accent2: '#ffd166',
      text: '#ffffff',
      muted: '#cbb4e4',
      ornaments: ['#ff5fa8', '#ffd166', '#6be3ff', '#ffffff'],
    },
    {
      id: 'or-rubis',
      name: 'Or & rubis',
      bg: ['#4a0f22', '#220712', '#080205'],
      accent: '#ffc857',
      accent2: '#ff7a6b',
      text: '#fff4e6',
      muted: '#e0b6a8',
      ornaments: ['#ffc857', '#ff7a6b', '#fff4e6'],
    },
    {
      id: 'electrique',
      name: 'Bleu électrique',
      bg: ['#103c8c', '#081f52', '#030a1f'],
      accent: '#6be3ff',
      accent2: '#ffffff',
      text: '#f1f8ff',
      muted: '#a6c4ee',
      ornaments: ['#6be3ff', '#ffd166', '#ffffff', '#a78bfa'],
    },
  ],
  decors: ['fireworks', 'stars', 'confetti', 'particles', 'bokeh', 'lights'],
  defaultDecors: ['fireworks', 'particles'],
  frames: ['glow', 'thick', 'fine', 'double', 'none'],
  defaultFrame: 'glow',
  type: {
    title: { family: FONT.dm, weight: 700, color: 'accent2', upper: true, gradient: true, lineHeight: 1.1 },
    message: { family: FONT.dm, weight: 500, color: 'text', lineHeight: 1.35 },
    sender: { family: FONT.cinzel, weight: 600, color: 'accent2', spacing: 5 },
    signature: { family: FONT.dm, weight: 400, color: 'muted' },
  },
  layout(w, h) {
    return {
      photo: { x: 160, y: h * 0.145, w: w - 320, h: h * 0.355, shape: 'rounded', radius: 56 },
      text: {
        x: w / 2,
        maxW: 840,
        align: 'center',
        top: h * 0.54,
        bottom: h * 0.8,
        sizes: { title: 84, message: 42, sender: 32, signature: 28 },
        maxLines: { title: 3, message: 3 },
      },
    };
  },
  paintBackground(c) {
    const { ctx, w, h, p } = c;
    ctx.fillStyle = linearGradient(ctx, 0, 0, 0, h, [
      [0, p.bg[2]],
      [0.5, p.bg[1]],
      [0.88, mix(p.bg[0], p.accent, 0.35)],
      [1, p.bg[1]],
    ]);
    ctx.fillRect(0, 0, w, h);
    glow(ctx, w / 2, h * 0.86, 640, p.accent, 0.3);
  },
  paintBack(c) {
    const { ctx, w, h, p } = c;
    const r = rngFor('feux-ville');
    const base = h * 0.99;
    const maxH = h * 0.16;
    // deux plans d'immeubles
    for (const [shade, hs] of [
      [0.35, 0.7],
      [0.7, 1],
    ] as [number, number][]) {
      ctx.fillStyle = mix(p.bg[2], '#000000', shade);
      let x = -20;
      while (x < w) {
        const bw = between(r, 50, 120);
        const bh = between(r, maxH * 0.3, maxH) * hs;
        ctx.fillRect(x, base - bh, bw, bh + 10);
        ctx.fillStyle = rgba(p.accent2, 0.9);
        for (let wy = base - bh + 14; wy < base - 12; wy += 22) {
          for (let wx = x + 9; wx < x + bw - 12; wx += 18) {
            if (r() > 0.78 && shade > 0.5) ctx.fillRect(wx, wy, 7, 9);
          }
        }
        ctx.fillStyle = mix(p.bg[2], '#000000', shade);
        x += bw + between(r, 2, 8);
      }
    }
  },
};

export default nouvelAnFeux;
