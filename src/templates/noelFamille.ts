import type { TemplateDef } from '../types';
import { FONT } from '../lib/fonts';
import { mix, quadPoint, rgba, sparkle } from '../lib/draw';
import { ornamentColors } from '../lib/decor';

const noelFamille: TemplateDef = {
  id: 'noel-famille',
  name: 'Noël en Famille',
  subtitle: 'Polaroid, guirlande et chaleur du foyer',
  event: 'noel',
  categories: ['Noël', 'Famille', 'Amis'],
  palettes: [
    {
      id: 'foyer',
      name: 'Foyer chaleureux',
      bg: ['#fbe8d2', '#f4d3b1', '#e5b58c'],
      accent: '#b3202f',
      accent2: '#d9a441',
      text: '#5a2a1e',
      muted: '#7d4a37',
      ornaments: ['#b3202f', '#2b6a45', '#d9a441', '#f7efe0'],
    },
    {
      id: 'sapin-doux',
      name: 'Sapin doux',
      bg: ['#e9f1e3', '#d3e2c9', '#b3cba5'],
      accent: '#1f5a3a',
      accent2: '#c9473f',
      text: '#1d3a2a',
      muted: '#41604f',
      ornaments: ['#1f5a3a', '#c9473f', '#e0b455', '#f7efe0'],
    },
    {
      id: 'nuit-cosy',
      name: 'Soirée cosy',
      bg: ['#5a2a3a', '#3c1a29', '#241019'],
      accent: '#e8b45a',
      accent2: '#f2c879',
      text: '#fbeedd',
      muted: '#dcb8a6',
      ornaments: ['#e8b45a', '#d94a4a', '#7fb88f', '#f7efe0'],
    },
  ],
  decors: ['snow', 'confetti', 'particles', 'stars', 'flakes', 'bokeh', 'baubles'],
  defaultDecors: ['snow'],
  frames: ['none', 'fine', 'double'],
  defaultFrame: 'none',
  type: {
    title: { family: FONT.hand, weight: 700, color: 'accent', lineHeight: 1.05 },
    message: { family: FONT.playfair, weight: 400, italic: true, color: 'text', lineHeight: 1.3 },
    sender: { family: FONT.hand, weight: 700, color: 'accent', lineHeight: 1.1 },
    signature: { family: FONT.dm, weight: 400, color: 'muted' },
  },
  layout(w, h) {
    const px = 130;
    const py = h * 0.125;
    const pw = w - px * 2;
    const ph = h * 0.585;
    const caption = 190;
    return {
      photo: { x: px + 40, y: py + 40, w: pw - 80, h: ph - 40 - caption, shape: 'rect' },
      titleSlot: { x: px + 50, y: py + ph - caption + 2, w: pw - 100, h: caption - 30, align: 'center', size: 96 },
      text: {
        x: w / 2,
        maxW: 800,
        align: 'center',
        top: py + ph + h * 0.04,
        bottom: h * 0.945,
        sizes: { title: 0, message: 42, sender: 58, signature: 30 },
        maxLines: { message: 4 },
      },
    };
  },
  paintBackground(c) {
    const { ctx, w, h, p } = c;
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, p.bg[0]);
    g.addColorStop(0.55, p.bg[1]);
    g.addColorStop(1, p.bg[2]);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    // trame de petits points
    ctx.fillStyle = rgba(p.accent, 0.07);
    for (let y = 40; y < h; y += 46) {
      for (let x = ((y / 46) % 2) * 23 + 20; x < w; x += 46) {
        ctx.beginPath();
        ctx.arc(x, y, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  },
  paintBack(c) {
    const { ctx, w, h, p, layout } = c;
    // guirlande de fanions
    const cols = ornamentColors(c);
    const y0 = h * 0.03;
    const sag = h * 0.05;
    ctx.strokeStyle = rgba(mix(p.text, '#000000', 0.2), 0.7);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-10, y0);
    ctx.quadraticCurveTo(w / 2, y0 + sag * 2, w + 10, y0);
    ctx.stroke();
    const n = 11;
    for (let i = 0; i < n; i++) {
      const t = (i + 0.7) / (n + 0.4);
      const [x, y] = quadPoint(-10, y0, w / 2, y0 + sag * 2, w + 10, y0, t);
      ctx.fillStyle = cols[i % cols.length];
      ctx.beginPath();
      ctx.moveTo(x - 36, y - 1);
      ctx.lineTo(x + 36, y - 1);
      ctx.lineTo(x, y + 86);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.18)';
      ctx.beginPath();
      ctx.moveTo(x - 36, y - 1);
      ctx.lineTo(x, y - 1);
      ctx.lineTo(x, y + 86);
      ctx.closePath();
      ctx.fill();
    }
    // papier du polaroid
    const px = layout.photo.x - 40;
    const py = layout.photo.y - 40;
    const pw = layout.photo.w + 80;
    const ph = (layout.titleSlot ? layout.titleSlot.y + layout.titleSlot.h + 28 : layout.photo.y + layout.photo.h) - py;
    ctx.save();
    ctx.shadowColor = 'rgba(40,20,10,0.38)';
    ctx.shadowBlur = 46;
    ctx.shadowOffsetY = 22;
    ctx.fillStyle = '#fffdf8';
    ctx.fillRect(px, py, pw, ph);
    ctx.restore();
    ctx.fillStyle = '#fffdf8';
    ctx.fillRect(px, py, pw, ph);
  },
  paintFront(c) {
    const { ctx, p, layout } = c;
    const px = layout.photo.x - 40;
    const py = layout.photo.y - 40;
    const pw = layout.photo.w + 80;
    // rubans adhésifs
    for (const [x, rot] of [
      [px + 40, -0.5],
      [px + pw - 40, 0.5],
    ] as [number, number][]) {
      ctx.save();
      ctx.translate(x, py + 6);
      ctx.rotate(rot);
      ctx.fillStyle = rgba(p.accent2, 0.7);
      ctx.fillRect(-60, -20, 120, 40);
      ctx.restore();
    }
    sparkle(ctx, px + pw - 16, py + layout.photo.h + 30, 22, p.accent2, 0.9);
  },
};

export default noelFamille;
