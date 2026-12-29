import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Download, Lock, Palette, Share2, Sparkles } from 'lucide-react';
import { CATEGORIES, TEMPLATES, templatesIn } from '../templates';
import type { Category } from '../types';
import { Reveal } from '../components/Reveal';
import { Snowfall, Twinkles } from '../components/Snowfall';
import { TemplateThumb } from '../components/TemplateThumb';
import { ChristmasIllustration, FireworksIllustration } from '../components/Illustrations';

interface Props {
  onCreate: (templateId?: string) => void;
}

const HERO_CARDS = [
  { id: 'noel-nativite', className: 'left-[2%] top-[14%] w-[44%] -rotate-[9deg]', delay: '-2s' },
  { id: 'nouvel-an-noir-or', className: 'right-[0%] top-[8%] w-[44%] rotate-[8deg]', delay: '-4s' },
  { id: 'noel-classique', className: 'left-[26%] top-[0%] z-10 w-[48%] rotate-[-1deg]', delay: '0s' },
];

const STEPS = [
  { icon: Palette, title: 'Choisis ton modèle', text: '12 univers pour Noël et le Nouvel An : classique, familial, romantique, religieux, minimaliste…' },
  { icon: Sparkles, title: 'Personnalise ta carte', text: 'Ajoute ta photo, cadre-la, écris ton message et ajuste les couleurs. Tout s’affiche en direct.' },
  { icon: Share2, title: 'Télécharge et partage tes vœux', text: 'Récupère une image PNG nette (post ou story) et envoie-la sur WhatsApp ou tes réseaux.' },
];

export default function HomePage({ onCreate }: Props) {
  const [cat, setCat] = useState<Category | 'Tous'>('Tous');
  const list = templatesIn(cat);

  return (
    <>
      {/* Hero */}
      <section id="accueil" className="relative overflow-hidden pt-28 sm:pt-32">
        <Snowfall count={26} />
        <Twinkles count={16} />
        <div className="pointer-events-none absolute left-1/2 top-24 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-or-500/10 blur-[110px]" aria-hidden />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-20 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:pb-28">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
            <p className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs text-or-300">
              <Lock className="h-3.5 w-3.5" aria-hidden /> Gratuit · Sans compte · Tes photos restent sur ton appareil
            </p>
            <h1 className="font-display text-[42px] font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-[68px]">
              La magie des fêtes, <span className="gold-text italic">à partager.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-neige/75">
              Une photo, quelques mots, beaucoup d’émotions. Crée une carte unique pour souhaiter un merveilleux Noël et une année 2027 inoubliable.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button type="button" className="btn-gold" onClick={() => onCreate('noel-classique')}>
                Créer ma carte de Noël <ArrowRight className="h-5 w-5" aria-hidden />
              </button>
              <button type="button" className="btn-ghost" onClick={() => onCreate('nouvel-an-noir-or')}>
                Préparer mes vœux 2027
              </button>
            </div>
          </motion.div>

          <motion.div
            className="relative mx-auto aspect-[4/4.6] w-full max-w-[520px]"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            {HERO_CARDS.map((c) => (
              <div key={c.id} className={`absolute ${c.className}`}>
                <div className="floaty overflow-hidden rounded-2xl shadow-card ring-1 ring-white/15" style={{ ['--d' as string]: '8s', ['--delay' as string]: c.delay }}>
                  <TemplateThumb templateId={c.id} resolution={560} className="block h-auto w-full" label="Exemple de carte FestiCard" />
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Choix de l'événement */}
      <section id="evenements" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <Reveal className="mb-10 text-center">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">Quelle fête célèbres-tu ?</h2>
          <p className="mt-3 text-neige/60">Choisis l’ambiance, on s’occupe de la magie.</p>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal>
            <motion.button
              type="button"
              onClick={() => onCreate('noel-classique')}
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.985 }}
              className="group relative block w-full overflow-hidden rounded-[32px] border border-white/10 p-7 text-left shadow-card sm:p-9"
              style={{ background: 'linear-gradient(150deg, #165239 0%, #0b2a1f 55%, #4d0e20 130%)' }}
            >
              <Snowfall count={12} />
              <ChristmasIllustration className="absolute -right-4 bottom-0 h-[78%] w-auto opacity-95 transition-transform duration-500 group-hover:scale-105" />
              <div className="relative max-w-[62%]">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-or-400">Chaleur du foyer</p>
                <h3 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">Noël 2026</h3>
                <p className="mt-3 text-sm leading-relaxed text-neige/70">Rouge et or, sapins, polaroid de famille, Nativité…</p>
                <span className="btn-gold mt-7 !min-h-[46px] !px-5 text-sm">Créer une carte de Noël</span>
              </div>
              <div className="h-44 sm:h-40" />
            </motion.button>
          </Reveal>
          <Reveal delay={0.1}>
            <motion.button
              type="button"
              onClick={() => onCreate('nouvel-an-noir-or')}
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.985 }}
              className="group relative block w-full overflow-hidden rounded-[32px] border border-white/10 p-7 text-left shadow-card sm:p-9"
              style={{ background: 'linear-gradient(150deg, #0d1a45 0%, #070d26 55%, #1a1408 130%)' }}
            >
              <Twinkles count={18} />
              <FireworksIllustration className="absolute -right-2 bottom-0 h-[82%] w-auto transition-transform duration-500 group-hover:scale-105" />
              <div className="relative max-w-[62%]">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-or-400">Minuit approche</p>
                <h3 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">Nouvel An 2027</h3>
                <p className="mt-3 text-sm leading-relaxed text-neige/70">Noir et or, bleu nuit, feux d’artifice, studio minimal…</p>
                <span className="btn-gold mt-7 !min-h-[46px] !px-5 text-sm">Créer mes vœux 2027</span>
              </div>
              <div className="h-44 sm:h-40" />
            </motion.button>
          </Reveal>
        </div>
      </section>

      {/* Galerie */}
      <section id="galerie" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6">
        <Reveal className="mb-8 text-center">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">Trouve le style qui te ressemble.</h2>
          <p className="mt-3 text-neige/60">{TEMPLATES.length} modèles, chacun avec son décor, sa typographie et ses couleurs.</p>
        </Reveal>
        <div className="scroll-x -mx-4 mb-8 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0" role="group" aria-label="Filtrer par catégorie">
          {(['Tous', ...CATEGORIES] as const).map((c) => (
            <button key={c} type="button" onClick={() => setCat(c)} aria-pressed={cat === c} className={`chip shrink-0 ${cat === c ? 'chip-active' : ''}`}>
              {c}
            </button>
          ))}
        </div>
        <motion.ul layout className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {list.map((t) => (
              <motion.li key={t.id} layout initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.3 }}>
                <motion.button
                  type="button"
                  onClick={() => onCreate(t.id)}
                  whileHover={{ y: -6 }}
                  whileTap={{ scale: 0.97 }}
                  className="group block w-full text-left"
                  aria-label={`Utiliser le modèle ${t.name}`}
                >
                  <div className="overflow-hidden rounded-2xl shadow-card ring-1 ring-white/10 transition-shadow group-hover:shadow-glow group-hover:ring-or-500/50">
                    <TemplateThumb templateId={t.id} className="block h-auto w-full" label={t.name} />
                  </div>
                  <p className="mt-3 font-display text-[17px] font-semibold leading-tight">{t.name}</p>
                  <p className="mt-0.5 line-clamp-1 text-xs text-neige/50">{t.categories.join(' · ')}</p>
                </motion.button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </section>

      {/* Fonctionnement */}
      <section id="fonctionnement" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <Reveal className="mb-12 text-center">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">Trois étapes, deux minutes.</h2>
        </Reveal>
        <ol className="grid gap-5 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.1}>
              <li className="glass relative h-full overflow-hidden rounded-[28px] p-7">
                <span className="gold-text pointer-events-none absolute -right-2 -top-4 font-display text-[110px] font-bold leading-none opacity-15" aria-hidden>
                  {i + 1}
                </span>
                <span className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-or-500/15 text-or-400">
                  <s.icon className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="font-display text-xl font-semibold">
                  {i + 1}. {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neige/65">{s.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
        <Reveal className="mt-12 flex flex-col items-center gap-3 text-center">
          <button type="button" className="btn-gold" onClick={() => onCreate()}>
            <Download className="h-5 w-5" aria-hidden /> Créer ma carte maintenant
          </button>
          <p className="flex items-center gap-2 text-xs text-neige/50">
            <Lock className="h-3.5 w-3.5 text-or-500" aria-hidden /> Vos photos restent sur votre appareil. FestiCard ne les envoie sur aucun serveur.
          </p>
        </Reveal>
      </section>
    </>
  );
}
