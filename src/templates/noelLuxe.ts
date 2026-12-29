import type { TemplateDef } from '../types';
import { FONT } from '../lib/fonts';
import { glow, linearGradient, rgba, sparkle } from '../lib/draw';

const noelLuxe: TemplateDef = {
  id: 'noel-luxe',
  name: 'Luxe & Champagne',
  subtitle: 'Art déco, or et velours',
  event: 'noel',
  categories: ['Noël', 'Élégant'],
  palettes: [
    {
      id: 'noir-champagne',
      name: 'Noir & champagne',
      bg: ['#1a1714', '#0e0c0a', '#050403'],
      accent: '#d9bd8a',
      accent2: '#f4e3bf',
      text: '#f3ead8',
      muted: '#b9a98a',
      branch: '#1f5a3a',
      ornaments: ['#d9bd8a', '#f4e3bf'],
    },
    {
      id: 'emeraude',
      name: 'Émeraude & or',
      bg: ['#0f4a38', '#08291f', '#031510'],
      accent: '#e0c27a',
      accent2: '#f7e6b8',
      text: '#eef0e2',
      muted: '#a9c4b3',
      branch: '#2f7a4f',
      ornaments: ['#e0c27a', '#f7e6b8'],
    },
    {
      id: 'velours',
      name: 'Velours bordeaux',
      bg: ['#4d0f24', '#2b0714', '#12030a'],
      accent: '#e3c27d',
      accent2: '#f7e6b8',
      text: '#fbeedd',
      muted: '#d1a9a4',
      branch: '#1f5a3a',
      ornaments: ['#e3c27d', '#f7e6b8'],
    },
  ],
  decors: ['particles', 'stars', 'bokeh', 'snow', 'lights', 'baubles', 'branches'],
  defaultDecors: ['particles', 'stars'],
  frames: ['fine', 'double', 'thick', 'glow', 'none'],
  defaultFrame: 'double',
  type: {
    title: { family: FONT.cinzel, weight: 600, color: 'accent', gradient: true, upper: true, spacing: 8, lineHeight: 1.22 },
    message: { family: FONT.cormorant, weight: 600, italic: true, color: 'text', lineHeight: 1.25 },
    sender: { family: FONT.cinzel, weight: 400, color: 'accent2', upper: true, spacing: 7 },
    signature: { family: FONT.cormorant, weight: 500, italic: true, color: 'muted' },
  },
  layout(w, h) {
    const pw = 600;
    const ph = h * 0.4;
    return {
      photo: { x: (w - pw) / 2, y: h * 0.135, w: pw, h: ph, shape: 'octagon' },
      text: {
        x: w / 2,
        maxW: 800,
        align: 'center',
        top: h * 0.135 + ph + h * 0.06,
        bottom: h * 0.915,
        sizes: { title: 78, message: 46, sender: 30, signature: 32 },
        maxLines: { title: 2, message: 4 },
      },
    };
  },
  paintBackground(c) {
    const { ctx, w, h, p } = c;
    ctx.fillStyle = p.bg[1];
    ctx.fillRect(0, 0, w, h);
    const g = ctx.createRadialGradient(w / 2, h * 0.33, 0, w / 2, h * 0.33, h * 0.8);
    g.addColorStop(0, p.bg[0]);
    g.addColorStop(1, p.bg[2]);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    glow(ctx, w / 2, h * 0.33, 480, p.accent, 0.12);
  },
  paintBack(c) {
    const { ctx, w, h, p, layout } = c;
    const metal = linearGradient(ctx, 0, 0, w, h, [
      [0, p.accent2],
      [0.5, p.accent],
      [1, p.accent2],
    ]);
    const cx = layout.photo.x + layout.photo.w / 2;
    const cy = layout.photo.y + layout.photo.h / 2;
    // rayons art déco
    ctx.save();
    ctx.strokeStyle = rgba(p.accent, 0.16);
    ctx.lineWidth = 2;
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * 380, cy + Math.sin(a) * 380);
      ctx.lineTo(cx + Math.cos(a) * 1400, cy + Math.sin(a) * 1400);
      ctx.stroke();
    }
    ctx.restore();
    // cadre aux angles coupés
    const cut = 46;
    const m = 36;
    const frame = (inset: number, lw: number) => {
      ctx.lineWidth = lw;
      ctx.strokeStyle = metal;
      ctx.beginPath();
      ctx.moveTo(inset + cut, inset);
      ctx.lineTo(w - inset - cut, inset);
      ctx.lineTo(w - inset, inset + cut);
      ctx.lineTo(w - inset, h - inset - cut);
      ctx.lineTo(w - inset - cut, h - inset);
      ctx.lineTo(inset + cut, h - inset);
      ctx.lineTo(inset, h - inset - cut);
      ctx.lineTo(inset, inset + cut);
      ctx.closePath();
      ctx.stroke();
    };
    frame(m, 4);
    frame(m + 16, 1.5);
    // éventails dans les angles supérieurs
    ctx.strokeStyle = rgba(p.accent, 0.55);
    ctx.lineWidth = 2;
    for (const [x, y, sx] of [
      [m + 16, m + 16, 1],
      [w - m - 16, m + 16, -1],
    ] as [number, number, number][]) {
      for (let r = 40; r <= 130; r += 18) {
        ctx.beginPath();
        ctx.arc(x, y, r, sx === 1 ? 0 : Math.PI / 2, sx === 1 ? Math.PI / 2 : Math.PI);
        ctx.stroke();
      }
    }
  },
  paintFront(c) {
    const { ctx, p, layout } = c;
    sparkle(ctx, layout.photo.x + layout.photo.w / 2, layout.photo.y - 36, 26, p.accent2, 0.95);
  },
};

export default noelLuxe;
