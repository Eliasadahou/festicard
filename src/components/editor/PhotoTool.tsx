import { useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Crosshair, ImagePlus, Lock, Replace, Trash2, ZoomIn, ZoomOut } from 'lucide-react';
import type { CardState, FrameKind, PhotoState, TemplateDef } from '../../types';
import { FRAME_LABELS, photoMetrics } from '../../lib/frames';
import { getLayout } from '../../lib/render';

interface Props {
  state: CardState;
  tpl: TemplateDef;
  error: string | null;
  loading: boolean;
  onPick: () => void;
  onFile: (file: File) => void;
  onAdjust: (patch: Partial<Pick<PhotoState, 'x' | 'y' | 'zoom'>>) => void;
  onClear: () => void;
  onFrame: (f: FrameKind) => void;
}

export function PhotoTool({ state, tpl, error, loading, onPick, onFile, onAdjust, onClear, onFrame }: Props) {
  const { photo } = state;
  const [drag, setDrag] = useState(false);
  const dragDepth = useRef(0);

  const nudge = (dx: number, dy: number) => {
    if (!photo) return;
    const m = photoMetrics(photo, getLayout(state).layout.photo);
    onAdjust({ x: Math.min(m.maxX, Math.max(-m.maxX, m.x + dx)), y: Math.min(m.maxY, Math.max(-m.maxY, m.y + dy)) });
  };
  const zoom = (v: number) => onAdjust({ zoom: Math.min(4, Math.max(1, v)) });

  return (
    <div className="space-y-6">
      {!photo ? (
        <button
          type="button"
          onClick={onPick}
          disabled={loading}
          onDragEnter={(e) => {
            e.preventDefault();
            dragDepth.current++;
            setDrag(true);
          }}
          onDragLeave={() => {
            dragDepth.current = Math.max(0, dragDepth.current - 1);
            if (dragDepth.current === 0) setDrag(false);
          }}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            dragDepth.current = 0;
            setDrag(false);
            const f = e.dataTransfer.files?.[0];
            if (f) onFile(f);
          }}
          className={`flex w-full flex-col items-center gap-3 rounded-3xl border-2 border-dashed px-6 py-9 text-center transition-colors ${
            drag ? 'border-or-500 bg-or-500/10' : 'border-white/15 bg-white/[0.03] hover:border-or-500/50 hover:bg-white/[0.06]'
          }`}
        >
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-or-500/15 text-or-400">
            <ImagePlus className="h-7 w-7" aria-hidden />
          </span>
          <span className="text-base font-medium">{loading ? 'Chargement de la photo…' : 'Choisir une photo'}</span>
          <span className="text-sm text-neige/55">Depuis ta galerie ou ton ordinateur tu peux aussi la déposer ici.</span>
          <span className="text-xs text-neige/40">JPEG, PNG ou WebP · 15 Mo maximum</span>
        </button>
      ) : (
        <div className="space-y-5">
          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{photo.name}</p>
              <p className="text-xs text-neige/50">Glisse la photo sur la carte pour la cadrer.</p>
            </div>
            <button type="button" onClick={onPick} className="btn-ghost !min-h-[44px] !px-4 text-sm" disabled={loading}>
              <Replace className="h-4 w-4" aria-hidden /> Remplacer
            </button>
            <button type="button" onClick={onClear} className="btn-ghost !min-h-[44px] !w-11 !px-0" aria-label="Supprimer la photo">
              <Trash2 className="h-4 w-4" aria-hidden />
            </button>
          </div>

          <div>
            <label className="label" htmlFor="zoom">
              Zoom · {Math.round(photo.zoom * 100)} %
            </label>
            <div className="flex items-center gap-3">
              <button type="button" className="btn-ghost !w-11 !px-0" onClick={() => zoom(photo.zoom - 0.2)} aria-label="Dézoomer">
                <ZoomOut className="h-5 w-5" aria-hidden />
              </button>
              <input
                id="zoom"
                type="range"
                min={1}
                max={4}
                step={0.01}
                value={photo.zoom}
                onChange={(e) => zoom(parseFloat(e.target.value))}
                className="h-2 flex-1 accent-or-500"
              />
              <button type="button" className="btn-ghost !w-11 !px-0" onClick={() => zoom(photo.zoom + 0.2)} aria-label="Zoomer">
                <ZoomIn className="h-5 w-5" aria-hidden />
              </button>
            </div>
          </div>

          <div>
            <span className="label">Cadrage</span>
            <div className="grid w-fit grid-cols-3 gap-2">
              <span />
              <button type="button" className="btn-ghost !w-12 !px-0" onClick={() => nudge(0, -0.05)} aria-label="Déplacer vers le haut">
                <ArrowUp className="h-5 w-5" aria-hidden />
              </button>
              <span />
              <button type="button" className="btn-ghost !w-12 !px-0" onClick={() => nudge(-0.05, 0)} aria-label="Déplacer vers la gauche">
                <ArrowLeft className="h-5 w-5" aria-hidden />
              </button>
              <button type="button" className="btn-ghost !w-12 !px-0" onClick={() => onAdjust({ x: 0, y: 0, zoom: 1 })} aria-label="Recentrer la photo">
                <Crosshair className="h-5 w-5" aria-hidden />
              </button>
              <button type="button" className="btn-ghost !w-12 !px-0" onClick={() => nudge(0.05, 0)} aria-label="Déplacer vers la droite">
                <ArrowRight className="h-5 w-5" aria-hidden />
              </button>
              <span />
              <button type="button" className="btn-ghost !w-12 !px-0" onClick={() => nudge(0, 0.05)} aria-label="Déplacer vers le bas">
                <ArrowDown className="h-5 w-5" aria-hidden />
              </button>
              <span />
            </div>
          </div>
        </div>
      )}

      {error && (
        <p role="alert" className="rounded-2xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
          {error}
        </p>
      )}

      <div>
        <span className="label">Cadre photo</span>
        <div className="flex flex-wrap gap-2">
          {tpl.frames.map((f) => (
            <button key={f} type="button" onClick={() => onFrame(f)} className={`chip ${state.frame === f ? 'chip-active' : ''}`} aria-pressed={state.frame === f}>
              {FRAME_LABELS[f]}
            </button>
          ))}
        </div>
      </div>

      <p className="flex items-start gap-2 text-xs leading-relaxed text-neige/50">
        <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-or-500" aria-hidden />
        Vos photos restent sur votre appareil. FestiCard ne les envoie sur aucun serveur.
      </p>
    </div>
  );
}
