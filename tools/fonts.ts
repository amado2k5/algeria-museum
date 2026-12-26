// Writes the typefaces that the museum serves: site/fonts/*.woff2, site/fonts/sources.json, site/fonts/fonts.json and
// site/styles/fonts.css, from the packages of fontsource in site/fonts/src/. Each file is served as it comes: the machine of
// the first build has no tool that cuts a woff2 file. A browser fetches a file only for the letters that a page prints, and
// the manifest states the characters that each file really holds. The one file that is cut is the sign after the Prophet's name:
// Mada lacks U+FDFA, so sign-after-the-name.woff2 holds that sign alone, out of Scheherazade New 400. The licence reserves the
// name Scheherazade for the whole font, so the cut one bears the name Share Sign. `museum fonts:subset` can take the place of this script.
//   node tools/fonts.ts
import { copyFileSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { readCmap } from '#engine/tools/fonts/cmap.ts';
import { scriptsOf, sourceMark, type Roles, type SourceFace } from '#engine/tools/fonts/faces.ts';

const root = join(import.meta.dirname, '..');
const fonts = join(root, 'site', 'fonts');
const json = <T>(...at: string[]): T => JSON.parse(readFileSync(join(root, ...at), 'utf8')) as T;
const config = json<{ scripts: { id: string; lang: string; font?: string }[] }>('museum.json');
const roles = json<{ faces: Roles }>('site', 'design.json').faces;

const FAMILIES = [['eb-garamond', 'EB Garamond'], ['inter', 'Inter'], ['mada', 'Mada']] as const;
const SUBSETS: Record<string, string> = { latin: 'latin', 'latin-ext': 'latin-ext', arabic: 'arab' };

for (const f of readdirSync(fonts)) if (f.endsWith('.woff2')) rmSync(join(fonts, f));
const faces: SourceFace[] = FAMILIES.flatMap(([dir, family]) => readdirSync(join(fonts, 'src', dir)).filter((f) => f.endsWith('.woff2')).sort().map((f) => {
  const part = /-(latin-ext|latin|arabic)-(\d+)-(normal|italic)\.woff2$/.exec(f);
  if (!part) throw new Error(`${f} does not name its letters, its weight and its style`);
  return { family, file: `${dir}/${f}`, weight: part[2]!, style: part[3]!, subsets: [SUBSETS[part[1]!]!], licence: `${dir}/LICENSE` };
}));
const SIGN = 'sign-after-the-name.woff2';
faces.push({ family: 'Share Sign', file: `scheherazade-new/${SIGN}`, weight: '400', style: 'normal', subsets: ['arab'], covers: '\uFDFA', cut_from: 'scheherazade-new/scheherazade-new-arabic-400-normal.woff2', licence: 'scheherazade-new/LICENSE' });

const hex = (n: number) => n.toString(16).toUpperCase().padStart(4, '0');
function rangeOf(codes: Iterable<number>): string {
  const runs: [number, number][] = [];
  for (const c of [...codes].sort((a, b) => a - b)) { const last = runs.at(-1); if (last && c === last[1] + 1) last[1] = c; else runs.push([c, c]); }
  return runs.map(([a, b]) => (a === b ? `U+${hex(a)}` : `U+${hex(a)}-${hex(b)}`)).join(', ');
}

const rows = faces.map((face) => {
  const from = join(fonts, 'src', face.file), file = face.file.split('/')[1]!, to = join(fonts, file), subset = face.subsets![0]!;
  copyFileSync(from, to);
  const scripts = scriptsOf(face.family, roles, faces, config.scripts);
  return { family: face.family, weight: face.weight, style: face.style!, subset, file, ...(subset === 'arab' ? { script: 'arab' } : {}), range: rangeOf(readCmap(readFileSync(to))), scripts, source: sourceMark(face, readFileSync(from), scripts) };
});

writeFileSync(join(fonts, 'sources.json'), `${JSON.stringify({ about: 'The typefaces of The Share: EB Garamond, Inter and Mada, from the packages @fontsource/eb-garamond, @fontsource/inter and @fontsource/mada, each version 6.0.0, and Share Sign, which is the sign U+FDFA alone, cut from Scheherazade New 400 of the package @fontsource/scheherazade-new; all of them under the SIL Open Font License 1.1. The licence stands beside the files in site/fonts/src/.', faces }, null, 1)}\n`);
writeFileSync(join(fonts, 'fonts.json'), `${JSON.stringify(rows, null, 1)}\n`);
writeFileSync(join(root, 'site', 'styles', 'fonts.css'), [
  '/* Written by tools/fonts.ts from site/fonts/fonts.json. Do not edit by hand. */',
  ...rows.map((r) => `@font-face { font-family: "${r.family}"; font-style: ${r.style}; font-weight: ${r.weight}; font-display: swap; src: url(../fonts/${r.file}) format("woff2"); unicode-range: ${r.range}; }`),
  readFileSync(join(fonts, 'fallback.css'), 'utf8').trim(), ''].join('\n'));
console.log(rows.map((r) => `${r.file} ${readFileSync(join(fonts, r.file)).length}`).join('\n'));
console.log('all', rows.reduce((n, r) => n + readFileSync(join(fonts, r.file)).length, 0));
