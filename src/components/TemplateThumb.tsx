import { memo, useEffect, useRef, useState } from 'react';
import type { FormatId } from '../types';
import { FORMATS, renderCard } from '../lib/render';
import { createSampleState } from '../lib/cardState';
import { useFontsReady } from '../hooks/useFontsReady';

interface Props {
  templateId: string;
  paletteIndex?: number;
  format?: FormatId;
  /** Largeur interne du canvas en pixels (la taille affichée suit le CSS). */
  resolution?: number;
  className?: string;
  label?: string;
}

/** Miniature fidèle : le même moteur de rendu que l'éditeur, dessiné une seule fois quand elle devient visible. */
export const TemplateThumb = memo(function TemplateThumb({ templateId, paletteIndex = 0, format = 'feed', resolution = 520, className = '', label }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const fontsReady = useFontsReady();
  const [visible, setVisible] = useState(false);
  const { w, h } = FORMATS[format];
  const rh = Math.round((resolution * h) / w);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: '300px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || !fontsReady) return;
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    renderCard(ctx, { ...createSampleState(templateId, format), paletteIndex }, { scale: resolution / w, placeholder: 'sample' });
  }, [visible, fontsReady, templateId, paletteIndex, format, resolution, w]);

  return <canvas ref={ref} width={resolution} height={rh} className={className} style={{ aspectRatio: `${w} / ${h}` }} role="img" aria-label={label ?? 'Aperçu du modèle'} />;
});
