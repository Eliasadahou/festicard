import type { TemplateDef } from '../types';
import { FONT } from '../lib/fonts';
import { spacedText, starPath } from '../lib/draw';

const noelMinimal: TemplateDef = {
  id: 'noel-minimal',
  name: 'Noël Épuré',
  subtitle: 'Une photo, des mots, rien de plus',
  event: 'noel',
  categories: ['Noël', 'Minimaliste'],
  palettes: [
    {
      id: 'lin',
      name: 'Lin & rouge',
      bg: ['#f8f3ea', '#f3ece0', '#eae0cf'],
      accent: '#b3202f',
      accent2: '#b3202f',
      text: '#1d1a17',
      muted: '#6c645b',
    },
    {
      id: 'sauge',
      name: 'Sauge & sapin',
      bg: ['#eef2ea', '#e4eadf', '#d5ddcd'],
      accent: '#1f5a3a',
      accent2: '#1f5a3a',
      text: '#16231b',
      muted: '#586a5d',
    },
    {
      id: 'ardoise',
      name: 'Ardoise & or',
      bg: ['#1f2328', '#181b1f', '#101215'],
      accent: '#e3c27d',
      accent2: '#f3dca4',
      text: '#f4f1ea',
      muted: '#a3a39e',
    },
  ],
  decors: ['snow', 'particles', 'stars', 'flakes'],
  defaultDecors: [],
  frames: ['none', 'fine', 'thick'],
  defaultFrame: 'none',
  type: {
    title: { family: FONT.dm, weight: 700, color: 'text', lineHeight: 1.08 },
    message: { family: FONT.dm, weight: 400, color: 'muted', lineHeight: 1.4 },
    sender: { family: FONT.dm, weight: 700, color: 'accent', upper: true, spacing: 5 },
    signature: { family: FONT.dm, weight: 400, color: 'muted' },
  },
  layout(w, h) {
    return {
      photo: { x: 90, y: 128, w: w - 180, h: h * 0.5, shape: 'rect' },
      text: {
        x: 90,
        maxW: w - 180,
        align: 'left',
        top: 128 + h * 0.5 + 56,
        bottom: h - 110,
        valign: 'top',
        sizes: { title: 84, message: 40, sender: 28, signature: 30 },
        maxLines: { title: 2, message: 4 },
      },
    };
  },
  paintBackground(c) {
    const { ctx, w, h, p } = c;
    ctx.fillStyle = p.bg[1];
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = p.accent;
    ctx.font = `700 24px ${FONT.dm}`;
    ctx.textBaseline = 'middle';
    spacedText(ctx, 'NOËL · 2026', 90, 74, 7, 'left');
    ctx.fillRect(w - 90 - 60, 73, 60, 2);
    // étoile discrète
    ctx.fillStyle = p.accent;
    starPath(ctx, w - 90 - 14, h - 90, 5, 20, 8);
    ctx.fill();
  },
};

export default noelMinimal;
