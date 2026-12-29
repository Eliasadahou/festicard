import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';

interface Props {
  onNav: (section: 'accueil' | 'galerie') => void;
  onCreate: () => void;
}

export function Navbar({ onNav, onCreate }: Props) {
  const [open, setOpen] = useState(false);
  const go = (fn: () => void) => () => {
    setOpen(false);
    fn();
  };
  const links = [
    { label: 'Accueil', action: () => onNav('accueil') },
    { label: 'Créer une carte', action: onCreate },
    { label: 'Modèles', action: () => onNav('galerie') },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-sapin-950/70 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6" aria-label="Navigation principale">
        <Logo onClick={() => onNav('accueil')} />

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.label}>
              <button type="button" onClick={l.action} className="rounded-full px-4 py-2 text-sm text-neige/75 transition-colors hover:bg-white/5 hover:text-neige">
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button type="button" onClick={onCreate} className="btn-gold !min-h-[44px] !px-5 text-sm">
            Créer ma carte
          </button>
          <button type="button" className="btn-ghost !min-h-[44px] !w-11 !px-0 md:hidden" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}>
            {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/10 bg-sapin-950/95 px-4 md:hidden"
          >
            {links.map((l) => (
              <li key={l.label}>
                <button type="button" onClick={go(l.action)} className="flex min-h-[52px] w-full items-center text-left text-base text-neige/85">
                  {l.label}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
