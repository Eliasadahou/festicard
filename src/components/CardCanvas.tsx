import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { CardState, PhotoState } from '../types';
import { FORMATS, getLayout, renderCard } from '../lib/render';
import { photoMetrics } from '../lib/frames';
import { useFontsReady } from '../hooks/useFontsReady';

interface Props {
  state: CardState;
  onAdjust: (patch: Partial<Pick<PhotoState, 'x' | 'y' | 'zoom'>>) => void;
  onPickPhoto: () => void;
}

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/** Aperçu en direct + manipulation de la photo (glisser, pincer, molette, clavier). */
export function CardCanvas({ state, onAdjust, onPickPhoto }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const fontsReady = useFontsReady();
  const [width, setWidth] = useState(0);
  const { w, h, layout } = getLayout(state);

  const stateRef = useRef(state);
  stateRef.current = state;
  const adjustRef = useRef(onAdjust);
  adjustRef.current = onAdjust;

  // taille affichée → résolution interne nette (limitée pour rester fluide)
  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setWidth(el.clientWidth));
    ro.observe(el);
    setWidth(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  const raf = useRef(0);
  useEffect(() => {
    if (!width) return;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const pxW = Math.min(1080, Math.round(width * dpr));
      const pxH = Math.round((pxW * h) / w);
      if (canvas.width !== pxW || canvas.height !== pxH) {
        canvas.width = pxW;
        canvas.height = pxH;
      }
      ctx.clearRect(0, 0, pxW, pxH);
      renderCard(ctx, state, { scale: pxW / w, placeholder: 'hint' });
    });
    return () => cancelAnimationFrame(raf.current);
  }, [state, width, fontsReady, w, h]);

  /* ---------- gestes sur la photo ---------- */
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const lastDist = useRef(0);
  const photo = state.photo;

  const onPointerDown = (e: React.PointerEvent) => {
    if (!stateRef.current.photo) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      lastDist.current = Math.hypot(a.x - b.x, a.y - b.y);
    }
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const p = stateRef.current.photo;
    const prev = pointers.current.get(e.pointerId);
    if (!p || !prev) return;
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const slot = getLayout(stateRef.current).layout.photo;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointers.current.size >= 2) {
      const [a, b] = [...pointers.current.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (lastDist.current > 0) {
        adjustRef.current({ zoom: clamp(p.zoom * (dist / lastDist.current), 1, 4) });
      }
      lastDist.current = dist;
      return;
    }
    const k = w / rect.width; // pixels écran → pixels logiques
    const m = photoMetrics(p, slot);
    adjustRef.current({
      x: clamp(m.x + ((e.clientX - prev.x) * k) / slot.w, -m.maxX, m.maxX),
      y: clamp(m.y + ((e.clientY - prev.y) * k) / slot.h, -m.maxY, m.maxY),
    });
  };

  const onPointerUp = (e: React.PointerEvent) => {
    pointers.current.delete(e.pointerId);
    lastDist.current = 0;
  };

  useEffect(() => {
    const el = overlayRef.current;
    if (!el || !photo) return;
    const onWheel = (e: WheelEvent) => {
      const p = stateRef.current.photo;
      if (!p) return;
      e.preventDefault();
      adjustRef.current({ zoom: clamp(p.zoom * Math.exp(-e.deltaY * 0.0015), 1, 4) });
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [photo]);

  const onKeyDown = useCallback((e: React.KeyboardEvent) => {
    const p = stateRef.current.photo;
    if (!p) return;
    const step = 0.03;
    const map: Record<string, Partial<Pick<PhotoState, 'x' | 'y' | 'zoom'>>> = {
      ArrowLeft: { x: p.x - step },
      ArrowRight: { x: p.x + step },
      ArrowUp: { y: p.y - step },
      ArrowDown: { y: p.y + step },
      '+': { zoom: clamp(p.zoom + 0.1, 1, 4) },
      '=': { zoom: clamp(p.zoom + 0.1, 1, 4) },
      '-': { zoom: clamp(p.zoom - 0.1, 1, 4) },
    };
    const patch = map[e.key];
    if (patch) {
      e.preventDefault();
      adjustRef.current(patch);
    }
  }, []);

  const pct = (v: number, total: number) => `${(v / total) * 100}%`;
  const label = `Carte « ${state.title} » — aperçu en direct`;

  return (
    <div
      ref={wrapRef}
      className="relative w-full select-none overflow-hidden rounded-[22px] shadow-card ring-1 ring-white/10"
      style={{ aspectRatio: `${FORMATS[state.format].w} / ${FORMATS[state.format].h}` }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" role="img" aria-label={label} />
      <div
        ref={overlayRef}
        className={`absolute ${photo ? 'cursor-grab touch-none active:cursor-grabbing' : 'cursor-pointer'}`}
        style={{ left: pct(layout.photo.x, w), top: pct(layout.photo.y, h), width: pct(layout.photo.w, w), height: pct(layout.photo.h, h) }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
        onClick={() => !photo && onPickPhoto()}
        role="button"
        tabIndex={0}
        aria-label={photo ? 'Cadrage de la photo : glisse pour déplacer, pince ou utilise la molette pour zoomer' : 'Ajouter ma photo'}
      >
      </div>
    </div>
  );
}
