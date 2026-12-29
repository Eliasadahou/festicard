import { useEffect, useRef } from 'react';
import type { EventKind } from '../../types';
import { TEMPLATES } from '../../templates';
import { TemplateThumb } from '../TemplateThumb';

interface Props {
  currentId: string;
  event: EventKind;
  onEvent: (e: EventKind) => void;
  onSelect: (id: string) => void;
}

const EVENTS: { id: EventKind; label: string }[] = [
  { id: 'noel', label: 'Noël 2026' },
  { id: 'nouvel-an', label: 'Nouvel An 2027' },
];

/** Barre de choix du modèle (en haut de l'éditeur) : défile horizontalement, ultra tactile. */
export function TemplateRail({ currentId, event, onEvent, onSelect }: Props) {
  const list = TEMPLATES.filter((t) => t.event === event);
  const activeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  }, [currentId, event]);

  return (
    <div className="border-b border-white/10 bg-nuit-950/60 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-2.5 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2" role="tablist" aria-label="Événement">
          {EVENTS.map((e) => (
            <button
              key={e.id}
              role="tab"
              aria-selected={event === e.id}
              onClick={() => onEvent(e.id)}
              className={`chip ${event === e.id ? 'chip-active' : ''}`}
            >
              {e.label}
            </button>
          ))}
          <span className="ml-auto hidden text-xs text-neige/45 sm:block">{list.length} modèles</span>
        </div>
        <div className="scroll-x -mx-4 flex gap-3 overflow-x-auto px-4 pb-1 sm:-mx-6 sm:px-6" role="listbox" aria-label="Modèles">
          {list.map((t) => {
            const active = t.id === currentId;
            return (
              <button
                key={t.id}
                ref={active ? activeRef : undefined}
                role="option"
                aria-selected={active}
                onClick={() => onSelect(t.id)}
                className={`group w-[76px] shrink-0 text-left transition-transform active:scale-95 sm:w-[88px] ${active ? '' : 'opacity-80 hover:opacity-100'}`}
              >
                <div className={`overflow-hidden rounded-xl ring-2 transition-shadow ${active ? 'ring-or-500 shadow-glow' : 'ring-white/10 group-hover:ring-white/30'}`}>
                  <TemplateThumb templateId={t.id} resolution={220} className="block h-auto w-full" label={t.name} />
                </div>
                <span className={`mt-1.5 block truncate text-[11px] ${active ? 'text-or-300' : 'text-neige/60'}`}>{t.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
