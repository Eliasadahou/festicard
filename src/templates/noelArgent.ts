import type { TemplateDef } from '../types';
import { FONT } from '../lib/fonts';
import { firTree, glow, linearGradient, mix, rgba, snowflake, verticalBg } from '../lib/draw';
import { between, rngFor } from '../lib/rng';

const noelArgent: TemplateDef = {
  id: 'noel-argent',
  name: 'Blanc & Argent',
  subtitle: 'Givre, douceur et lumière',
  event: 'noel',
  categories: ['Noël', 'Élégant'],
  palettes: [
    {
      id: 'givre',
      name: 'Givre argenté',
      bg: ['#f7fbff', '#dce8f5', '#b3c6dd'],
      accent: '#6f8bb0',
      accent2: '#9bb3d1',
      text: '#25405f',
      muted: '#4e6788',
      branch: '#5d8575',
    },
    {
      id: 'rose-glace',
      name: 'Rose glacé',
      bg: ['#fff7f8', '#f3dde3', '#dcb9c6'],
      accent: '#a86a82',
      accent2: '#c996ab',
      text: '#5a2b40',
      muted: '#7c4d62',
      branch: '#6a8a76',
    },
    {
      id: 'nuit-glacee',
      name: 'Nuit glacée',
      bg: ['#2a4a7a', '#14284d', '#0a1530'],
      accent: '#cfe0f5',
      accent2: '#ffffff',
      text: '#e8f1fb',
      muted: '#a9c0dc',
      branch: '#6f9a8a',
    },
  ],
  decors: ['snow', 'flakes', 'stars', 'particles', 'bokeh', 'branches', 'lights'],
  defaultDecors: ['snow', 'flakes'],
  frames: ['fine', 'double', 'thick', 'glow', 'none'],
  defaultFrame: 'fine',
  type: {
    title: { family: FONT.cormorant, weight: 600, italic: true, color: 'text', lineHeight: 1.05 },
    message: { family: FONT.cormorant, weight: 500, color: 'text', lineHeight: 1.22 },
    sender: { family: FONT.cinzel, weight: 600, color: 'accent', spacing: 4 },
    signature: { family: FONT.cormorant, weight: 500, italic: true, color: 'muted' },
  },
  layout(w, h) {
    const d = Math.min(w * 0.52, h * 0.4);
    return {
      photo: { x: (w - d) / 2, y: h * 0.095, w: d, h: d, shape: 'circle' },
      text: {
        x: w / 2,
        maxW: 800,
        align: 'center',
        top: h * 0.095 + d + h * 0.075,
        bottom: h * 0.855,
        sizes: { title: 128, message: 50, sender: 36, signature: 34 },
        maxLines: { title: 2, message: 4 },
      },
    };
  },
  paintBackground(c) {
    const { ctx, w, h, p } = c;
    verticalBg(ctx, w, h, p);
    const r = rngFor('argent-bg');
    for (let i = 0; i < 9; i++) glow(ctx, r() * w, r() * h * 0.8, between(r, 90, 220), '#ffffff', 0.16);
    // collines enneigées
    const snow = mix(p.bg[1], '#ffffff', 0.78);
    const back = mix(p.bg[1], '#ffffff', 0.55);
    ctx.fillStyle = back;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.9);
    ctx.bezierCurveTo(w * 0.25, h * 0.84, w * 0.5, h * 0.9, w * 0.7, h * 0.86);
    ctx.bezierCurveTo(w * 0.85, h * 0.84, w * 0.95, h * 0.87, w, h * 0.86);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = linearGradient(ctx, 0, h * 0.88, 0, h, [
      [0, snow],
      [1, mix(snow, p.bg[2], 0.35)],
    ]);
    ctx.beginPath();
    ctx.moveTo(0, h * 0.93);
    ctx.bezierCurveTo(w * 0.2, h * 0.88, w * 0.45, h * 0.95, w * 0.62, h * 0.915);
    ctx.bezierCurveTo(w * 0.8, h * 0.88, w * 0.92, h * 0.92, w, h * 0.9);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();
    // petits sapins givrés
    ctx.fillStyle = mix(p.accent, p.bg[2], 0.45);
    firTree(ctx, w * 0.1, h * 0.935, 90, 150, 4);
    firTree(ctx, w * 0.17, h * 0.95, 62, 104, 4);
    firTree(ctx, w * 0.9, h * 0.93, 96, 160, 4);
    firTree(ctx, w * 0.83, h * 0.955, 60, 100, 4);
  },
  paintBack(c) {
    const { ctx, p, layout } = c;
    const { x, y, w } = layout.photo;
    const cx = x + w / 2;
    const cy = y + w / 2;
    const R = w / 2 + 62;
    ctx.strokeStyle = rgba(p.accent, 0.45);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, R - 24, 0, Math.PI * 2);
    ctx.stroke();
    const n = 20;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 - Math.PI / 2;
      const big = i % 2 === 0;
      snowflake(ctx, cx + Math.cos(a) * R, cy + Math.sin(a) * R, big ? 24 : 13, p.accent, big ? 3 : 2.2, big ? 0.95 : 0.7);
    }
  },
};

export default noelArgent;
