import type { TemplateDef } from '../types';
import { FONT } from '../lib/fonts';
import { rgba } from '../lib/draw';

const nouvelAnMinimal: TemplateDef = {
  id: 'nouvel-an-minimal',
  name: 'Studio 2027',
  subtitle: 'Typographie XXL, bloc de couleur, zéro bruit',
  event: 'nouvel-an',
  categories: ['Nouvel An', 'Minimaliste', 'Amis'],
  palettes: [
    {
      id: 'orange',
      name: 'Blanc & orange',
      bg: ['#fbfaf6', '#fbfaf6', '#fbfaf6'],
      accent: '#ff5a36',
      accent2: '#111111',
      text: '#111111',
      muted: '#666660',
    },
    {
      id: 'lime',
      name: 'Noir & lime',
      bg: ['#0f0f0f', '#0f0f0f', '#0f0f0f'],
      accent: '#d7ff3a',
      accent2: '#ffffff',
      text: '#f5f5f2',
      muted: '#9b9b94',
    },
    {
      id: 'bleu',
      name: 'Brume & bleu',
      bg: ['#eef1ff', '#eef1ff', '#eef1ff'],
      accent: '#3c4cff',
      accent2: '#0b1033',
      text: '#0b1033',
      muted: '#5a6086',
    },
  ],
  decors: ['confetti', 'particles', 'stars', 'fireworks'],
  defaultDecors: [],
  frames: ['none', 'fine', 'thick'],
  defaultFrame: 'none',
  type: {
    title: { family: FONT.dm, weight: 700, color: 'text', lineHeight: 1.06 },
    message: { family: FONT.dm, weight: 400, color: 'muted', lineHeight: 1.4 },
    sender: { family: FONT.dm, weight: 700, color: 'accent', upper: true, spacing: 5 },
    signature: { family: FONT.dm, weight: 400, color: 'muted' },
  },
  layout(w, h) {
    const ph = h * 0.4;
    const y = h * 0.2;
    return {
      photo: { x: 110, y, w: w - 220 - 28, h: ph, shape: 'rect' },
      text: {
        x: 110,
        maxW: w - 220,
        align: 'left',
        top: y + ph + 28 + 52,
        bottom: h - 100,
        valign: 'top',
        sizes: { title: 78, message: 38, sender: 28, signature: 30 },
        maxLines: { title: 2, message: 3 },
      },
    };
  },
  paintBackground(c) {
    const { ctx, w, h, p } = c;
    ctx.fillStyle = p.bg[1];
    ctx.fillRect(0, 0, w, h);
    // grille de points discrète
    ctx.fillStyle = rgba(p.text, 0.1);
    for (let y = 60; y < h; y += 54) for (let x = 60; x < w; x += 54) ctx.fillRect(x, y, 3, 3);
    // 2027 monumental
    ctx.fillStyle = p.text;
    ctx.font = `700 ${Math.round(w * 0.27)}px ${FONT.dm}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('2027', 96, h * 0.125);
  },
  paintBack(c) {
    const { ctx, p, layout } = c;
    const { x, y, w, h } = layout.photo;
    ctx.fillStyle = p.accent;
    ctx.fillRect(x + 28, y + 28, w, h);
  },
};

export default nouvelAnMinimal;
