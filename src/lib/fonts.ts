/** Familles utilisées dans le Canvas (chargées localement via @fontsource, aucun appel externe). */
export const FONT = {
  playfair: '"Playfair Display", Georgia, serif',
  dm: '"DM Sans", system-ui, -apple-system, "Segoe UI", sans-serif',
  script: '"Great Vibes", "Snell Roundhand", cursive',
  cormorant: '"Cormorant Garamond", Georgia, serif',
  cinzel: '"Cinzel", Georgia, serif',
  hand: '"Dancing Script", "Snell Roundhand", cursive',
} as const;

const SPECS = [
  '400 40px "Playfair Display"',
  '600 40px "Playfair Display"',
  '700 40px "Playfair Display"',
  'italic 400 40px "Playfair Display"',
  'italic 600 40px "Playfair Display"',
  'italic 700 40px "Playfair Display"',
  '400 40px "DM Sans"',
  '500 40px "DM Sans"',
  '700 40px "DM Sans"',
  '400 40px "Great Vibes"',
  '500 40px "Cormorant Garamond"',
  '600 40px "Cormorant Garamond"',
  'italic 500 40px "Cormorant Garamond"',
  'italic 600 40px "Cormorant Garamond"',
  '400 40px "Cinzel"',
  '600 40px "Cinzel"',
  '700 40px "Cinzel"',
  '600 40px "Dancing Script"',
  '700 40px "Dancing Script"',
];

let pending: Promise<void> | null = null;

/** Attend que toutes les polices du Canvas soient prêtes (indispensable avant un export). */
export function ensureFonts(): Promise<void> {
  if (typeof document === 'undefined' || !document.fonts) return Promise.resolve();
  if (!pending) {
    const load = Promise.all(SPECS.map((s) => document.fonts.load(s, 'Aéèê2027 Noël'))).then(() => undefined);
    const timeout = new Promise<void>((resolve) => setTimeout(resolve, 5000));
    pending = Promise.race([load, timeout]).then(() => document.fonts.ready).then(() => undefined);
  }
  return pending;
}
