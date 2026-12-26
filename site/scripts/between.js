// Between two records: names are offered from the files of the field, and the steps come from the graph service.
import { el, load, look, row, say } from './names.js';

const root = document.documentElement;
const offer = document.getElementById('between-names');
const out = document.getElementById('between');
const N = JSON.parse(offer.dataset.strings);
const S = JSON.parse(out.dataset.strings);
const fields = { from: document.getElementById('between-from'), to: document.getElementById('between-to') };
const picked = {};
let turn = 0;

/** The address of a record and its id: a land stands at an address of the museum's own. */
const own = Object.entries(S.own);
const idOf = (url) => { const [, first, slug] = /^\/([^/]+)\/([^/]+)\/$/.exec(url) ?? []; return slug && `${own.find(([, base]) => base === `/${first}/`)?.[0] ?? first}/${slug}`; };
const urlOf = (id) => { const [cls, slug] = id.split('/'); return `${S.own[cls] ?? `/${cls}/`}${slug}/`; };

/** The names under the field that the visitor types in. A name is chosen with a button, so that nothing leaves the page. */
async function names(key, word) {
  const mine = ++turn;
  if (word.trim().length < 2) { offer.replaceChildren(); return; }
  const found = await look(word.trim());
  if (mine !== turn) return;
  const hits = [...found.hits, ...found.loose].filter((h) => h.url && idOf(h.url)).slice(0, 8);
  root.toggleAttribute('data-empty', !hits.length);
  if (found.failed) offer.replaceChildren(el('p', {}, N.failed, ' ', el('a', { href: '/ledger/' }, '/ledger/')));
  else if (!hits.length) offer.replaceChildren(el('p', {}, say(N.none, word.trim())));
  else offer.replaceChildren(el('p', {}, say(hits.length === 1 ? N.one : N.many, hits.length)), el('ul', { class: 'rows' }, ...hits.map((h) => {
    const li = row(h);
    const b = el('button', { type: 'button' }, h.label);
    b.addEventListener('click', () => { pick(key, idOf(h.url), h.label); offer.replaceChildren(); fields[key].focus(); });
    li.querySelector('a').replaceWith(b);
    return li;
  })));
}
function pick(key, id, label) { picked[key] = { id, label }; fields[key].value = label; }

/** The name of a record of the address, from the files of the field; else the words of its address. */
async function named(id) {
  const words = id.slice(id.indexOf('/') + 1).replaceAll('-', ' ');
  const found = await look(words);
  return [...found.hits, ...found.loose].find((h) => h.url === urlOf(id))?.label ?? words;
}

async function steps() {
  const [a, b] = [picked.from, picked.to];
  if (!a || !b) { out.replaceChildren(el('p', {}, S.choose)); return; }
  if (a.id === b.id) { out.replaceChildren(el('p', {}, S.same)); return; }
  let got;
  try {
    const res = await fetch(`/api/graph/path?${new URLSearchParams({ from: a.id, to: b.id })}`);
    if (!res.ok && res.status !== 404) throw new Error(String(res.status));
    got = res.status === 404 ? { found: false } : await res.json();
  } catch {
    out.replaceChildren(el('p', {}, S.failed), both(a, b));
    root.setAttribute('data-broken', '');
    return;
  }
  root.removeAttribute('data-broken');
  const path = got.found ? got.paths?.[0] : undefined;
  root.toggleAttribute('data-empty', !path);
  if (!path) { out.replaceChildren(el('p', {}, S.none), both(a, b)); return; }
  const label = Object.fromEntries(path.nodes.map((n) => [n.id, n.label]));
  const link = (id) => el('a', { href: urlOf(id) }, label[id] ?? id);
  out.replaceChildren(el('h2', {}, say(path.steps.length === 1 ? S.one : S.many, path.steps.length, a.label, b.label)),
    el('ol', { class: 'steps' }, ...path.steps.map((s) => el('li', {}, link(s.a), ' ', el('span', { class: 'small' }, S.relations[s.predicate] ?? s.predicate), ' ', link(s.b)))));
}
const both = (a, b) => el('ul', { class: 'rows' }, ...[a, b].map((x) => el('li', {}, el('a', { href: urlOf(x.id) }, x.label))));

let timer;
for (const [key, field] of Object.entries(fields)) field.addEventListener('input', () => { delete picked[key]; clearTimeout(timer); timer = setTimeout(() => names(key, field.value), 200); });
document.getElementById('between-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  for (const [key, field] of Object.entries(fields)) if (!picked[key] && field.value.trim()) {
    const hit = (await look(field.value.trim())).hits.find((h) => h.url && idOf(h.url));
    if (!hit) { await names(key, field.value); return; }
    pick(key, idOf(hit.url), hit.label);
  }
  if (picked.from && picked.to) history.replaceState(null, '', `/channel/?from=${picked.from.id}&to=${picked.to.id}`);
  offer.replaceChildren();
  await steps();
});

const asked = new URLSearchParams(location.search);
if (location.search.length > 1 || location.hash.length > 1) root.setAttribute('data-asked', '');
for (const key of ['from', 'to']) { const id = asked.get(key); if (id && /^[a-z]+\/[a-z0-9-]+$/.test(id)) pick(key, id, await named(id)); }
if (picked.from && picked.to) await steps();
// "#to=Tahert" opens the page with a word already typed in a field.
for (const [key, word] of new URLSearchParams(location.hash.slice(1))) if (fields[key] && word) { fields[key].value = word; await names(key, word); }
root.setAttribute('data-between-ready', '');
