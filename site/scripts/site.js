// On every page of The Share: the switch of the theme, the field, the keys of a comb, and the one movement of the museum.
import { searchAddress } from './search-keys.js';

const root = document.documentElement;

// The switch names the theme that it gives.
const button = document.querySelector('[data-switch="theme"]');
if (button) {
  const isDark = () => (root.dataset.theme ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
  const name = () => { button.textContent = isDark() ? button.dataset.light : button.dataset.dark; };
  button.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch { /* Storage is closed: the choice holds for this page. */ }
    name();
  });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', name);
  name();
  button.hidden = false;
}

// A field: the word goes behind the "#" of the address of the answers. A browser sends that part to no server.
document.addEventListener('submit', (event) => {
  const form = event.target;
  if (!(form instanceof HTMLFormElement) || !form.hasAttribute('data-find')) return;
  const word = form.querySelector('input').value.trim();
  if (!word) return;
  event.preventDefault();
  location.assign(searchAddress(word));
});

// The left and right keys, also those of a remote control, go from channel to channel.
document.addEventListener('keydown', (event) => {
  const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
  const comb = step && event.target instanceof Element ? event.target.closest('.comb') : null;
  if (!comb || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const links = [...comb.querySelectorAll('a.channel')];
  const next = links[links.indexOf(event.target.closest('a.channel')) + step];
  if (next) { event.preventDefault(); next.focus(); }
});

// Follow the channel: the chosen channel widens to the full width while the others narrow, and then its page opens.
const calm = matchMedia('(prefers-reduced-motion: reduce)');
document.addEventListener('click', (event) => {
  const link = event.target instanceof Element ? event.target.closest('.comb a.channel') : null;
  if (!link || calm.matches || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (new URL(link.href).pathname === location.pathname) return;
  event.preventDefault();
  link.closest('.comb').dataset.following = '';
  link.closest('li').dataset.chosen = '';
  setTimeout(() => location.assign(link.href), 280);
});
// A page that comes back from the memory of the browser stands as it was.
addEventListener('pageshow', (event) => {
  if (!event.persisted) return;
  for (const comb of document.querySelectorAll('[data-following]')) delete comb.dataset.following;
  for (const li of document.querySelectorAll('[data-chosen]')) delete li.dataset.chosen;
});
