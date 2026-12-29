import type { Category, EventKind, TemplateDef } from '../types';
import noelClassique from './noelClassique';
import noelArgent from './noelArgent';
import noelForet from './noelForet';
import noelMinimal from './noelMinimal';
import noelFamille from './noelFamille';
import noelNativite from './noelNativite';
import noelRomantique from './noelRomantique';
import noelLuxe from './noelLuxe';
import nouvelAnNoirOr from './nouvelAnNoirOr';
import nouvelAnBleuNuit from './nouvelAnBleuNuit';
import nouvelAnFeux from './nouvelAnFeux';
import nouvelAnMinimal from './nouvelAnMinimal';

export const TEMPLATES: TemplateDef[] = [
  noelClassique,
  noelArgent,
  noelForet,
  noelMinimal,
  noelFamille,
  noelNativite,
  noelRomantique,
  noelLuxe,
  nouvelAnNoirOr,
  nouvelAnBleuNuit,
  nouvelAnFeux,
  nouvelAnMinimal,
];

export const CATEGORIES: Category[] = ['Noël', 'Nouvel An', 'Famille', 'Amour', 'Amis', 'Élégant', 'Religieux', 'Minimaliste'];

export function getTemplate(id: string): TemplateDef {
  return TEMPLATES.find((t) => t.id === id) ?? TEMPLATES[0];
}

export function templatesFor(event: EventKind): TemplateDef[] {
  return TEMPLATES.filter((t) => t.event === event);
}

export function templatesIn(category: Category | 'Tous'): TemplateDef[] {
  return category === 'Tous' ? TEMPLATES : TEMPLATES.filter((t) => t.categories.includes(category));
}
