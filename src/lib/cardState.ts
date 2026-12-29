import type { CardState, EventKind, FormatId } from '../types';
import { getTemplate } from '../templates';
import { MESSAGE_PRESETS, TITLE_PRESETS } from './presets';

export function defaultTitle(event: EventKind): string {
  return TITLE_PRESETS[event][0];
}

export function defaultMessage(event: EventKind): string {
  return MESSAGE_PRESETS[event][0];
}

export function createInitialState(templateId: string, format: FormatId = 'feed'): CardState {
  const tpl = getTemplate(templateId);
  return {
    templateId: tpl.id,
    paletteIndex: 0,
    format,
    title: defaultTitle(tpl.event),
    message: defaultMessage(tpl.event),
    sender: '',
    signature: '',
    textOffset: 0,
    decors: [...tpl.defaultDecors],
    frame: tpl.defaultFrame,
    photo: null,
  };
}

/** État d'exemple pour les miniatures (nom factice, jamais envoyé nulle part). */
export function createSampleState(templateId: string, format: FormatId = 'feed'): CardState {
  return { ...createInitialState(templateId, format), sender: 'Camille', signature: 'Avec tout mon amour' };
}
