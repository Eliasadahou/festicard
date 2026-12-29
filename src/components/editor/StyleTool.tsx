import { Check } from 'lucide-react';
import type { CardState, DecorId, TemplateDef } from '../../types';
import { DECOR_LABELS } from '../../lib/decor';

interface Props {
  state: CardState;
  tpl: TemplateDef;
  onPalette: (i: number) => void;
  onDecor: (d: DecorId) => void;
}

export function StyleTool({ state, tpl, onPalette, onDecor }: Props) {
  return (
    <div className="space-y-7">
      <div>
        <span className="label">Couleurs du modèle</span>
        <div className="grid grid-cols-3 gap-3">
          {tpl.palettes.map((p, i) => {
            const active = state.paletteIndex === i;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => onPalette(i)}
                aria-pressed={active}
                className={`rounded-2xl border p-3 text-left transition-colors ${active ? 'border-or-500/70 bg-or-500/10' : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.07]'}`}
              >
                <span
                  className="mb-2 block h-12 rounded-xl ring-1 ring-white/15"
                  style={{ background: `linear-gradient(135deg, ${p.bg[0]}, ${p.bg[1]} 55%, ${p.bg[2]})` }}
                >
                  <span className="flex h-full items-end justify-end gap-1 p-1.5">
                    <i className="h-3.5 w-3.5 rounded-full ring-1 ring-black/20" style={{ background: p.accent }} />
                    <i className="h-3.5 w-3.5 rounded-full ring-1 ring-black/20" style={{ background: p.text }} />
                  </span>
                </span>
                <span className={`block text-xs leading-tight ${active ? 'text-or-300' : 'text-neige/70'}`}>{p.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <span className="label">Décorations</span>
        <div className="flex flex-wrap gap-2">
          {tpl.decors.map((d) => {
            const on = state.decors.includes(d);
            return (
              <button key={d} type="button" onClick={() => onDecor(d)} aria-pressed={on} className={`chip gap-1.5 ${on ? 'chip-active' : ''}`}>
                {on && <Check className="h-3.5 w-3.5" aria-hidden />}
                {DECOR_LABELS[d]}
              </button>
            );
          })}
        </div>
        <p className="mt-3 text-xs text-neige/45">Chaque modèle propose les décorations qui lui vont le mieux.</p>
      </div>
    </div>
  );
}
