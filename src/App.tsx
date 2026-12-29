import { useCallback, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ToastProvider } from './components/Toast';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import HomePage from './pages/HomePage';
import EditorPage from './pages/EditorPage';
import { scrollToSection, useHashRoute } from './hooks/useHashRoute';
import { TEMPLATES } from './templates';
import { ensureFonts } from './lib/fonts';

const DEFAULT_TEMPLATE = TEMPLATES[0].id;

export default function App() {
  const { route, navigate } = useHashRoute();
  const pendingSection = useRef<string | null>(null);

  useEffect(() => {
    void ensureFonts();
  }, []);

  const templateParam = route.params.get('t');
  const templateId = TEMPLATES.some((t) => t.id === templateParam) ? (templateParam as string) : DEFAULT_TEMPLATE;

  const openEditor = useCallback((id?: string) => navigate('/editor', { t: id ?? DEFAULT_TEMPLATE }), [navigate]);

  const goSection = useCallback(
    (section: 'accueil' | 'galerie') => {
      if (route.path === '/') scrollToSection(section);
      else {
        pendingSection.current = section;
        navigate('/');
      }
    },
    [route.path, navigate],
  );

  // Après un retour vers l'accueil, on se place sur la bonne section ; sinon en haut de page.
  useEffect(() => {
    const target = pendingSection.current;
    pendingSection.current = null;
    if (route.path === '/' && target) {
      const t = setTimeout(() => scrollToSection(target), 350);
      return () => clearTimeout(t);
    }
    window.scrollTo({ top: 0 });
  }, [route.path]);

  useEffect(() => {
    document.title =
      route.path === '/editor' ? 'Éditeur — FestiCard' : 'FestiCard — Crée ta carte de vœux Noël 2026 et Nouvel An 2027';
  }, [route.path]);

  return (
    <ToastProvider>
      <AnimatePresence mode="wait" initial={false}>
        {route.path === '/' ? (
          <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <Navbar onNav={goSection} onCreate={() => openEditor()} />
            <main>
              <HomePage onCreate={openEditor} />
            </main>
            <Footer onNav={goSection} onCreate={() => openEditor()} />
          </motion.div>
        ) : (
          <motion.div key="editor" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <EditorPage key={templateId} initialTemplate={templateId} onHome={() => goSection('accueil')} />
          </motion.div>
        )}
      </AnimatePresence>
    </ToastProvider>
  );
}
