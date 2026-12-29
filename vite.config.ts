import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * WhatsApp, Facebook & co. exigent une URL absolue pour l'image de partage (og:image).
 * On la déduit de SITE_URL, ou automatiquement de l'URL de production Vercel.
 */
function absoluteSocialUrls(): Plugin {
  const site = (process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '')).replace(/\/$/, '');
  return {
    name: 'festicard-absolute-social-urls',
    transformIndexHtml(html) {
      if (!site) return html;
      return html
        .replace(/content="\/og-image\.png"/g, `content="${site}/og-image.png"`)
        .replace('<meta property="og:type"', `<meta property="og:url" content="${site}/" />\n    <link rel="canonical" href="${site}/" />\n    <meta property="og:type"`);
    },
  };
}

export default defineConfig({
  plugins: [react(), absoluteSocialUrls()],
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 700,
  },
});
