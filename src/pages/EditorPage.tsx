import { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Download, Image as ImageIcon, Loader2, Palette, RotateCcw, Share2, Smartphone, Square, Type } from 'lucide-react';
import type { FormatId } from '../types';
import { LogoMark } from '../components/Logo';
import { CardCanvas } from '../components/CardCanvas';
import { TemplateRail } from '../components/editor/TemplateRail';
import { PhotoTool } from '../components/editor/PhotoTool';
import { TextTool } from '../components/editor/TextTool';
import { StyleTool } from '../components/editor/StyleTool';
import { ShareDialog } from '../components/editor/ShareDialog';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { useToast } from '../components/Toast';
import { useCardEditor } from '../hooks/useCardEditor';
import { FORMATS } from '../lib/render';
import { PhotoError, loadPhoto } from '../lib/photo';
import { exportBlob, fileNameFor, saveCard } from '../lib/export';
import { getTemplate, templatesFor } from '../templates';

type Tab = 'photo' | 'text' | 'style';

const TABS: { id: Tab; label: string; icon: typeof ImageIcon }[] = [
  { id: 'photo', label: 'Photo', icon: ImageIcon },
  { id: 'text', label: 'Texte', icon: Type },
  { id: 'style', label: 'Style', icon: Palette },
];

interface Props {
  initialTemplate: string;
  onHome: () => void;
}

export default function EditorPage({ initialTemplate, onHome }: Props) {
  const toast = useToast();
  const ed = useCardEditor(initialTemplate);
  const { state } = ed;
  const tpl = getTemplate(state.templateId);

  const [tab, setTab] = useState<Tab>('photo');
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [loadingPhoto, setLoadingPhoto] = useState(false);
  const [busy, setBusy] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  const pickPhoto = useCallback(() => {
    setTab('photo');
    fileInput.current?.click();
  }, []);

  const handleFile = useCallback(
    async (file: File) => {
      setPhotoError(null);
      setLoadingPhoto(true);
      try {
        const photo = await loadPhoto(file);
        ed.setPhoto(photo);
        toast('Photo ajoutée. Glisse-la sur la carte pour la cadrer.');
      } catch (e) {
        const msg = e instanceof PhotoError ? e.message : 'Cette photo n’a pas pu être chargée. Essaie-en une autre.';
        setPhotoError(msg);
        toast(msg, 'error');
      } finally {
        setLoadingPhoto(false);
        if (fileInput.current) fileInput.current.value = '';
      }
    },
    [ed, toast],
  );

  const download = async () => {
    if (busy) return;
    setBusy(true);
    try {
      const blob = await exportBlob(state);
      const name = fileNameFor(state);
      const r = await saveCard(blob, name);
      if (r === 'downloaded') toast(`Carte téléchargée : ${name}`);
      else if (r === 'shared') toast('Carte prête : choisis « Enregistrer l’image ».');
    } catch {
      toast('Impossible de générer la carte. Réessaie dans un instant.', 'error');
    } finally {
      setBusy(false);
    }
  };

  const ratio = FORMATS[state.format].w / FORMATS[state.format].h;
  const formats: FormatId[] = ['feed', 'story'];

  const actionButtons = (
    <>
      <button type="button" className="btn-gold flex-1 lg:flex-none" onClick={download} disabled={busy} aria-label="Télécharger ma carte">
        {busy ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : <Download className="h-5 w-5" aria-hidden />}
        <span className="sm:hidden">Télécharger</span>
        <span className="hidden sm:inline">Télécharger ma carte</span>
      </button>
      <button type="button" className="btn-ghost flex-1 lg:flex-none" onClick={() => setShareOpen(true)} aria-label="Partager ma carte">
        <Share2 className="h-5 w-5" aria-hidden />
        <span className="sm:hidden">Partager</span>
        <span className="hidden sm:inline">Partager ma carte</span>
      </button>
    </>
  );

  return (
    <div className="min-h-dvh pb-28 lg:pb-10">
      <input
        ref={fileInput}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) void handleFile(f);
        }}
      />

      {/* Barre supérieure */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-sapin-950/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1400px] items-center gap-3 px-4 sm:px-6">
          <button type="button" onClick={onHome} className="btn-ghost !min-h-[44px] !px-4 text-sm" aria-label="Retour à l’accueil">
            <ArrowLeft className="h-4 w-4" aria-hidden />
            <span className="hidden sm:inline">Accueil</span>
          </button>
          <div className="flex min-w-0 flex-1 items-center gap-2.5">
            <LogoMark size={30} />
            <div className="min-w-0 leading-tight">
              <p className="truncate font-display text-[15px] font-semibold">{tpl.name}</p>
              <p className="truncate text-[11px] text-neige/50">{tpl.subtitle}</p>
            </div>
          </div>
          <button type="button" onClick={() => setResetOpen(true)} className="btn-ghost !min-h-[44px] !px-4 text-sm" aria-label="Recommencer ma carte">
            <RotateCcw className="h-4 w-4" aria-hidden />
            <span className="hidden md:inline">Recommencer</span>
          </button>
          <div className="hidden items-center gap-3 lg:flex">{actionButtons}</div>
        </div>
      </header>

      <TemplateRail
        currentId={state.templateId}
        event={tpl.event}
        onEvent={(e) => e !== tpl.event && ed.setTemplate(templatesFor(e)[0].id)}
        onSelect={ed.setTemplate}
      />

      <main className="mx-auto grid max-w-[1400px] gap-8 px-4 py-6 sm:px-6 lg:grid-cols-[minmax(0,1fr)_460px] lg:py-8">
        {/* Aperçu */}
        <section
          className="flex flex-col items-center gap-4 lg:sticky lg:top-[88px] lg:self-start"
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const f = e.dataTransfer.files?.[0];
            if (f) void handleFile(f);
          }}
        >
          <div className="glass flex rounded-full p-1" role="group" aria-label="Format de la carte">
            {formats.map((f) => {
              const Icon = f === 'feed' ? Square : Smartphone;
              const active = state.format === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => ed.setFormat(f)}
                  aria-pressed={active}
                  title={FORMATS[f].hint}
                  className={`flex min-h-[40px] items-center gap-2 rounded-full px-4 text-sm transition-colors ${active ? 'bg-or-500 text-sapin-950' : 'text-neige/70 hover:text-neige'}`}
                >
                  <Icon className="h-4 w-4" aria-hidden /> {FORMATS[f].label}
                </button>
              );
            })}
          </div>

          <div className="w-full" style={{ maxWidth: `min(100%, 460px, calc((100dvh - 330px) * ${ratio}))`, minWidth: 'min(100%, 260px)' }}>
            <CardCanvas state={state} onAdjust={ed.adjustPhoto} onPickPhoto={pickPhoto} />
          </div>
          <p className="max-w-sm text-center text-xs text-neige/50">
            {state.photo ? 'Glisse la photo pour la déplacer · pince ou molette pour zoomer.' : 'Touche le cadre pour ajouter ta photo — tout se met à jour en direct.'}
          </p>
        </section>

        {/* Outils */}
        <section aria-label="Outils de personnalisation" className="min-w-0">
          <div className="glass rounded-[28px] p-4 sm:p-6">
            <div className="mb-5 grid grid-cols-3 gap-1.5 rounded-2xl bg-black/20 p-1.5" role="tablist">
              {TABS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  role="tab"
                  aria-selected={tab === id}
                  onClick={() => setTab(id)}
                  className={`flex min-h-[48px] items-center justify-center gap-2 rounded-xl text-sm font-medium transition-colors ${tab === id ? 'bg-white/10 text-or-300' : 'text-neige/60 hover:text-neige'}`}
                >
                  <Icon className="h-[18px] w-[18px]" aria-hidden /> {label}
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={tab} role="tabpanel" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.18 }}>
                {tab === 'photo' && (
                  <PhotoTool
                    state={state}
                    tpl={tpl}
                    error={photoError}
                    loading={loadingPhoto}
                    onPick={pickPhoto}
                    onFile={(f) => void handleFile(f)}
                    onAdjust={ed.adjustPhoto}
                    onClear={() => {
                      ed.clearPhoto();
                      setPhotoError(null);
                    }}
                    onFrame={ed.setFrame}
                  />
                )}
                {tab === 'text' && <TextTool state={state} event={tpl.event} onText={ed.setText} onOffset={ed.setOffset} />}
                {tab === 'style' && <StyleTool state={state} tpl={tpl} onPalette={ed.setPalette} onDecor={ed.toggleDecor} />}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>
      </main>

      {/* Actions mobiles */}
      <div className="safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-sapin-950/90 px-4 pt-3 backdrop-blur-xl lg:hidden">
        <div className="mx-auto flex max-w-xl gap-3">{actionButtons}</div>
      </div>

      <ShareDialog open={shareOpen} state={state} onClose={() => setShareOpen(false)} />
      <ConfirmDialog
        open={resetOpen}
        title="Recommencer ?"
        message="Ta photo, tes textes et tes réglages seront remis à zéro pour ce modèle. Cette action est définitive."
        confirmLabel="Oui, recommencer"
        onConfirm={() => {
          ed.reset(state.templateId, state.format);
          setPhotoError(null);
          toast('Carte réinitialisée.', 'info');
        }}
        onClose={() => setResetOpen(false)}
      />
    </div>
  );
}

