import { AlignCenter, Lock } from 'lucide-react';
import { Logo } from './Logo';

interface Props {
  onNav: (section: 'accueil' | 'galerie') => void;
  onCreate: () => void;
}

export function Footer({ onNav, onCreate }: Props) {
  return (
    <footer className="border-t border-white/10 bg-black/20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <Logo onClick={() => onNav('accueil')} />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-neige/60">Des cartes de vœux qui ressemblent à ceux qui les envoient. Gratuit, simple, sans compte.</p>
        </div>
        <div>
          <p className="label">Liens utiles</p>
          <ul className="space-y-1 text-sm">
            {[
              ['Accueil', () => onNav('accueil')],
              ['Créer une carte', onCreate],
              ['Découvrir les modèles', () => onNav('galerie')],
            ].map(([label, fn]) => (
              <li key={label as string}>
                <button type="button" onClick={fn as () => void} className="min-h-[40px] text-neige/70 transition-colors hover:text-or-300">
                  {label as string}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div id="confidentialite">
          <p className="label">Confidentialité</p>
          <p className="flex items-start gap-2 text-sm leading-relaxed text-neige/65">
            <Lock className="mt-1 h-4 w-4 shrink-0 text-or-500" aria-hidden />
            <span>
              Vos photos restent sur votre appareil. FestiCard ne les envoie sur aucun serveur. Pas de compte, pas de pistage, aucune donnée personnelle collectée.
            </span>
          </p>
        </div>
      </div>
      <p className='Nom'> Créé par Elias ADAHOU · <a href="https://wa.me/0157816564" target="_blank" rel="noopener">WhatsApp : 0157816564</a></p>
      <div className="border-t border-white/5 py-5 text-center text-xs text-neige/40">© 2026 FestiCard · Fait avec soin pour Noël 2026 et le Nouvel An 2027</div>
    </footer>
  );
}
