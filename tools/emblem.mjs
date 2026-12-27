#!/usr/bin/env node
// Makes the icons and the preview card from the emblem, site/static/emblem.svg, which is drawn by hand:
//   favicon.svg            the emblem
//   apple-touch-icon.png   the emblem, 180 by 180 px, on a ground of its own blue, without a transparent corner
//   share.jpg              the preview card, 1200 by 630 px: the name with its band, the emblem, and a comb of five bars
//
//   node tools/emblem.mjs    (needs the browser of the engine in .engine/)
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const STATIC = join(ROOT, 'site', 'static');
const json = (file) => JSON.parse(readFileSync(join(ROOT, file), 'utf8'));
const design = json('site/design.json');
const t = design.themes.light.tokens;
const emblem = readFileSync(join(STATIC, 'emblem.svg'), 'utf8');
const sized = (px) => emblem.replace('<svg ', `<svg width="${px}" height="${px}" `);
const face = json('site/fonts/fonts.json').find((f) => f.family === design.faces.reading && f.style === 'normal' && f.subset === 'latin' && /600/.test(f.weight));
const font = readFileSync(join(ROOT, 'site', 'fonts', face.file)).toString('base64');
const page = (body, css) => `<!doctype html><meta charset="utf-8"><style>@font-face { font-family: M; font-weight: 600; src: url(data:font/woff2;base64,${font}); } html, body { margin: 0; } ${css}</style>${body}`;

writeFileSync(join(STATIC, 'favicon.svg'), emblem);
const { chromium } = await import(pathToFileURL(join(ROOT, '.engine', 'node_modules', 'playwright', 'index.mjs')).href);
const browser = await chromium.launch();
try {
  const shot = async (width, height, html, file, type) => {
    const p = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
    await p.setContent(html, { waitUntil: 'load' });
    if (!await p.evaluate(`document.fonts.load('600 100px M').then((l) => l.length > 0)`)) throw new Error('the reading face did not load');
    await p.screenshot({ path: join(STATIC, file), type, ...(type === 'jpeg' ? { quality: 90 } : {}) });
    await p.close();
  };
  await shot(180, 180, page(sized(180), `body { background: ${t.focus}; } svg { display: block; }`), 'apple-touch-icon.png', 'png');
  // The five bars of the card and their widths: the picture of a comb, and no count.
  const bars = [374, 118, 256, 79, 157].map((w) => `<i style="width:${w}px"></i>`).join('');
  await shot(1200, 630, page(`<p>${design.name}</p>${sized(210)}<div>${bars}</div>`,
    `body { background: ${t.ground}; color: ${t.ink}; } p { position: absolute; left: 80px; top: 76px; margin: 0; padding-bottom: 28px; font: 600 169px/1 M; border-bottom: 14px solid ${t.band ?? t.accent}; } svg { position: absolute; right: 80px; top: 80px; } div { position: absolute; left: 80px; top: 400px; display: flex; gap: 14px; } i { height: 210px; background: ${t.ground2}; border-bottom: 20px solid ${t.band ?? t.accent}; }`), 'share.jpg', 'jpeg');
} finally { await browser.close(); }
