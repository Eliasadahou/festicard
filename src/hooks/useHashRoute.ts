import { useCallback, useEffect, useState } from 'react';

export interface Route {
  path: '/' | '/editor';
  params: URLSearchParams;
}

function parse(): Route {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const [p, q = ''] = raw.split('?');
  return { path: p === '/editor' ? '/editor' : '/', params: new URLSearchParams(q) };
}

/** Routage par hash (#/editor?t=…) : aucun réglage serveur nécessaire sur Vercel. */
export function useHashRoute() {
  const [route, setRoute] = useState<Route>(parse);

  useEffect(() => {
    const on = () => setRoute(parse());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);

  const navigate = useCallback((path: Route['path'], params?: Record<string, string>) => {
    const q = params && Object.keys(params).length ? `?${new URLSearchParams(params).toString()}` : '';
    const next = `#${path}${q}`;
    if (window.location.hash === next) setRoute(parse());
    else window.location.hash = next;
  }, []);

  return { route, navigate };
}

export function scrollToSection(id: string): void {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
