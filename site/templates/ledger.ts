// Every list from A to Z: 03-information-architecture.md, sections 2.27 to 2.30.
import type { Ctx } from '#engine/site/kit/museum.ts';
import { azView, listView, rowOf, type AzView, type ListPage } from '#engine/site/kit/views.ts';
import { h, num, raw, type Raw } from '#engine/site/lib/html.ts';
import { capital, kindLabel } from '#engine/site/lib/labels.ts';
import { byImportance, STORY_CLASSES, type R, type Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';
import { byKind, isHere, keptOf } from './shares.ts';
import { areaUrl, block, byLand, byPeriod, comb, everything, figure, follow, headerWays, kindUrl, listUrl, periodUrl, plural, rowItem, rows, SHARE_OF, shareUrl, write, type Channel, type Combed } from './shell.ts';

export const LISTS = [...STORY_CLASSES, 'holder', 'source', 'story'] as const;

export function pager(p: ListPage): Raw | '' {
  if (p.pages < 2) return '';
  return h`<nav class="pager" aria-label="${t('list.pages')}"><p>${t('list.page', p.n, p.pages)}</p><ul>${p.prev ? h`<li><a rel="prev" href="${p.prev}">${t('list.prev')}</a></li>` : ''}${p.numbers.map((x) => (x ? h`<li><a href="${x.url}"${x.n === p.n ? raw(' aria-current="page"') : ''}>${x.n}</a></li>` : h`<li aria-hidden="true">…</li>`))}${p.next ? h`<li><a rel="next" href="${p.next}">${t('list.next')}</a></li>` : ''}</ul></nav>`;
}

/** The count of a list, marked for the check `claims`. */
const countLine = (n: number, claim: string): Raw => { const [before = '', after = ''] = t('list.count', '\u0000').split('\u0000'); return h`<p class="count">${before}<span class="n" data-claim="${claim}">${num(n)}</span>${after}</p>`; };
const letters = (az: AzView, here = ''): Raw => h`<nav class="letters" aria-label="${t('list.letters')}"><ul>${az.letters.map((l) => h`<li><a href="${l.url}"${l.letter === here ? raw(' aria-current="page"') : ''}>${l.letter.toUpperCase()}</a> <span class="n">${num(l.count)}</span></li>`)}</ul></nav>`;

/** The comb of one class: by land, by period, by where a thing is kept, or by kind. */
function combOf(store: Store, cls: string, items: readonly R[]): { label: string; c: Combed } {
  const only = (channels: Channel[]): Combed => ({ channels, none: [] });
  if (['place', 'monument', 'route'].includes(cls)) return { label: t('list.byLand'), c: byLand(store, items, areaUrl, '/ledger/') };
  if (['person', 'state', 'event', 'work'].includes(cls)) return { label: t('list.byPeriod'), c: byPeriod(store, items, periodUrl, '/ledger/') };
  if (cls === 'object') return { label: t('holders.where'), c: only((['here', 'abroad', 'both', 'unnamed'] as const).map((k) => ({ name: t(`kept.${k}`), n: items.filter((o) => keptOf(store, o) === k).length, href: shareUrl('holder') }))) };
  if (cls === 'holder') return { label: t('holders.where'), c: only((['here', 'abroad'] as const).map((k) => ({ name: t(`kept.${k}`), n: items.filter((x) => isHere(x) === (k === 'here')).length, href: shareUrl('holder') }))) };
  return { label: t('list.byKind'), c: only(byKind(store, cls, items)) };
}

export function ledgerPages(ctx: Ctx): void {
  const { store } = ctx;
  const all = [everything(store), { text: t('names.title'), href: '/ledger/' }];
  const ten = STORY_CLASSES.map((c) => ({ name: plural(store, c), n: (store.byClass.get(c) ?? []).length, href: listUrl(c) }));
  write(ctx, '/ledger/', { family: 'names' }, { title: t('names.title'), desc: t('names.desc'), trail: [everything(store)] }, h`
${block('comb', t('names.comb'), comb(ten, { label: t('names.comb'), none: ten.filter((c) => !c.n) }), 'wide first')}
${block('rest', t('names.rest'), h`<ul class="rows">${(['holder', 'source', 'story'] as const).map((c) => h`<li><a href="${listUrl(c)}">${plural(store, c)}</a> ${figure((store.byClass.get(c) ?? []).length, `records:${c}`)}</li>`)}</ul>`)}
${follow(headerWays())}`);
  for (const cls of LISTS) {
    const items = store.byClass.get(cls) ?? [];
    const base = listUrl(cls);
    const word = plural(store, cls);
    const share = SHARE_OF[cls];
    const az = azView(store, { base, items });
    const { label, c } = combOf(store, cls, items);
    const kinds = byKind(store, cls, items);
    write(ctx, base, { family: 'names-class' }, { title: t('names.class', word), desc: t('names.classDesc', word), ...(share ? { share } : {}), trail: all, top: items.length ? countLine(items.length, `records:${cls}`) : '' }, h`
${items.length ? h`${block('comb', label, comb(c.channels, { label, none: c.none, claim: `records:${cls}` }), 'wide first')}
${block('letters', t('list.letters'), letters(az))}
${block('first', t('names.first'), rows(items.slice().sort(byImportance).slice(0, 8).map((r) => rowOf(store, r))))}
${kinds.length > 1 ? block('kinds', t('names.kinds'), h`<ul class="rows">${kinds.map((k) => h`<li><a href="${k.href!}">${k.name}</a> ${figure(k.n)}</li>`)}</ul>`) : ''}` : h`<p class="block">${t('list.empty')}</p>`}
${follow([{ text: t('names.title'), href: '/ledger/' }, share ? { text: t(`share.${share}`), href: shareUrl(share) } : undefined])}`);
    const trail = [everything(store), { text: t('names.class', word), href: base, n: items.length }];
    az.letters.forEach((l, i) => {
      const next = az.letters[i + 1] ?? (i ? az.letters[0] : undefined);
      const title = `${word}: ${l.letter.toUpperCase()}`;
      for (const p of l.pages) write(ctx, p.url, { family: 'letter' }, { title: p.n > 1 ? t('list.titlePage', title, p.n) : title, desc: t('list.letterDesc', word, l.letter.toUpperCase()), ...(share ? { share } : {}), trail, top: countLine(l.count, `records:${cls}:letter:${l.letter}`) }, h`
${block('letters', t('list.letters'), letters(az, l.letter))}
${block('list', t('list.these'), h`<ul class="rows">${p.rows.map((r) => rowItem(r))}</ul>${pager(p)}`)}
${follow([next ? { text: `${word}: ${next.letter.toUpperCase()}`, href: next.url, n: next.count } : undefined, { text: t('names.class', word), href: base }])}`);
    });
    if (kinds.length > 1) for (const [kind, list] of Map.groupBy(items, (r) => r.kind)) kindPages(ctx, cls, kind, list, trail);
  }
}

/** One kind: the comb and the list in the order of its channels. */
function kindPages(ctx: Ctx, cls: string, kind: string, list: readonly R[], trail: Parameters<typeof write>[3]['trail'] & object): void {
  const { store } = ctx;
  const base = kindUrl(cls, kind);
  const labelForKind = capital(kindLabel(store, { cls, kind }, true));
  const shared = [...store.byClass].some(([other, records]) =>
    other !== cls && records.some((r) => capital(kindLabel(store, r, true)) === labelForKind));
  const title = shared ? `${plural(store, cls)} · ${labelForKind}` : labelForKind;
  const holderOf = (r: R): R | undefined => store.byId.get((r.rel ?? []).find((e) => e[0] === 'held_by')?.[1] ?? '');
  const keyOf = (r: R): string => (cls === 'object' ? holderOf(r)?.id ?? '' : r.area ?? '');
  const nameOf = (k: string): string => (k ? store.areas.find((a) => a.id === k)?.label ?? store.byId.get(k)?.label ?? k : t(cls === 'object' ? 'comb.noHolder' : 'comb.noLand'));
  const order = store.areas.map((a) => a.id);
  const groups = [...Map.groupBy([...list].sort(byImportance), keyOf)].sort(([a, x], [b, y]) => Number(!a) - Number(!b) || (cls === 'object' ? y.length - x.length : order.indexOf(a) - order.indexOf(b)));
  const items = groups.flatMap(([, l]) => l);
  const pages = listView(store, { base, items });
  const start = new Map<R, string>();
  const channels = groups.map(([k, l], i) => {
    start.set(l[0]!, `c-${i + 1}`);
    const p = pages.find((x) => x.rows.some((r) => r.r === l[0]))!;
    return { name: nameOf(k), n: l.length, href: `${p.url}#c-${i + 1}` };
  });
  const label = t(cls === 'object' ? 'list.byHolder' : 'list.byLand');
  const share = SHARE_OF[cls];
  const claim = `records:${cls}:kind:${kind}`;
  for (const p of pages) write(ctx, p.url, { family: 'kind' }, { title: p.n > 1 ? t('list.titlePage', title, p.n) : title, desc: t('list.kindDesc', title), ...(share ? { share } : {}), trail, top: countLine(list.length, claim) }, h`
${p.n === 1 ? block('comb', label, comb(channels, { label, claim }), 'wide first') : ''}
${block('list', t('list.these'), h`<ul class="rows">${p.rows.map((r) => rowItem(r, '', start.get(r.r) ?? ''))}</ul>${pager(p)}`)}
${follow([{ text: t('names.class', plural(store, cls)), href: listUrl(cls) }, share ? { text: t(`share.${share}`), href: shareUrl(share) } : undefined])}`);
}
