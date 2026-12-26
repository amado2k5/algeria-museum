// The answers of the field. The names and the texts are two services, and each says for itself when it has nothing or is away.
import { askedIn, scopeOf, searchAddress, within } from './search-keys.js';
import { passageUrl, snippet, textLookup } from './search-text.js';
import { el, load, look, row, say } from './names.js';

const root = document.documentElement;
const said = document.getElementById('find-said');
const names = document.getElementById('names-found');
const texts = document.getElementById('texts-found');
const input = document.getElementById('q');
const S = JSON.parse(names.dataset.strings);
const T = JSON.parse(texts.dataset.strings);
const before = said.textContent;
let turn = 0;

async function passages(word) {
  const index = await load('/search/text/index.json');
  if (!index) return null;
  if (!index.n) return [];
  let away = false;
  const get = async (url) => { const x = await load(url); if (x === null) away = true; return x; };
  const { hits, terms } = await textLookup(word, index, get);
  const list = await Promise.all(hits.slice(0, 10).map(async (n) => ({ p: (await get(passageUrl(n, index.per)))?.p[n % index.per], terms })));
  const got = list.filter((x) => x.p);
  return got.length || !away ? Object.assign(got, { total: hits.length }) : null;
}

function showNames(found, word, scope) {
  const list = (hits) => el('ul', { class: 'rows' }, ...hits.slice(0, 60).map(row));
  if (found.failed) return names.replaceChildren(el('p', {}, S.failed, ' ', el('a', { href: '/ledger/place/' }, S.failedLink), '.'));
  if (found.short) return names.replaceChildren(el('p', {}, S.short));
  const kids = [];
  if (scope) kids.push(el('p', {}, S.scope, ' ', el('a', { href: searchAddress(word) }, say(S.whole, word))));
  else if (found.hits.length + found.loose.length > 1) kids.push(el('p', {}, el('a', { href: searchAddress(word, 'place') }, S.only)));
  if (found.guide) kids.push(el('h2', {}, found.guide[0]), list(found.guide[1].map(([url, label]) => ({ url, label }))));
  if (found.hits.length) kids.push(el('h2', {}, say(found.hits.length === 1 ? S.one : S.many, found.hits.length, found.as ?? word)), list(found.hits));
  if (found.loose.length) kids.push(found.hits.length ? el('h2', {}, S.similar) : el('p', {}, say(S.similarOnly, word)), list(found.loose));
  if (!found.hits.length && !found.loose.length && !found.guide) kids.push(el('p', {}, say(scope ? S.scopeNone : S.none, word)));
  names.replaceChildren(...kids);
}

function showTexts(list) {
  if (list === null) return texts.replaceChildren(el('p', {}, T.failed));
  if (!list.length) return texts.replaceChildren(el('p', {}, T.none));
  texts.replaceChildren(el('h2', {}, say(list.total === 1 ? T.titleOne : T.title, list.total)), el('ul', { class: 'rows' }, ...list.map(({ p: [url, title, kind, heading, text], terms }) =>
    el('li', {}, el('a', { href: url }, heading ? `${title}: ${heading}` : title), ' ', el('span', { class: 'small' }, kind), ' ', el('span', { class: 'desc' }, ...snippet(text, terms).map(([piece, hit]) => (hit ? el('mark', {}, piece) : piece)))))));
}

async function ask(raw, scope) {
  const word = raw.trim();
  const mine = ++turn;
  if (!word) { names.replaceChildren(); texts.replaceChildren(); said.textContent = before; root.removeAttribute('data-asked'); return; }
  root.setAttribute('data-asked', '');
  // The names come first: their index brings the spellings by which the texts are looked up too.
  const found = within(await look(word), scope);
  const list = await passages(word).catch(() => null);
  // The answer to an older question is dropped.
  if (mine !== turn) return;
  showNames(found, word, scope);
  if (found.short) texts.replaceChildren(); else showTexts(list);
  const n = found.hits.length;
  said.textContent = found.failed || found.short ? '' : n ? say(n === 1 ? S.one : S.many, n, found.as ?? word) : found.loose.length ? say(S.similarOnly, word) : list?.length ? say(S.textsOnly, word) : '';
  said.classList.toggle('vh', Boolean(said.textContent));
  root.toggleAttribute('data-empty', !n && !found.loose.length && !list?.length);
  root.setAttribute('data-answered', '');
}

let timer;
const scope = () => scopeOf(askedIn(location.hash));
input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(() => ask(input.value, scope()), 200); });
document.getElementById('find-form').addEventListener('submit', (event) => {
  event.preventDefault();
  clearTimeout(timer);
  if (input.value.trim()) history.replaceState(null, '', searchAddress(input.value.trim(), scope()));
  ask(input.value, scope());
});
function fromAddress() {
  const word = askedIn(location.hash).get('q');
  // Another "#" leads to a part of the page.
  if (word === null) return;
  input.value = word;
  ask(word, scope());
}
addEventListener('hashchange', fromAddress);
fromAddress();
