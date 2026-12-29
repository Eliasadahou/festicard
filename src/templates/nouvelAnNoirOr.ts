import type { TemplateDef } from '../types';
import { FONT } from '../lib/fonts';
import { glow, linearGradient, rgba, verticalBg } from '../lib/draw';

const nouvelAnNoirOr: TemplateDef = {
  id: 'nouvel-an-noir-or',
  name: 'Noir & Or',
  subtitle: 'Soirée de gala, 2027 en lettres d’or',
  event: 'nouvel-an',
  categories: ['Nouvel An', 'Élégant', 'Amis'],
  palettes: [
    {
      id: 'noir-or',
      name: 'Noir & or',
      bg: ['#1c1810', '#0b0a07', '#030302'],
      accent: '#e3c27d',
      accent2: '#fbeec4',
      text: '#f6efe0',
      muted: '#b9ab8c',
      ornaments: ['#e3c27d', '#fbeec4', '#ffffff'],
    },
    {
      id: 'noir-rose',
      name: 'Noir & rose doré',
      bg: ['#241512', '#0f0907', '#040202'],
      accent: '#e8b49c',
      accent2: '#ffe0d2',
      text: '#fbeee8',
      muted: '#c4a398',
      ornaments: ['#e8b49c', '#ffe0d2', '#ffffff'],
    },
    {
      id: 'noir-argent',
      name: 'Noir & argent',
      bg: ['#1a1c20', '#0b0c0e', '#030304'],
      accent: '#cfd6e0',
      accent2: '#ffffff',
      text: '#f2f4f8',
      muted: '#a0a7b3',
      ornaments: ['#cfd6e0', '#ffffff', '#9fb0c8'],
    },
  ],
  decors: ['confetti', 'particles', 'stars', 'fireworks', 'bokeh', 'lights'],
  defaultDecors: ['confetti', 'particles'],
  frames: ['double', 'fine', 'thick', 'glow', 'none'],
  defaultFrame: 'double',
  type: {
    title: { family: FONT.playfair, weight: 700, italic: true, color: 'accent', gradient: true, lineHeight: 1.12 },
    message: { family: FONT.dm, weight: 400, color: 'text', lineHeight: 1.38 },
    sender: { family: FONT.cinzel, weight: 600, color: 'accent', spacing: 5 },
    signature: { family: FONT.dm, weight: 400, color: 'muted' },
  },
  layout(w, h) {
    const pw = 580;
    const ph = h * 0.34;
    return {
      photo: { x: (w - pw) / 2, y: h * 0.235, w: pw, h: ph, shape: 'oval' },
      text: {
        x: w / 2,
        maxW: 840,
        align: 'center',
        top: h * 0.235 + ph + h * 0.05,
        bottom: h * 0.925,
        sizes: { title: 96, message: 44, sender: 32, signature: 30 },
        maxLines: { title: 2, message: 4 },
      },
    };
  },
  paintBackground(c) {
    const { ctx, w, h, p } = c;
    verticalBg(ctx, w, h, p);
    glow(ctx, w / 2, h * 0.28, 600, p.accent, 0.16);
  },
  paintBack(c) {
    const { ctx, w, h, p } = c;
    // « 2027 » monumental, partiellement masqué par la photo
    ctx.save();
    ctx.font = `700 ${Math.round(w * 0.4)}px ${FONT.playfair}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const cy = h * 0.165;
    ctx.fillStyle = linearGradient(ctx, 0, cy - 150, 0, cy + 150, [
      [0, p.accent2],
      [0.5, p.accent],
      [1, rgba(p.accent, 0.55)],
    ]);
    ctx.globalAlpha = 0.9;
    ctx.fillText('2027', w / 2, cy);
    ctx.restore();
    // filets
    ctx.strokeStyle = rgba(p.accent, 0.5);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(90, h * 0.065);
    ctx.lineTo(w - 90, h * 0.065);
    ctx.moveTo(90, h * 0.935 + 40);
    ctx.lineTo(w - 90, h * 0.935 + 40);
    ctx.stroke();
  },
};

export default nouvelAnNoirOr;
