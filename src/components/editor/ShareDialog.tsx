import { useEffect, useMemo, useState } from 'react';
import { Copy, Download, Loader2, MessageCircle, Share2 } from 'lucide-react';
import type { CardState } from '../../types';
import { Dialog } from '../Dialog';
import { useToast } from '../Toast';
import { exportBlob, fileNameFor, saveCard } from '../../lib/export';
import { canNativeShare, copyText, nativeShare, shareMessage, whatsappUrl } from '../../lib/share';

interface Props {
  open: boolean;
  state: CardState;
  onClose: () => void;
}

export function ShareDialog({ open, state, onClose }: Props) {
  const toast = useToast();
  const [blob, setBlob] = useState<Blob | null>(null);
  const [url, setUrl] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const filename = fileNameFor(state);

  // Génère l'image finale (vrai rendu Canvas) à l'ouverture.
  useEffect(() => {
    if (!open) return;
    let alive = true;
    let objectUrl: string | null = null;
    setBlob(null);
    setUrl(null);
    setError(false);
    exportBlob(state)
      .then((b) => {
        if (!alive) return;
        objectUrl = URL.createObjectURL(b);
        setBlob(b);
        setUrl(objectUrl);
      })
      .catch(() => alive && setError(true));
    return () => {
      alive = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
    // on regénère uniquement quand la fenêtre s'ouvre
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const file = useMemo(() => (blob ? new File([blob], filename, { type: 'image/png' }) : null), [blob, filename]);
  const text = shareMessage(state);
  const nativeOk = !!file && canNativeShare(file);

  const onDownload = async () => {
    if (!blob) return;
    const r = await saveCard(blob, filename);
    if (r !== 'cancelled') toast(r === 'shared' ? 'Carte prête à être enregistrée.' : `Carte téléchargée : ${filename}`);
  };

  const onNative = async () => {
    if (!file) return;
    try {
      const r = await nativeShare(file, shareMessage(state, false));
      if (r === 'shared') toast('Carte partagée !');
    } catch {
      toast('Le partage direct a échoué. Télécharge la carte puis partage-la depuis ta galerie.', 'error');
    }
  };

  const onCopy = async () => {
    const ok = await copyText(text);
    toast(ok ? 'Message de vœux copié.' : 'Copie impossible : sélectionne le texte manuellement.', ok ? 'success' : 'error');
  };

  return (
    <Dialog open={open} title="Partager ma carte" onClose={onClose} wide>
      <div className="grid gap-6 sm:grid-cols-[minmax(0,260px)_1fr]">
        <div className="mx-auto w-full max-w-[260px]">
          <div className="overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10" style={{ aspectRatio: state.format === 'story' ? '9 / 16' : '4 / 5' }}>
            {url ? (
              <img src={url} alt="Ta carte finale, prête à être enregistrée" className="h-full w-full object-cover" />
            ) : (
              <div className="grid h-full place-items-center text-sm text-neige/50">
                {error ? (
                  'Génération impossible. Réessaie.'
                ) : (
                  <span className="flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Création de l’image…
                  </span>
                )}
              </div>
            )}
          </div>
          <p className="mt-2 text-center text-[11px] text-neige/45">{state.format === 'story' ? '1080 × 1920 px' : '1080 × 1350 px'} · PNG haute qualité</p>
        </div>

        <div className="flex flex-col gap-3">
          {nativeOk && (
            <button type="button" className="btn-gold" onClick={onNative} data-autofocus>
              <Share2 className="h-5 w-5" aria-hidden /> Partager avec une application
            </button>
          )}
          <a
            href={whatsappUrl(text)}
            target="_blank"
            rel="noopener noreferrer"
            className={nativeOk ? 'btn-ghost' : 'btn-gold'}
          >
            <MessageCircle className="h-5 w-5" aria-hidden /> Envoyer sur WhatsApp
          </a>
          <button type="button" className="btn-ghost" onClick={onDownload} disabled={!blob}>
            <Download className="h-5 w-5" aria-hidden /> Télécharger l’image
          </button>
          <button type="button" className="btn-ghost" onClick={onCopy}>
            <Copy className="h-5 w-5" aria-hidden /> Copier le message de vœux
          </button>

          <div className="mt-1 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-[13px] leading-relaxed text-neige/65">
            <p className="mb-1.5 font-medium text-neige/90">Instagram, Facebook, TikTok, statut WhatsApp…</p>
            <p>
              Ces applications n’autorisent pas la publication directe depuis un site web. Télécharge ta carte, ouvre l’application, puis choisis l’image dans ta galerie
              {state.format === 'story' ? ' (le format Story 9:16 est parfait pour les statuts et les stories).' : '.'}
            </p>
            <p className="mt-2 text-neige/50">Le bouton WhatsApp ouvre une conversation avec ton message et le lien de FestiCard ; ajoute ensuite l’image téléchargée.</p>
          </div>
        </div>
      </div>
    </Dialog>
  );
}
