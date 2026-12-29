import { useCallback, useReducer } from 'react';
import type { CardState, DecorId, FormatId, FrameKind, PhotoState } from '../types';
import { createInitialState, defaultMessage, defaultTitle } from '../lib/cardState';
import { getTemplate } from '../templates';
import { isPreset } from '../lib/presets';

type TextField = 'title' | 'message' | 'sender' | 'signature';

type Action =
  | { type: 'template'; id: string }
  | { type: 'format'; format: FormatId }
  | { type: 'text'; field: TextField; value: string }
  | { type: 'palette'; index: number }
  | { type: 'decor'; id: DecorId }
  | { type: 'frame'; frame: FrameKind }
  | { type: 'offset'; value: number }
  | { type: 'photo'; photo: PhotoState }
  | { type: 'photoAdjust'; patch: Partial<Pick<PhotoState, 'x' | 'y' | 'zoom'>> }
  | { type: 'photoClear' }
  | { type: 'reset'; id: string; format: FormatId };

function reducer(state: CardState, action: Action): CardState {
  switch (action.type) {
    case 'template': {
      const prev = getTemplate(state.templateId);
      const next = getTemplate(action.id);
      let { title, message } = state;
      if (prev.event !== next.event) {
        // Les textes encore « standards » suivent l'événement ; les textes personnalisés sont conservés.
        if (isPreset(title) || !title.trim()) title = defaultTitle(next.event);
        if (isPreset(message) || !message.trim()) message = defaultMessage(next.event);
      }
      return {
        ...state,
        templateId: next.id,
        paletteIndex: 0,
        title,
        message,
        decors: [...next.defaultDecors],
        frame: next.defaultFrame,
        photo: state.photo ? { ...state.photo, x: 0, y: 0 } : null,
      };
    }
    case 'format':
      return { ...state, format: action.format };
    case 'text':
      return { ...state, [action.field]: action.value };
    case 'palette':
      return { ...state, paletteIndex: action.index };
    case 'decor':
      return {
        ...state,
        decors: state.decors.includes(action.id) ? state.decors.filter((d) => d !== action.id) : [...state.decors, action.id],
      };
    case 'frame':
      return { ...state, frame: action.frame };
    case 'offset':
      return { ...state, textOffset: action.value };
    case 'photo':
      return { ...state, photo: action.photo };
    case 'photoAdjust':
      return state.photo ? { ...state, photo: { ...state.photo, ...action.patch } } : state;
    case 'photoClear':
      return { ...state, photo: null };
    case 'reset':
      return createInitialState(action.id, action.format);
  }
}

export function useCardEditor(initialTemplate: string) {
  const [state, dispatch] = useReducer(reducer, initialTemplate, (id) => createInitialState(id));

  const api = {
    setTemplate: useCallback((id: string) => dispatch({ type: 'template', id }), []),
    setFormat: useCallback((format: FormatId) => dispatch({ type: 'format', format }), []),
    setText: useCallback((field: TextField, value: string) => dispatch({ type: 'text', field, value }), []),
    setPalette: useCallback((index: number) => dispatch({ type: 'palette', index }), []),
    toggleDecor: useCallback((id: DecorId) => dispatch({ type: 'decor', id }), []),
    setFrame: useCallback((frame: FrameKind) => dispatch({ type: 'frame', frame }), []),
    setOffset: useCallback((value: number) => dispatch({ type: 'offset', value }), []),
    setPhoto: useCallback((photo: PhotoState) => dispatch({ type: 'photo', photo }), []),
    adjustPhoto: useCallback((patch: Partial<Pick<PhotoState, 'x' | 'y' | 'zoom'>>) => dispatch({ type: 'photoAdjust', patch }), []),
    clearPhoto: useCallback(() => dispatch({ type: 'photoClear' }), []),
    reset: useCallback((id: string, format: FormatId) => dispatch({ type: 'reset', id, format }), []),
  };
  return { state, ...api };
}
