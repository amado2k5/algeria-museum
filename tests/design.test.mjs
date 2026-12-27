// The files that a tool of The Share makes, and three rules of its design (docs/engineering/04-design-system.md).
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, realpathSync, rmSync, symlinkSync, readdirSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { coloursIn, declarations } from '#engine/tools/check/contrast.ts';
import { comb } from '../site/templates/shell.ts';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const read = (file) => readFileSync(join(ROOT, file), 'utf8');
const sheets = readdirSync(join(ROOT, 'site/styles')).filter((f) => f.endsWith('.css') && !f.startsWith('.'));
// The declarations of a style sheet, without the @font-face rules: those name a face, they do not set text.
const rulesOf = (file) => declarations(read(`site/styles/${file}`).replace(/\/\*[\s\S]*?\*\//g, '').replace(/@font-face\s*\{[^}]*\}/g, ''));

test('the manifest, the font files and fonts.css are what tools/fonts.ts writes today', (t) => {
  // The tool writes into its own repository, so it runs in a copy.
  const copy = mkdtempSync(join(tmpdir(), 'museum-fonts-'));
  t.after(() => rmSync(copy, { recursive: true, force: true }));
  for (const p of ['package.json', 'museum.json', 'tools', 'site/design.json', 'site/fonts', 'site/styles']) cpSync(join(ROOT, p), join(copy, p), { recursive: true });
  symlinkSync(realpathSync(join(ROOT, '.engine')), join(copy, '.engine'));
  // What the tool writes is taken out first, so that nothing old can stand in for it.
  const made = (f) => (f.endsWith('.woff2')) || f === 'fonts.json' || f === 'sources.json';
  for (const f of readdirSync(join(copy, 'site/fonts')).filter(made)) rmSync(join(copy, 'site/fonts', f));
  rmSync(join(copy, 'site/styles/fonts.css'));
  execFileSync(process.execPath, [join(copy, 'tools/fonts.ts')], { stdio: 'pipe' });
  const list = (root) => readdirSync(join(root, 'site/fonts')).filter((f) => made(f) && !f.startsWith('.')).sort();
  assert.deepEqual(list(ROOT), list(copy), 'site/fonts holds other files than the tool makes');
  for (const f of [...list(ROOT).map((f) => `site/fonts/${f}`), 'site/styles/fonts.css']) {
    assert.ok(readFileSync(join(ROOT, f)).equals(readFileSync(join(copy, f))), `${f} is stale: run node tools/fonts.ts`);
  }
});

test('no style sheet but tokens.css types a colour', () => {
  for (const file of sheets.filter((f) => f !== 'tokens.css')) {
    const typed = declarations(read(`site/styles/${file}`)).filter((d) => coloursIn(d.prop, d.value).length);
    assert.deepEqual(typed.map((d) => `line ${d.line}: ${d.prop}: ${d.value}`), [], `${file} types a colour: use a token`);
  }
});

// The check `fonts` of the engine asks this of the built pages. This reads the sources, so it needs no build.
test('every stack of typefaces begins with a face that the museum serves', () => {
  const served = new Set(JSON.parse(read('site/fonts/fonts.json')).filter((r) => existsSync(join(ROOT, 'site/fonts', r.file))).map((r) => r.family));
  const all = sheets.flatMap((file) => rulesOf(file).map((d) => ({ ...d, file })));
  // A token that holds a stack: it names a family in quotes or ends in a generic one.
  const holds = all.filter((d) => d.prop.startsWith('--') && /^"|,\s*(serif|sans-serif|monospace)$/.test(d.value));
  const tokens = new Set(holds.map((d) => `var(${d.prop})`));
  const set = all.filter((d) => (d.prop === 'font-family' || d.prop === 'font') && d.value !== 'inherit');
  assert.ok(holds.length > 0 && set.length > 0, 'no stack was found');
  for (const d of [...holds, ...set]) {
    // The first family: what stands before the first comma, or the last word of a `font` without one.
    const first = /("[^"]*"|var\(--[\w-]+\)|[\w-]+)\s*(?:,|$)/.exec(d.value)?.[1] ?? '';
    assert.ok(tokens.has(first) || served.has(first.replaceAll('"', '')), `${d.file} line ${d.line}: "${d.prop}: ${d.value}" begins with no face of the museum`);
  }
});

// 04-design-system.md, section 3: "A share below 6 % is drawn at 6 % and says its true figure, so that its name can be
// read."
test('§3: a share below 6 % is drawn at 6 % and says its true figure', () => {
  const drawn = (counts) => [...comb(counts.map((n, i) => ({ name: `land ${i}`, n })), { label: 'lands' }).s.matchAll(/<li data-share="(\d+)">(.*?)<\/li>/g)];
  const [thin, wide] = drawn([2, 98]);
  assert.equal(thin[1], '6');
  assert.match(thin[2], /\b2 in every hundred\b.*drawn wider than its share/, 'the thin channel does not say its true figure');
  assert.equal(wide[1], '98');
  assert.deepEqual(drawn([6, 94]).map((m) => m[1]), ['6', '94']);
  // The style sheet gives each width that the template can write.
  const css = read('site/styles/widths.css');
  for (let n = 6; n <= 100; n++) assert.ok(css.includes(`.comb [data-share="${n}"] { --w: ${n}; }`), `widths.css has no width of ${n}`);
  assert.doesNotMatch(css, /data-share="[0-5]"/);
});
