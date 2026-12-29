import type { TemplateDef } from '../types';
import { FONT } from '../lib/fonts';
import { glow, linearGradient, mix, rgba, sparkle, starPath } from '../lib/draw';

const noelNativite: TemplateDef = {
  id: 'noel-nativite',
  name: 'Nuit de Bethléem',
  subtitle: 'La Nativité, sous l’étoile',
  event: 'noel',
  categories: ['Noël', 'Religieux', 'Famille'],
  palettes: [
    {
      id: 'bethleem',
      name: 'Nuit de Bethléem',
      bg: ['#2a4c8f', '#14295c', '#070f2a'],
      accent: '#f0cf85',
      accent2: '#fff1c9',
      text: '#eef3ff',
      muted: '#b8c6e6',
      ornaments: ['#f0cf85', '#fff1c9'],
    },
    {
      id: 'aube',
      name: 'Aube dorée',
      bg: ['#5a3a7a', '#32204f', '#150d2b'],
      accent: '#ffcf87',
      accent2: '#fff0cf',
      text: '#fbefe6',
      muted: '#d9c3d6',
      ornaments: ['#ffcf87', '#fff0cf'],
    },
    {
      id: 'minuit',
      name: 'Minuit argenté',
      bg: ['#2b3a52', '#18222f', '#0a0f17'],
      accent: '#dfe8f5',
      accent2: '#ffffff',
      text: '#eef2f8',
      muted: '#a8b4c6',
      ornaments: ['#dfe8f5', '#ffffff'],
    },
  ],
  decors: ['stars', 'particles', 'snow', 'bokeh', 'lights'],
  defaultDecors: ['stars', 'particles'],
  frames: ['thick', 'double', 'glow', 'fine', 'none'],
  defaultFrame: 'double',
  type: {
    title: { family: FONT.playfair, weight: 700, italic: true, color: 'accent', gradient: true, lineHeight: 1.12 },
    message: { family: FONT.cormorant, weight: 600, italic: true, color: 'text', lineHeight: 1.25 },
    sender: { family: FONT.cinzel, weight: 600, color: 'accent2', spacing: 3 },
    signature: { family: FONT.cormorant, weight: 500, italic: true, color: 'muted' },
  },
  layout(w, h) {
    const pw = 470;
    return {
      photo: { x: (w - pw) / 2, y: h * 0.135, w: pw, h: h * 0.285, shape: 'arch' },
      text: {
        x: w / 2,
        maxW: 840,
        align: 'center',
        top: h * 0.625,
        bottom: h * 0.935,
        sizes: { title: 92, message: 46, sender: 34, signature: 32 },
        maxLines: { title: 2, message: 4 },
      },
    };
  },
  paintBackground(c) {
    const { ctx, w, h, p } = c;
    ctx.fillStyle = linearGradient(ctx, 0, 0, 0, h, [
      [0, p.bg[2]],
      [0.45, p.bg[1]],
      [0.62, mix(p.bg[0], p.accent, 0.22)],
      [1, p.bg[2]],
    ]);
    ctx.fillRect(0, 0, w, h);
  },
  paintBack(c) {
    const { ctx, w, h, p } = c;
    const sc = 0.95 + (0.2 * (h - 1350)) / 570;
    const cx = w / 2;
    const ground = h * 0.6;

    // étoile de Bethléem
    const sx = cx;
    const sy = h * 0.065;
    glow(ctx, sx, sy, 230, p.accent2, 0.45);
    ctx.strokeStyle = rgba(p.accent2, 0.5);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(sx - 230, sy);
    ctx.lineTo(sx + 230, sy);
    ctx.moveTo(sx, sy - 70);
    ctx.lineTo(sx, sy + 150);
    ctx.stroke();
    ctx.fillStyle = p.accent2;
    starPath(ctx, sx, sy, 8, 54, 14, -Math.PI / 2);
    ctx.fill();
    sparkle(ctx, sx, sy, 78, '#ffffff', 0.95);

    // lueur chaude à l'horizon
    glow(ctx, cx, ground - 40 * sc, 420 * sc, '#ffb04a', 0.3);

    // collines lointaines
    const dark = mix(p.bg[2], '#000000', 0.55);
    ctx.fillStyle = mix(p.bg[1], '#000000', 0.5);
    ctx.beginPath();
    ctx.moveTo(0, ground - 30);
    ctx.bezierCurveTo(w * 0.15, ground - 120 * sc, w * 0.3, ground - 20, w * 0.45, ground - 55 * sc);
    ctx.bezierCurveTo(w * 0.6, ground - 95 * sc, w * 0.8, ground - 20, w, ground - 70 * sc);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(0, ground + 6);
    ctx.bezierCurveTo(w * 0.25, ground - 30 * sc, w * 0.7, ground + 14, w, ground - 16 * sc);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    // étable
    ctx.fillStyle = dark;
    const sw = 190 * sc;
    const sh = 170 * sc;
    ctx.fillRect(cx - sw * 0.82, ground - sh, 14 * sc, sh + 6);
    ctx.fillRect(cx + sw * 0.82 - 14 * sc, ground - sh, 14 * sc, sh + 6);
    ctx.beginPath();
    ctx.moveTo(cx - sw * 1.08, ground - sh + 6);
    ctx.lineTo(cx, ground - sh - 105 * sc);
    ctx.lineTo(cx + sw * 1.08, ground - sh + 6);
    ctx.lineTo(cx + sw * 1.0, ground - sh + 24 * sc);
    ctx.lineTo(cx, ground - sh - 78 * sc);
    ctx.lineTo(cx - sw * 1.0, ground - sh + 24 * sc);
    ctx.closePath();
    ctx.fill();

    // crèche + enfant lumineux
    glow(ctx, cx, ground - 38 * sc, 90 * sc, '#ffe6a6', 0.95);
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(cx - 52 * sc, ground - 30 * sc);
    ctx.lineTo(cx + 52 * sc, ground - 30 * sc);
    ctx.lineTo(cx + 40 * sc, ground + 2);
    ctx.lineTo(cx - 40 * sc, ground + 2);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffe9b0';
    ctx.beginPath();
    ctx.ellipse(cx, ground - 36 * sc, 34 * sc, 10 * sc, 0, 0, Math.PI * 2);
    ctx.fill();

    // Marie (agenouillée) et Joseph (debout)
    ctx.fillStyle = '#050914';
    const mx = cx - 92 * sc;
    ctx.beginPath();
    ctx.ellipse(mx, ground - 36 * sc, 34 * sc, 40 * sc, 0, Math.PI, 0);
    ctx.lineTo(mx + 34 * sc, ground + 2);
    ctx.lineTo(mx - 34 * sc, ground + 2);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.arc(mx + 8 * sc, ground - 86 * sc, 15 * sc, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(mx - 6 * sc, ground - 100 * sc);
    ctx.quadraticCurveTo(mx + 34 * sc, ground - 102 * sc, mx + 30 * sc, ground - 58 * sc);
    ctx.lineTo(mx - 20 * sc, ground - 52 * sc);
    ctx.closePath();
    ctx.fill();

    const jx = cx + 100 * sc;
    ctx.beginPath();
    ctx.moveTo(jx - 24 * sc, ground + 2);
    ctx.lineTo(jx - 12 * sc, ground - 112 * sc);
    ctx.lineTo(jx + 12 * sc, ground - 112 * sc);
    ctx.lineTo(jx + 26 * sc, ground + 2);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.arc(jx, ground - 136 * sc, 16 * sc, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 6 * sc;
    ctx.strokeStyle = '#050914';
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(jx + 42 * sc, ground + 2);
    ctx.lineTo(jx + 42 * sc, ground - 190 * sc);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(jx + 30 * sc, ground - 190 * sc, 14 * sc, -0.4, Math.PI * 1.1, true);
    ctx.stroke();
  },
};

export default noelNativite;
