import type { CardState } from '../types';
import { getTemplate } from '../templates';
import { EVENT_INFO } from './presets';
import { canShareFile } from './export';

export function appUrl(): string {
  return typeof location !== 'undefined' ? `${location.origin}/` : '';
}

/** Texte de vœux prêt à copier ou à envoyer, avec le lien du site pour que les gens puissent venir créer leur carte. */
export function shareMessage(state: CardState, withLink = true): string {
  const event = EVENT_INFO[getTemplate(state.templateId).event];
  const parts = [state.title.trim(), state.message.trim()].filter(Boolean);
  let text = parts.join('\n');
  const who = [state.signature.trim(), state.sender.trim()].filter(Boolean).join(' ');
  if (who) text += `\n\n${who}`;
  if (!text) text = event.label;
  if (withLink) text += `\n\n🎁 Crée ta propre carte de vœux gratuitement : ${appUrl()}`;
  return text;
}

export function whatsappUrl(text: string): string {
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* on tente le plan B */
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}

export function canNativeShare(file: File): boolean {
  return typeof navigator.share === 'function' && canShareFile(file);
}

export async function nativeShare(file: File, text: string): Promise<'shared' | 'cancelled'> {
  try {
    await navigator.share({ files: [file], text, title: 'Ma carte FestiCard' });
    return 'shared';
  } catch (e) {
    if ((e as DOMException).name === 'AbortError') return 'cancelled';
    throw e;
  }
}