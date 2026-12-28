// The home page and the six ways to divide what the museum holds. 03-information-architecture.md, sections 2.1 to 2.9.
import { config, country } from '#engine/tools/lib/config.mjs';
import type { Ctx } from '#engine/site/kit/museum.ts';
import { cites, name, thumb } from '#engine/site/kit/parts.ts';
import { chapterYears, listView, rowOf, sourceRows, timelineView } from '#engine/site/kit/views.ts';
import { hasPage } from '#engine/site/lib/floor.ts';
import { holdings } from '#engine/site/lib/holdings.ts';
import { h, join, type Raw } from '#engine/site/lib/html.ts';
import { capital, hasThumb, kindLabel } from '#engine/site/lib/labels.ts';
import { Notes } from '#engine/site/lib/prose.ts';
import { byImportance, type Area, type R, type Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';
import { pager } from './ledger.ts';
import { areaUrl, block, byLand, byPeriod, comb, counted, everything, field, follow, kindUrl, lede, linked, listUrl, periodUrl, plural, rowItem, rows, SHARES, shareUrl, unwritten, write, type Channel, type Share } from './shell.ts';

const factOf = (r: R | undefined, key: string) => r?.facts?.find((f) => f.k === key);
const widest = (list: readonly Channel[], n: number): Channel[] => [...list].sort((a, b) => b.n - a.n).slice(0, n);

/** The kinds of one class, the largest first. */
export function byKind(store: Store, cls: string, list: readonly R[]): (Channel & { kind: string })[] {
  // A class of one kind has no page for that kind: its own list is the same list.
  const one = new Set((store.byClass.get(cls) ?? []).map((r) => r.kind)).size < 2;
  return [...Map.groupBy(list, (r) => r.kind)].map(([kind, l]) => ({ name: capital(kindLabel(store, { cls, kind }, true)), n: l.length, href: one ? listUrl(cls) : kindUrl(cls, kind), kind })).sort((a, b) => b.n - a.n || (a.name < b.name ? -1 : 1));
}
export const languageOf = (r: R): string => String(factOf(r, 'language')?.v ?? '');
const slugWord = (s: string): string => s.toLowerCase().replace(/[^a-z]+/g, '-');
export const languageUrl = (language: string): string => `${shareUrl('language')}${slugWord(language)}/`;
export function byLanguage(store: Store): Channel[] {
  const groups = Map.groupBy(store.byClass.get('source') ?? [], languageOf);
  return [...groups].filter(([l]) => l).map(([l, list]) => ({ name: l, n: list.length, href: languageUrl(l) })).sort((a, b) => b.n - a.n || (a.name < b.name ? -1 : 1))
    .concat(groups.has('') ? [{ name: t('comb.noLanguage'), n: groups.get('')!.length, href: listUrl('source') }] : []);
}

/** Where the objects are kept: in the country, abroad, in both, or not named. */
export type Kept = 'here' | 'abroad' | 'both' | 'unnamed';
export const isHere = (holder: R): boolean => factOf(holder, 'country')?.v === country().name;
export function keptOf(store: Store, o: R): Kept {
  const by = (o.rel ?? []).filter((e) => e[0] === 'held_by').map((e) => store.byId.get(e[1])).filter((x): x is R => Boolean(x));
  if (!by.length) return 'unnamed';
  const here = by.filter(isHere).length;
  return here === by.length ? 'here' : here ? 'both' : 'abroad';
}
const KEPT: readonly Kept[] = ['here', 'abroad', 'both', 'unnamed'];
const byKept = (store: Store): Channel[] => KEPT.map((k) => ({ name: t(`kept.${k}`), n: (store.byClass.get('object') ?? []).filter((o) => keptOf(store, o) === k).length, href: `${shareUrl('holder')}#kept-${k}` }));
const byHolder = (store: Store): Channel[] => holdings(store).keepers.map(({ x, n }) => ({ name: x.label, n, ...(hasPage(store, x) ? { href: x.url } : {}) }));

const bestPicture = (store: Store, list: readonly R[]): Raw | '' => { const r = [...list].sort(byImportance).find((x) => hasThumb(store, x) && hasPage(store, x)); return r ? thumb(store, r) : ''; };

export function homePage(ctx: Ctx): void {
  const { store } = ctx;
  const all = counted(store);
  const lands = byLand(store, all, areaUrl, '/ledger/');
  const channels = lands.channels.map((c) => { const a = store.areas.find((x) => areaUrl(x) === c.href); return a ? { ...c, picture: bestPicture(store, all.filter((r) => r.area === a.id)) } : c; });
  const named = widest(lands.channels.filter((c) => store.areas.some((a) => areaUrl(a) === c.href)), lands.channels.length);
  const stories = [...(store.byClass.get('story') ?? [])].sort(byImportance).slice(0, 3);
  const { title, tagline } = config();
  write(ctx, '/', { family: 'home' }, { title, desc: tagline, page: 'home', top: h`${lede(t('home.line'))}${field('find-home')}` }, h`
${block('comb', t('home.comb'), comb(channels, { label: t('home.comb'), none: lands.none }), 'wide first')}
${block('ways', t('home.ways'), h`<ul class="rows ways">${SHARES.map((s) => h`<li><a href="${shareUrl(s)}">${t(`share.${s}`)}</a> <span class="desc">${t(`share.${s}.line`)}</span></li>`)}</ul>`)}
${block('stories', t('home.stories'), rows(stories.map((s) => rowOf(store, s))))}
${follow([
    named[0] ? { text: t('home.widest', named[0].name), href: named[0].href!, n: named[0].n } : undefined,
    named.length > 1 ? { text: t('home.thinnest', named.at(-1)!.name), href: named.at(-1)!.href!, n: named.at(-1)!.n } : undefined,
    { text: t('names.title'), href: '/ledger/' }])}`);
}

/** The other shares, for the last block of a share. */
const others = (here?: Share) => SHARES.filter((s) => s !== here).map((s) => ({ text: t(`share.${s}`), href: shareUrl(s) }));
const page = (ctx: Ctx, s: Share, body: Raw, top: Raw | '' = ''): void =>
  write(ctx, shareUrl(s), { family: s === 'region' ? 'share-land' : `share-${s}` }, { title: t(`share.${s}`), desc: t(`share.${s}.desc`), share: s, trail: [everything(ctx.store), { text: t('shares.title'), href: '/share/' }], top }, body);

export function sharePages(ctx: Ctx): void {
  const { store } = ctx;
  const all = counted(store);
  const three = (list: readonly Channel[]): Raw | '' => { const top = widest(list.filter((c) => c.n), 3); return top.length ? h`<p>${t('shares.widest')} ${join(top.map((c) => h`${c.href ? h`<a href="${c.href}">${c.name}</a>` : c.name}`), '; ')}.</p>` : ''; };
  const wide: Record<Share, Raw | ''> = {
    region: three(byLand(store, all, areaUrl).channels), period: three(byPeriod(store, all, periodUrl).channels), people: h`<p>${t('people.line')}</p>`,
    kind: three((['object', 'monument', 'work'] as const).flatMap((c) => byKind(store, c, store.byClass.get(c) ?? []))), holder: three(byHolder(store)), language: three(byLanguage(store)),
  };
  write(ctx, '/share/', { family: 'shares' }, { title: t('shares.title'), desc: t('shares.desc'), trail: [everything(store)], top: lede(t('shares.desc')) }, h`
${SHARES.map((s) => block(s, h`<a href="${shareUrl(s)}">${t(`share.${s}`)}</a>`, h`<p>${t(`share.${s}.line`)}</p>${wide[s]}`))}
<p class="block"><a href="/about/method/">${t('about.method.title')}</a></p>
${follow(others())}`);
  landsPage(ctx, all);
  periodsPage(ctx, all);
  peoplesPage(ctx);
  thingsPage(ctx);
  holdersPage(ctx);
  languagePages(ctx);
}

function landsPage(ctx: Ctx, all: readonly R[]): void {
  const { store } = ctx;
  const lands = byLand(store, all, areaUrl, '/ledger/');
  const notes = new Notes();
  const of = (a: Area): R | undefined => store.byId.get(a.id);
  const cell = (a: Area, key: string): Raw | string => { const r = of(a); const f = factOf(r, key); const s = typeof f?.s === 'number' ? r?.src?.[f.s] : r?.src?.[0]; return f ? h`${f.v}${s ? cites(notes.add({ id: s.id, ...(s.loc ? { loc: s.loc } : {}) })) : ''}` : ''; };
  // A share of the country's area or people has its column only when every land has the fact (docs/engineering/03-information-architecture.md, section 2.3).
  const shares = ([['area_share', 'lands.area'], ['population_share', 'lands.people']] as const).filter(([key]) => store.areas.every((a) => factOf(of(a), key)));
  const part = (a: Area): string => { const n = all.filter((r) => r.area === a.id).length; return n ? t('lands.part', Math.max(1, Math.round((n * 100) / all.length))) : t('lands.noRecord'); };
  const table = h`<div class="m-table" tabindex="0" role="region" aria-labelledby="h-table"><table><thead><tr><th scope="col">${t('lands.land')}</th><th scope="col">${t('lands.records')}</th>${shares.map(([, word]) => h`<th scope="col">${t(word)}</th>`)}</tr></thead><tbody>${store.areas.map((a) => h`<tr><th scope="row"><a href="${areaUrl(a)}">${a.label}</a></th><td>${part(a)}</td>${shares.map(([key]) => h`<td>${cell(a, key)}</td>`)}</tr>`)}</tbody></table></div>`;
  const list = h`<ul class="rows">${store.areas.map((a) => { const units = all.filter((r) => r.area === a.id && r.cls === 'place' && r.kind === 'province'); return h`<li><a href="${areaUrl(a)}">${a.label}</a> <span class="desc">${of(a)?.desc ?? ''}</span>${units.length ? h` <span class="small">${join(units.map((u) => linked(store, u)), ', ')}</span>` : ''}</li>`; })}</ul>`;
  page(ctx, 'region', h`
${block('comb', t('share.region.comb'), comb(lands.channels, { label: t('share.region.comb'), none: lands.none }), 'wide first')}
${block('table', t('lands.table'), table, 'wide')}
${block('list', t('lands.list'), list)}
<p class="block"><a href="/map/">${t('place.onMap')}</a></p>
${notes.list.length ? block('sources', t('rec.sources'), h`<ol class="sources">${sourceRows(store, notes).map((s) => h`<li id="src-${s.n}">${s.label}</li>`)}</ol>`) : ''}
${follow(others('region'))}`);
}

function periodsPage(ctx: Ctx, all: readonly R[]): void {
  const { store } = ctx;
  const periods = byPeriod(store, all, periodUrl, '/ledger/');
  const channels = periods.channels.map((c) => { const p = store.chapters.find((x) => periodUrl(x.id) === c.href); return p ? { ...c, note: chapterYears(p) } : c; });
  const events = timelineView(store, { most: 5 }).filter((x) => x.rows.length);
  page(ctx, 'period', h`
${block('comb', t('share.period.comb'), h`${comb(channels, { label: t('share.period.comb'), none: periods.none })}<p>${t('periods.width')} ${t('periods.overlap')}</p>`, 'wide first')}
${block('events', t('periods.events'), h`${events.map((x) => h`<h3><a href="${periodUrl(x.chapter.id)}">${x.chapter.label}</a></h3>${rows(x.rows)}`)}`)}
${follow(others('period'))}`);
}

function peoplesPage(ctx: Ctx): void {
  const { store } = ctx;
  const list = (store.byClass.get('group') ?? []).filter((r) => r.kind === 'people' || r.kind === 'religious-community').sort((a, b) => (a.sort < b.sort ? -1 : 1));
  const own = (r: R): Raw => { const n = r.names?.find((x) => x.lang === 'ber-Latn' || x.lang === 'kab') ?? r.names?.[0]; return n ? h` ${name(n.t, n.lang)}` : h``; };
  page(ctx, 'people', h`
${list.length ? h`${block('comb', t('share.people.comb'), h`<div class="comb-box"><ol class="comb equal">${list.map((r) => h`<li>${hasPage(store, r) ? h`<a class="channel" href="${r.url}"><span class="name">${r.label}</span></a>` : h`<div class="channel"><span class="name">${r.label}</span></div>`}</li>`)}</ol></div><p>${t('people.own')}</p>`, 'wide first')}
${block('names', t('people.names'), h`<ul class="rows">${list.map((r) => h`<li>${linked(store, r)}${own(r)}${unwritten(r, !hasPage(store, r))} <span class="desc">${r.desc ?? ''}</span></li>`)}</ul>`)}` : h`<p class="block">${t('people.none')}</p>`}
<ul class="block rows"><li><a href="${listUrl('person')}">${t('people.persons')}</a></li><li><a href="${listUrl('group')}">${t('people.groups')}</a></li></ul>
${follow(others('people'))}`, lede(t('people.line')));
}

function thingsPage(ctx: Ctx): void {
  const { store } = ctx;
  page(ctx, 'kind', h`
${(['object', 'monument', 'work'] as const).map((cls) => { const list = store.byClass.get(cls) ?? []; const title = t('things.byKind', plural(store, cls)); return block(cls, title, list.length ? comb(byKind(store, cls, list), { label: title, claim: `records:${cls}`, rest: listUrl(cls) }) : h`<p>${t('things.none')}</p>`, 'wide'); })}
${block('holds', t('object.holds'), h`<ul class="rows">${byKept(store).filter((c) => c.n).map((c) => h`<li><a href="${c.href}">${c.name}</a> <span class="n">${c.n}</span></li>`)}</ul><p><a href="${shareUrl('holder')}">${t('things.holders')}</a></p>`)}
<p class="block"><a href="${listUrl('topic')}">${t('things.topics')}</a></p>
${follow(others('kind'))}`);
}

function holdersPage(ctx: Ctx): void {
  const { store } = ctx;
  const objects = [...(store.byClass.get('object') ?? [])].sort(byImportance);
  const kept = byKept(store);
  const places = Map.groupBy(store.byClass.get('holder') ?? [], (r) => String(factOf(r, 'country')?.v ?? ''));
  const back = objects.filter((o) => factOf(o, 'returned'));
  page(ctx, 'holder', h`
${block('comb', t('holders.where'), comb(kept, { label: t('holders.where'), claim: 'records:object' }), 'wide first')}
${block('keepers', t('holders.who'), h`${comb(byHolder(store), { label: t('holders.who'), rest: listUrl('holder') })}<p>${t('holders.twice')}</p>`, 'wide')}
${KEPT.map((k) => block(`${k}-list`, t(`kept.${k}`), h`${objects.some((o) => keptOf(store, o) === k) ? h`<ul class="rows" id="kept-${k}">${objects.filter((o) => keptOf(store, o) === k).map((o) => rowItem(rowOf(store, o)))}</ul>` : ''}`))}
${block('returned', t('holders.returned'), rows(back.map((o) => rowOf(store, o))))}
${block('countries', t('holders.countries'), h`${[...places].sort(([a], [b]) => (a < b ? -1 : 1)).map(([land, list]) => h`<h3>${land || t('comb.noCountry')}</h3><ul class="rows">${list.map((r) => h`<li>${linked(store, r)}${factOf(r, 'city') ? h` <span class="small">${factOf(r, 'city')!.v}</span>` : ''}</li>`)}</ul>`)}`)}
${follow(others('holder'))}`);
}

function languagePages(ctx: Ctx): void {
  const { store } = ctx;
  const list = byLanguage(store);
  page(ctx, 'language', h`
${block('comb', t('language.comb'), h`${comb(list, { label: t('language.comb'), of: 'sources', claim: 'records:source' })}<p>${t('language.note')}</p>`, 'wide first')}
${follow(others('language'))}`);
  for (const [language, sourcesOf] of Map.groupBy((store.byClass.get('source') ?? []).filter(languageOf), languageOf)) {
    const url = languageUrl(language);
    const kinds = byKind(store, 'source', sourcesOf);
    const items = kinds.flatMap((k) => sourcesOf.filter((r) => r.kind === k.kind).sort((a, b) => (a.sort < b.sort ? -1 : 1)));
    const title = t('language.title', language);
    // The list stands in the order of the channels, and each channel leads to its first source.
    const pages = listView(store, { base: url, items });
    const first = new Map<string, string>();
    for (const p of pages) for (const r of p.rows) if (!first.has(r.r.kind)) first.set(r.r.kind, `${p.url}#k-${r.r.kind}`);
    for (const p of pages) {
      write(ctx, p.url, { family: 'language' }, { title: p.n > 1 ? t('list.titlePage', title, p.n) : title, desc: t('language.desc', language), share: 'language', trail: [everything(store), { text: t('share.language'), href: shareUrl('language') }] }, h`
${p.n === 1 ? block('comb', t('language.kinds'), comb(kinds.map((k) => ({ ...k, href: first.get(k.kind)! })), { label: t('language.kinds') }), 'wide first') : ''}
${block('list', t('list.these'), h`<ul class="rows">${p.rows.map((r) => rowItem(r, '', first.get(r.r.kind) === `${p.url}#k-${r.r.kind}` && p.rows.find((x) => x.r.kind === r.r.kind) === r ? `k-${r.r.kind}` : ''))}</ul>${pager(p)}`)}
${follow([{ text: t('share.language'), href: shareUrl('language') }, { text: t('source.all'), href: listUrl('source') }])}`);
    }
  }
}
