import type { TemplateDef } from '../types';
import { FONT } from '../lib/fonts';
import { glow, linearGradient, mix, rgba, sparkle, verticalBg } from '../lib/draw';
import { between, rngFor } from '../lib/rng';

const nouvelAnBleuNuit: TemplateDef = {
  id: 'nouvel-an-bleu-nuit',
  name: 'Bleu Nuit',
  subtitle: 'Lune, constellations et nouveaux rêves',
  event: 'nouvel-an',
  categories: ['Nouvel An', 'Amour', 'Élégant'],
  palettes: [
    {
      id: 'nuit-etoilee',
      name: 'Nuit étoilée',
      bg: ['#1d3a7a', '#0e1f52', '#050b22'],
      accent: '#f3d98f',
      accent2: '#ffffff',
      text: '#eaf0ff',
      muted: '#aebce0',
      ornaments: ['#f3d98f', '#ffffff', '#9db8ff'],
    },
    {
      id: 'aurore',
      name: 'Aurore boréale',
      bg: ['#14635e', '#0b3238', '#040f1a'],
      accent: '#a9f2d8',
      accent2: '#ffffff',
      text: '#e8fbf5',
      muted: '#9ccbc2',
      ornaments: ['#a9f2d8', '#ffffff', '#c6a8ff'],
    },
    {
      id: 'saphir',
      name: 'Saphir & violet',
      bg: ['#3c2a8a', '#1f1658', '#0a0725'],
      accent: '#ffd98a',
      accent2: '#ffffff',
      text: '#f0ecff',
      muted: '#bdb4e6',
      ornaments: ['#ffd98a', '#ffffff', '#b89cff'],
    },
  ],
  decors: ['stars', 'particles', 'bokeh', 'fireworks', 'confetti', 'snow'],
  defaultDecors: ['stars', 'particles'],
  frames: ['glow', 'fine', 'double', 'thick', 'none'],
  defaultFrame: 'glow',
  type: {
    title: { family: FONT.cormorant, weight: 600, italic: true, color: 'accent2', lineHeight: 1.08 },
    message: { family: FONT.cormorant, weight: 500, color: 'text', lineHeight: 1.25 },
    sender: { family: FONT.cinzel, weight: 600, color: 'accent', spacing: 5 },
    signature: { family: FONT.cormorant, weight: 500, italic: true, color: 'muted' },
  },
  layout(w, h) {
    const d = Math.min(w * 0.5, h * 0.4);
    return {
      photo: { x: (w - d) / 2, y: h * 0.16, w: d, h: d, shape: 'circle' },
      text: {
        x: w / 2,
        maxW: 820,
        align: 'center',
        top: h * 0.16 + d + h * 0.06,
        bottom: h * 0.93,
        sizes: { title: 118, message: 52, sender: 32, signature: 34 },
        maxLines: { title: 2, message: 4 },
      },
    };
  },
  paintBackground(c) {
    const { ctx, w, h, p } = c;
    verticalBg(ctx, w, h, p);
    const r = rngFor('bleu-nuit');
    // poussière d'étoiles
    for (let i = 0; i < 90; i++) {
      const s = between(r, 0.8, 2.6);
      ctx.fillStyle = rgba('#ffffff', between(r, 0.3, 0.95));
      ctx.beginPath();
      ctx.arc(r() * w, r() * h, s, 0, Math.PI * 2);
      ctx.fill();
    }
    // lune en croissant
    const mx = w * 0.84;
    const my = h * 0.085;
    const mr = 74;
    glow(ctx, mx, my, 300, p.accent2, 0.28);
    ctx.save();
    ctx.beginPath();
    ctx.arc(mx, my, mr, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = linearGradient(ctx, mx - mr, my - mr, mx + mr, my + mr, [
      [0, '#ffffff'],
      [1, mix(p.accent, '#ffffff', 0.4)],
    ]);
    ctx.beginPath();
    ctx.rect(mx - mr, my - mr, mr * 2, mr * 2);
    ctx.arc(mx + 38, my - 14, mr * 0.9, 0, Math.PI * 2, true);
    ctx.fill('evenodd');
    ctx.restore();
  },
  paintBack(c) {
    const { ctx, w, h, p } = c;
    // constellation
    const pts: [number, number][] = [
      [0.1, 0.09],
      [0.19, 0.06],
      [0.27, 0.115],
      [0.34, 0.08],
      [0.41, 0.135],
    ];
    ctx.strokeStyle = rgba(p.accent2, 0.35);
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x * w, y * h) : ctx.lineTo(x * w, y * h)));
    ctx.stroke();
    pts.forEach(([x, y], i) => {
      glow(ctx, x * w, y * h, 30, p.accent2, 0.5);
      sparkle(ctx, x * w, y * h, i % 2 ? 13 : 18, '#ffffff');
    });
    // étoile filante
    const sx = w * 0.72;
    const sy = h * 0.22;
    ctx.strokeStyle = linearGradient(ctx, sx, sy, sx - 220, sy - 95, [
      [0, rgba('#ffffff', 0.95)],
      [1, rgba('#ffffff', 0)],
    ]);
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx - 220, sy - 95);
    ctx.stroke();
    glow(ctx, sx, sy, 34, '#ffffff', 0.9);
    // halo derrière la photo
    const { x, y, w: pw } = c.layout.photo;
    glow(ctx, x + pw / 2, y + pw / 2, pw * 0.95, p.accent2, 0.16);
  },
};

export default nouvelAnBleuNuit;
