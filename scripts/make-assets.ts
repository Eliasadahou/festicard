// Génère les icônes PWA et l'image Open Graph (exécuté une seule fois, résultats commités dans public/).
import { createCanvas, GlobalFonts, type SKRSContext2D } from '@napi-rs/canvas';
import sharp from 'sharp';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { renderCard } from '../src/lib/render';
import { createSampleState } from '../src/lib/cardState';

const root = 'node_modules/@fontsource';
for (const pkg of readdirSync(root)) {
  const files = join(root, pkg, 'files');
  for (const f of readdirSync(files)) {
    const m = f.match(/-latin-(\d+)-(normal|italic)\.woff2$/);
    if (!m) continue;
    const fam = pkg.split('-').map((s) => s[0].toUpperCase() + s.slice(1)).join(' ');
    GlobalFonts.registerFromPath(join(files, f), fam);
  }
}

// Icônes à partir du favicon vectoriel
const svg = readFileSync('public/favicon.svg');
for (const [name, size] of [['icon-192.png', 192], ['icon-512.png', 512], ['apple-touch-icon.png', 180]] as const) {
  await sharp(svg, { density: 384 }).resize(size, size).png().toFile(join('public', name));
}
// Version « maskable » : fond plein + logo réduit dans la zone de sécurité
const logo = await sharp(svg, { density: 384 }).resize(360, 360).png().toBuffer();
await sharp({ create: { width: 512, height: 512, channels: 4, background: '#0e3a29' } })
  .composite([{ input: logo, left: 76, top: 76 }])
  .png()
  .toFile('public/icon-maskable-512.png');

// Image Open Graph 1200×630
const W = 1200;
const H = 630;
const og = createCanvas(W, H);
const c = og.getContext('2d') as SKRSContext2D;
const bg = c.createLinearGradient(0, 0, W, H);
bg.addColorStop(0, '#0f3b2a');
bg.addColorStop(0.55, '#0a1030');
bg.addColorStop(1, '#4d0e20');
c.fillStyle = bg;
c.fillRect(0, 0, W, H);
const glow = c.createRadialGradient(300, 200, 0, 300, 200, 520);
glow.addColorStop(0, 'rgba(227,194,125,0.25)');
glow.addColorStop(1, 'rgba(227,194,125,0)');
c.fillStyle = glow;
c.fillRect(0, 0, W, H);

const place = (id: string, x: number, y: number, w: number, rot: number) => {
  const h = (w * 1350) / 1080;
  const cv = createCanvas(1080, 1350);
  renderCard(cv.getContext('2d') as unknown as CanvasRenderingContext2D, createSampleState(id), { placeholder: 'sample' });
  c.save();
  c.translate(x + w / 2, y + h / 2);
  c.rotate(rot);
  c.shadowColor = 'rgba(0,0,0,0.55)';
  c.shadowBlur = 40;
  c.shadowOffsetY = 18;
  c.drawImage(cv, -w / 2, -h / 2, w, h);
  c.restore();
};
place('noel-nativite', 700, 90, 220, -0.14);
place('nouvel-an-noir-or', 950, 80, 220, 0.12);
place('noel-classique', 810, 60, 260, 0);

c.fillStyle = '#f7e6b8';
c.font = '600 30px "Playfair Display"';
c.fillText('FestiCard', 70, 90);
c.fillStyle = '#f7f4ee';
c.font = '700 58px "Playfair Display"';
c.fillText('La magie des fêtes,', 70, 280);
c.fillStyle = '#e3c27d';
c.font = 'italic 700 58px "Playfair Display"';
c.fillText('à partager.', 70, 350);
c.fillStyle = 'rgba(247,244,238,0.78)';
c.font = '400 25px "DM Sans"';
c.fillText('Crée gratuitement ta carte de Noël 2026', 70, 440);
c.fillText('ou de vœux 2027 — sans compte.', 70, 482);
writeFileSync('public/og-image.png', og.toBuffer('image/png'));
console.log('assets ok');
