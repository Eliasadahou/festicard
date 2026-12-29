import type { CardState } from '../types';
import { ensureFonts } from './fonts';
import { FORMATS, renderCard } from './render';
import { EVENT_INFO } from './presets';
import { getTemplate } from '../templates';

/** Compose la vraie image finale (1080 × 1350 ou 1080 × 1920), indépendante de l'écran. */
export async function exportCanvas(state: CardState): Promise<HTMLCanvasElement> {
  await ensureFonts();
  const { w, h } = FORMATS[state.format];
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas indisponible');
  renderCard(ctx, state, { scale: 1, placeholder: 'clean' });
  return canvas;
}

export function canvasToBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('Export impossible'))), 'image/png');
  });
}

export async function exportBlob(state: CardState): Promise<Blob> {
  return canvasToBlob(await exportCanvas(state));
}

export function fileNameFor(state: CardState): string {
  const base = EVENT_INFO[getTemplate(state.templateId).event].file;
  return `${base}${state.format === 'story' ? '-Story' : ''}.png`;
}

export function isIOS(): boolean {
  const ua = navigator.userAgent;
  return /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

/** Téléchargement par lien (Android, ordinateur, iOS récent). */
export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

export function canShareFile(file: File): boolean {
  return typeof navigator !== 'undefined' && typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] });
}

export type SaveResult = 'downloaded' | 'shared' | 'cancelled';

/**
 * Enregistre la carte. Sur iPhone/iPad, la feuille de partage native propose « Enregistrer l'image » (le plus fiable) ;
 * ailleurs on déclenche un vrai téléchargement.
 */
export async function saveCard(blob: Blob, filename: string): Promise<SaveResult> {
  const file = new File([blob], filename, { type: 'image/png' });
  if (isIOS() && canShareFile(file)) {
    try {
      await navigator.share({ files: [file] });
      return 'shared';
    } catch (e) {
      if ((e as DOMException).name === 'AbortError') return 'cancelled';
    }
  }
  downloadBlob(blob, filename);
  return 'downloaded';
}
