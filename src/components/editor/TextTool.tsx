import type { CardState } from '../../types';
import { MESSAGE_PRESETS, SIGNATURE_PRESETS, TITLE_PRESETS } from '../../lib/presets';
import type { EventKind } from '../../types';

interface Props {
  state: CardState;
  event: EventKind;
  onText: (field: 'title' | 'message' | 'sender' | 'signature', value: string) => void;
  onOffset: (v: number) => void;
}

function Presets({ items, current, onPick }: { items: string[]; current: string; onPick: (s: string) => void }) {
  return (
    <div className="scroll-x -mx-1 mt-2 flex gap-2 overflow-x-auto px-1 pb-1">
      {items.map((s) => (
        <button
          key={s}
          type="button"
          onClick={() => onPick(s)}
          aria-pressed={current.trim() === s}
          className={`chip shrink-0 whitespace-nowrap ${current.trim() === s ? 'chip-active' : ''}`}
        >
          {s}
        </button>
      ))}
    </div>
  );
}

export function TextTool({ state, event, onText, onOffset }: Props) {
  return (
    <div className="space-y-5">
      <div>
        <label className="label" htmlFor="f-title">
          Titre
        </label>
        <input id="f-title" className="field" value={state.title} maxLength={60} onChange={(e) => onText('title', e.target.value)} placeholder="Joyeux Noël !" />
        <Presets items={TITLE_PRESETS[event]} current={state.title} onPick={(s) => onText('title', s)} />
      </div>

      <div>
        <label className="label" htmlFor="f-message">
          Message principal
        </label>
        <textarea
          id="f-message"
          className="field min-h-[104px] resize-y"
          value={state.message}
          maxLength={180}
          onChange={(e) => onText('message', e.target.value)}
          placeholder="Écris ton message…"
        />
        <div className="mt-1 text-right text-xs text-neige/35">{state.message.length}/180</div>
        <Presets items={MESSAGE_PRESETS[event]} current={state.message} onPick={(s) => onText('message', s)} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="f-sender">
            Nom de l’expéditeur
          </label>
          <input id="f-sender" className="field" value={state.sender} maxLength={40} onChange={(e) => onText('sender', e.target.value)} placeholder="Ton prénom ou « La famille… »" autoComplete="off" />
        </div>
        <div>
          <label className="label" htmlFor="f-sign">
            Petite signature
          </label>
          <input id="f-sign" className="field" value={state.signature} maxLength={50} onChange={(e) => onText('signature', e.target.value)} placeholder="Avec tout mon amour" autoComplete="off" />
        </div>
      </div>
      <Presets items={SIGNATURE_PRESETS} current={state.signature} onPick={(s) => onText('signature', s)} />

      <div>
        <label className="label" htmlFor="f-offset">
          Position du texte
        </label>
        <div className="flex items-center gap-3 text-xs text-neige/50">
          <span>Plus haut</span>
          <input id="f-offset" type="range" min={-6} max={6} step={0.5} value={state.textOffset} onChange={(e) => onOffset(parseFloat(e.target.value))} className="h-2 flex-1 accent-or-500" />
          <span>Plus bas</span>
        </div>
        {state.textOffset !== 0 && (
          <button type="button" onClick={() => onOffset(0)} className="mt-2 text-xs text-or-400 underline underline-offset-4">
            Remettre au centre
          </button>
        )}
      </div>
    </div>
  );
}
