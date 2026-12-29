// Rend tous les modèles en PNG avec @napi-rs/canvas (test visuel hors navigateur).
import { createCanvas, GlobalFonts } from '@napi-rs/canvas';
import { readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { renderCard, FORMATS } from '../src/lib/render';
import { TEMPLATES } from '../src/templates';
import { createSampleState } from '../src/lib/cardState';
import type { FormatId } from '../src/types';

const fontsRoot = 'node_modules/@fontsource';
let n = 0;
for (const pkg of readdirSync(fontsRoot)) {
  const files = join(fontsRoot, pkg, 'files');
  for (const f of readdirSync(files)) {
    if (!f.includes('-latin-') || !f.endsWith('.woff2')) continue;
    const m = f.match(/^(.*)-latin-(\d+)-(normal|italic)\.woff2$/);
    if (!m) continue;
    const fam = pkg.replace('@fontsource/', '').split('-').map((s) => s[0].toUpperCase() + s.slice(1)).join(' ');
    if (GlobalFonts.registerFromPath(join(files, f), fam)) n++;
  }
}
console.log('fonts registered:', n, GlobalFonts.families.map((f) => f.family).filter((f) => /Playfair|Dm|DM|Great|Cormorant|Cinzel|Dancing/.test(f)).slice(0, 12));

const out = process.argv[2] ?? '/tmp/festicard-out';
mkdirSync(out, { recursive: true });
const formats = (process.argv[3] ?? 'feed').split(',') as FormatId[];
const only = process.argv[4];
for (const tpl of TEMPLATES) {
  if (only && tpl.id !== only) continue;
  for (const fmt of formats) {
    const { w, h } = FORMATS[fmt];
    const canvas = createCanvas(w, h);
    const ctx = canvas.getContext('2d') as unknown as CanvasRenderingContext2D;
    renderCard(ctx, createSampleState(tpl.id, fmt), { placeholder: 'sample' });
    writeFileSync(join(out, `${tpl.id}-${fmt}.png`), canvas.toBuffer('image/png'));
  }
}
console.log('done');
