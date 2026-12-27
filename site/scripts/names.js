// What the page of the answers and the page between two records share: small files of the build, and names looked up in them.
import { answer, idKeys, idUrl, scriptOf } from './search-keys.js';

export const say = (text, ...args) => text.replace(/\{(\d)\}/g, (_, i) => String(args[Number(i)]));
export function el(tag, attrs, ...kids) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs ?? {})) if (v !== undefined && v !== '') node.setAttribute(k, v);
  node.append(...kids);
  return node;
}

const files = new Map();
/**
 * One file of the build. Null: it did not come, and it is asked for again the next time. Undefined: the build has no such file,
 * because no name or no text holds such a word.
 */
export function load(url) {
  if (!files.has(url)) files.set(url, fetch(url).then((r) => (r.ok ? r.json() : r.status === 404 ? undefined : null)).catch(() => null).then((x) => { if (x === null) files.delete(url); return x; }));
  return files.get(url);
}

/** The records whose name or number is `word`. `failed` says that the names did not load. */
export async function look(word) {
  const index = await load('/search/index.json');
  if (!index) return { q: word, hits: [], loose: [], failed: true };
  const found = await answer(word, index, load, await load('/search/guides.json'));
  const numbered = (await Promise.all(idKeys(word).map(async (key) => (await load(idUrl(key)))?.[key] ?? []))).flat().map(([url, label, hint]) => ({ url, label, name: label, hint }));
  const seen = new Set(numbered.map((x) => x.url));
  return { ...found, q: word, short: numbered.length ? false : found.short, hits: [...numbered, ...found.hits.filter((x) => !seen.has(x.url))], loose: found.loose ?? [] };
}

/** One answer as a row: the name of the record, the name that was found when it is another one, and what tells it apart. */
export function row(hit) {
  const li = el('li', {}, hit.url ? el('a', { href: hit.url }, hit.label) : hit.label);
  if (hit.name && !hit.label.startsWith(hit.name)) { const { lang, dir } = scriptOf(hit.name); li.append(' ', el(dir ? 'bdi' : 'span', { lang, dir }, hit.name)); }
  if (hit.hint) li.append(' ', el('span', { class: 'small' }, hit.hint));
  return li;
}
