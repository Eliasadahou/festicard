import type { EventKind } from '../types';

export const EVENT_INFO: Record<EventKind, { label: string; year: number; file: string; share: string }> = {
  noel: { label: 'Noël 2026', year: 2026, file: 'FestiCard-Noel-2026', share: 'Noël' },
  'nouvel-an': { label: 'Nouvel An 2027', year: 2027, file: 'FestiCard-Nouvel-An-2027', share: 'Nouvel An' },
};

export const TITLE_PRESETS: Record<EventKind, string[]> = {
  noel: ['Joyeux Noël !', 'Bonnes fêtes !', 'Noël magique', 'Merry Christmas'],
  'nouvel-an': ['Bonne et heureuse année 2027 !', 'Bonne année 2027 !', 'Cap sur 2027 !', 'Heureuse année 2027'],
};

export const MESSAGE_PRESETS: Record<EventKind, string[]> = {
  noel: [
    'Que la paix et l’amour remplissent vos cœurs.',
    'Que la magie de Noël illumine votre maison.',
    'Que Dieu vous bénisse et vous garde.',
    'Joyeux Noël à vous et à tous ceux que vous aimez !',
  ],
  'nouvel-an': [
    '365 jours de bonheur, de paix et de réussite.',
    'Que cette nouvelle année t’apporte de nouvelles opportunités.',
    'Une nouvelle année, de nouveaux rêves, de nouvelles victoires.',
    'Que 2027 vous comble de joie, de santé et de belles surprises.',
  ],
};

export const SIGNATURE_PRESETS: string[] = ['Avec tout mon amour', 'Avec toute mon affection', 'Avec ma gratitude', 'Votre famille'];

export function isPreset(text: string): boolean {
  const all = [
    ...TITLE_PRESETS.noel,
    ...TITLE_PRESETS['nouvel-an'],
    ...MESSAGE_PRESETS.noel,
    ...MESSAGE_PRESETS['nouvel-an'],
  ];
  return all.includes(text.trim());
}
