import type { PhotoState } from '../types';

export const MAX_FILE_BYTES = 15 * 1024 * 1024; // 15 Mo
const MAX_SIDE = 2400; // côté max conservé en mémoire (allège les très grosses photos)
const ACCEPTED = ['image/jpeg', 'image/png', 'image/webp'];
const ACCEPTED_EXT = /\.(jpe?g|png|webp)$/i;

export class PhotoError extends Error {}

export function validatePhotoFile(file: File): void {
  const okType = ACCEPTED.includes(file.type) || (!file.type && ACCEPTED_EXT.test(file.name));
  if (!okType) {
    if (/heic|heif/i.test(file.type + file.name)) {
      throw new PhotoError('Le format HEIC n’est pas pris en charge. Choisis une photo JPEG, PNG ou WebP.');
    }
    throw new PhotoError('Format non accepté. Choisis une photo JPEG, PNG ou WebP.');
  }
  if (file.size > MAX_FILE_BYTES) {
    throw new PhotoError('Cette photo est trop lourde (15 Mo maximum). Choisis-en une plus légère.');
  }
  if (file.size === 0) throw new PhotoError('Ce fichier est vide.');
}

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new PhotoError('Impossible de lire cette image. Essaie une autre photo.'));
    img.src = url;
  });
}

/**
 * Lit la photo localement (URL d'objet du navigateur, aucun envoi réseau),
 * puis la copie dans un canvas redimensionné : l'orientation EXIF est ainsi « figée »
 * et les très grosses photos ne saturent pas la mémoire des téléphones modestes.
 */
export async function loadPhoto(file: File): Promise<PhotoState> {
  validatePhotoFile(file);
  const url = URL.createObjectURL(file);
  try {
    const img = await loadImage(url);
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    if (!iw || !ih) throw new PhotoError('Cette image semble corrompue.');
    const k = Math.min(1, MAX_SIDE / Math.max(iw, ih));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(iw * k));
    canvas.height = Math.max(1, Math.round(ih * k));
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new PhotoError('Ton navigateur ne permet pas de traiter les images.');
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return { source: canvas, name: file.name, x: 0, y: 0, zoom: 1 };
  } finally {
    URL.revokeObjectURL(url);
  }
}
