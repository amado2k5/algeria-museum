// The page of one record, in the order of its class. 03-information-architecture.md, sections 2.13 to 2.26.
import type { Ctx } from '#engine/site/kit/museum.ts';
import { tensionView } from '#engine/site/kit/frames.ts';
import { cites, figure as picture, sourceLine } from '#engine/site/kit/parts.ts';
import { listView, recordView, rowOf, sourceRows, type Group, type RecordView, type SourceRow } from '#engine/site/kit/views.ts';
import { hasPage } from '#engine/site/lib/floor.ts';
import { dayWords } from '#engine/site/lib/dates.ts';
import { frameOf, openTensions, readPageReviews } from '#engine/site/lib/frames.ts';
import { h, raw, type Raw } from '#engine/site/lib/html.ts';
import { capital, kindLabel, museumNumber } from '#engine/site/lib/labels.ts';
import { Notes } from '#engine/site/lib/prose.ts';
import { byImportance, STORY_CLASSES, type R, type Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';
import { pager } from './ledger.ts';
import { factList, writtenAs, yearsLine } from './parts.ts';
import { byKind, isHere, languageOf, languageUrl } from './shares.ts';
import { mapped, still } from './still.ts';
import { areaUrl, block, byLand, byPeriod, cite, comb, document, everything, follow, isQuiet, kindUrl, lede, linked, listUrl, nameLine, periodUrl, plural, rowItem, rows, SHARE_OF, shareUrl, sources, write, type Channel, type Trail, type Way } from './shell.ts';

/** The classes whose records have a page of this kind, in the order of the lists. */
export const RECORDS = ['place', 'monument', 'object', 'person', 'state', 'group', 'event', 'work', 'topic', 'route', 'holder', 'source'] as const;

/** The tension cards of each page of accounts. A card waits for its second reader, as its page does. */
const CARDS: Readonly<Record<string, readonly string[]>> = {
  'state/rustamids': ['were-the-ibadis-kharijites'],
  'event/may-and-june-1945': ['how-many-died-in-may-and-june-1945'],
};

const fact = (r: R | undefined, key: string): string => String(r?.facts?.find((f) => f.k === key)?.v ?? '');
const to = (store: Store, r: R, edge: string): R[] => (r.rel ?? []).filter((e) => e[0] === edge).map((e) => store.byId.get(e[1])).filter((x): x is R => Boolean(x));
const from = (store: Store, r: R, edge: string): R[] => [...new Set(r.inb.filter((e) => e[0] === edge).map((e) => store.byId.get(e[1])).filter((x): x is R => Boolean(x)))];
const inUnit = (store: Store, id: string): number => STORY_CLASSES.reduce((n, c) => n + (store.byClass.get(c) ?? []).filter((r) => r.within?.includes(id)).length, 0);
const keeps = (store: Store, holder: R): R[] => from(store, holder, 'held_by').filter((r) => r.cls === 'object').sort(byImportance);

/** The channel to this page: a place goes by land, a person by period, an object by its holder, a source by its language. */
function trailOf(store: Store, v: RecordView): Trail {
  const { r } = v;
  const all = everything(store);
  const land = v.area ? [{ text: v.area.label, href: areaUrl(v.area), n: (store.inArea.get(v.area.id) ?? []).length }] : [];
  const period = v.chapter ? [{ text: v.chapter.label, href: periodUrl(v.chapter.id), n: (store.inChapter.get(v.chapter.id) ?? []).length }] : [];
  if (r.cls === 'object') return [all, ...to(store, r, 'held_by').slice(0, 1).map((x) => ({ text: x.label, ...(hasPage(store, x) ? { href: x.url } : {}), n: keeps(store, x).length }))];
  if (r.cls === 'holder') return [all, { text: t(isHere(r) ? 'kept.here' : 'kept.abroad'), href: shareUrl('holder') }];
  if (r.cls === 'source') return [all, { text: t('share.language'), href: shareUrl('language') }, ...(languageOf(r) ? [{ text: languageOf(r), href: languageUrl(languageOf(r)) }] : [])];
  if (r.cls === 'group') return [{ text: t('trail.all'), href: '/' }, { text: t('share.people'), href: shareUrl('people') }];
  if (['person', 'state', 'work', 'topic'].includes(r.cls)) return [all, ...(period.length ? period : land)];
  return [all, ...land, ...v.within.filter((x) => hasPage(store, x)).map((x) => ({ text: x.label, href: x.url, n: inUnit(store, x.id) }))];
}

/** "Follow the channel" of a record: the next record, and then every share that it belongs to. */
function waysOf(store: Store, v: RecordView): (Way | undefined)[] {
  const { r } = v;
  const next = v.later ?? v.way?.next;
  const holder = to(store, r, 'held_by').find((x) => hasPage(store, x));
  const alike = (store.byClass.get(r.cls) ?? []).filter((x) => x.kind === r.kind);
  const kinds = new Set((store.byClass.get(r.cls) ?? []).map((x) => x.kind));
  return [
    next && hasPage(store, next) ? { text: t('follow.next', next.label), href: next.url } : undefined,
    v.area ? { text: v.area.label, href: areaUrl(v.area), n: (store.inArea.get(v.area.id) ?? []).length } : undefined,
    v.chapter ? { text: v.chapter.label, href: periodUrl(v.chapter.id), n: (store.inChapter.get(v.chapter.id) ?? []).length } : undefined,
    kinds.size > 1 ? { text: capital(kindLabel(store, r, true)), href: kindUrl(r.cls, r.kind), n: alike.length } : { text: plural(store, r.cls), href: listUrl(r.cls), n: alike.length },
    r.cls === 'object' && holder ? { text: holder.label, href: holder.url, n: keeps(store, holder).length } : undefined,
    r.cls === 'source' && languageOf(r) ? { text: t('language.title', languageOf(r)), href: languageUrl(languageOf(r)) } : undefined,
    r.cls === 'holder' ? { text: t('share.holder'), href: shareUrl('holder') } : undefined,
  ];
}

const groupBlock = (store: Store, r: R, g: Group): Raw | '' => block(`g-${g.key}`, h`${g.title}${g.list.length > 1 ? h` <span class="n">${g.list.length}</span>` : ''}`,
  h`${rows(g.shown.map((x) => rowOf(store, x, { from: r.id, cert: g.cert })))}${g.rest ? h`<p><a href="${g.url}">${t('list.all', g.title)}</a></p>` : ''}`);

/** The connections, and under them the way to the page that ties two records. `skip` are groups that the page shows in a block of its own. */
function connected(store: Store, v: RecordView, skip: readonly string[] = [], first: readonly string[] = []): Raw | '' {
  const list = v.groups.filter((g) => !skip.includes(g.key));
  if (!v.groups.length) return '';
  const at = (g: Group): number => { const i = first.indexOf(g.list[0]!.cls); return i < 0 ? first.length : i; };
  return h`${list.toSorted((a, b) => at(a) - at(b)).map((g) => groupBlock(store, v.r, g))}<p class="block joined"><a href="/channel/?from=${encodeURIComponent(v.r.id).replace('%2F', '/')}">${t('rec.joined')}</a></p>`;
}

/** What the museum holds about a place, by class. A record tied twice counts once. */
function tiedComb(store: Store, v: RecordView): Raw | '' {
  const seen = new Set<R>();
  const channels = new Map<string, Channel>();
  for (const g of v.groups) for (const x of g.list) {
    if (seen.has(x)) continue;
    seen.add(x);
    const c = channels.get(x.cls) ?? { name: plural(store, x.cls), n: 0, href: `#h-g-${g.key}` };
    c.n++;
    channels.set(x.cls, c);
  }
  return seen.size ? block('comb', t('place.comb'), comb([...channels.values()].sort((a, b) => b.n - a.n), { label: t('place.comb'), ofRecord: true }), 'wide first') : h`<p class="block">${t('place.alone')}</p>`;
}

function whereBlock(store: Store, v: RecordView): Raw | '' {
  const p = v.position;
  return p ? block('where', t('place.where'), h`${still(store, [v.r], t('still.one', v.title))}<p>${p.text}${cites(p.note)}${p.doubt ? h` <span class="small">${p.doubt}</span>` : ''}</p><p><a href="/map/${v.r.area && mapped(store).includes(v.r) ? `#${v.r.id}` : ''}">${t('place.onMap')}</a></p>`) : '';
}
const nearBlock = (store: Store, v: RecordView): Raw | '' => (v.near.length ? block('near', t('place.near'), h`<ul class="rows">${v.near.map((x) => h`<li>${linked(store, x.rec)} <span class="small">${t('place.km', Math.round(x.km))}</span></li>`)}</ul>`) : '');
const datesBlock = (v: RecordView): Raw | '' => (v.dates.length ? h`<dl class="facts dates">${v.dates.map((d) => h`<div><dt>${d.label}</dt><dd>${d.text}${d.hijri ? h` <span class="m-derived">${t('rec.hijri', d.hijri)}</span>` : ''}${d.calendar ? h` <span class="small">${d.calendar}</span>` : ''}${d.remark ? h` <span class="small">${d.remark}</span>` : ''}${cites(d.note)}</dd></div>`)}</dl>` : '');
const lead = (store: Store, v: RecordView): Raw | '' => (v.pictures.lead ? picture(store, v.pictures.lead, { of: v.r, lead: true }) : '');
/** The account brings its own section and heading. */
const account = (v: RecordView): Raw | '' => (v.account ? h`<div class="block">${v.account}</div>` : '');
const facts = (v: RecordView, skip: readonly string[] = []): Raw | '' => { const list = v.facts.filter((f) => !skip.includes(f.key)); return list.length ? block('facts', t('rec.facts'), factList(list)) : ''; };
const more = (store: Store, v: RecordView): Raw | '' => (v.pictures.more.length ? block('pictures', t('rec.pictures'), h`${v.pictures.more.map((id) => picture(store, id, { of: v.r }))}`) : '');
const books = (v: RecordView): Raw | '' => (v.books.length ? block('books', t('rec.books'), h`<ul class="rows">${v.books.map((b) => h`<li><a href="${b.href}" rel="external">${b.book.label}</a> <span class="small">${b.by} · ${b.where}</span></li>`)}</ul>`) : '');
const ids = (v: RecordView): Raw | '' => (v.ids.length ? block('ids', t('rec.ids'), h`<ul class="rows">${v.ids.map((i) => h`<li><span class="small">${i.label}</span> <a href="${i.href}" rel="external"${i.lang ? raw(` hreflang="${i.lang}"`) : ''}>${i.text}</a></li>`)}</ul>`) : '');
const extras = (v: RecordView): Raw | '' => { const list = [v.tie, ...v.remarks, ...v.credits.map((c) => c.text)].filter(Boolean); return list.length ? h`<p class="block small">${list.join(' ')}</p>` : ''; };
const home = (v: RecordView): Raw | '' => (v.home ? h`<p class="block">${t('rec.home', v.home.name)}${v.home.url ? h` <a href="${v.home.url}" rel="external">${t('rec.home.open')}</a>` : ''}</p>` : '');

/** The rulers of a state in the order of their first year, each with the years that the source gives. */
function rulers(store: Store, r: R): Raw | '' {
  const list = r.inb.filter((e) => e[0] === 'ruler_of').map((e) => ({ x: store.byId.get(e[1]), from: e[2]?.from, to: e[2]?.to })).filter((e): e is { x: R; from: unknown; to: unknown } => Boolean(e.x)).sort((a, b) => Number(a.from ?? 0) - Number(b.from ?? 0));
  return list.length ? block('rulers', t('state.rulers'), h`<ol class="rows rulers">${list.map((e) => h`<li>${linked(store, e.x)} <span class="small">${e.from ? `${String(e.from)}–${String(e.to ?? '')}` : ''}</span>${e.x.desc ? h` <span class="desc">${e.x.desc}</span>` : ''}</li>`)}</ol>`) : '';
}

/** The blocks of a class, between the top of the page and "Written as". */
const BLOCKS: Record<string, (store: Store, v: RecordView) => Raw> = {
  place: (s, v) => {
    const tied = [...new Set(v.groups.flatMap((g) => g.list))];
    const periods = byPeriod(s, tied.filter((x) => x.chapter), periodUrl).channels;
    return h`${tiedComb(s, v)}${lead(s, v)}${account(v)}${periods.length ? block('periods', t('place.periods'), h`<ul class="rows">${periods.map((p) => h`<li><a href="${p.href}">${p.name}</a> <span class="n">${p.n}</span></li>`)}</ul>`) : ''}${connected(s, v, ['o-in_area'], ['monument', 'state', 'event', 'object', 'person'])}${whereBlock(s, v)}${nearBlock(s, v)}${facts(v)}`;
  },
  monument: (s, v) => h`${datesBlock(v)}${tiedComb(s, v)}${lead(s, v)}${account(v)}${facts(v)}${connected(s, v, [], ['object'])}${whereBlock(s, v)}${nearBlock(s, v)}`,
  object: (s, v) => {
    const holders = to(s, v.r, 'held_by');
    const number = museumNumber(v.r);
    const who = holders.length ? h`${holders.map((x) => h`<p>${t('object.holder')} ${linked(s, x)}${fact(x, 'city') ? `, ${fact(x, 'city')}` : ''}${fact(x, 'country') ? h` <span class="small">${fact(x, 'country')}</span>` : ''}</p>`)}${number ? h`<p class="small">${number}</p>` : ''}` : h`<p>${t('object.unnamed')}</p>`;
    const came = v.facts.filter((f) => ['provenance', 'returned', 'found'].includes(f.key));
    return h`${block('holder', t('object.who'), who)}${lead(s, v)}${datesBlock(v)}${block('came', t('object.came'), h`${came.length ? factList(came) : ''}${came.some((f) => f.key !== 'found') ? '' : h`<p>${t('object.noHistory')}</p>`}`)}${account(v)}${facts(v, ['provenance', 'returned', 'found'])}${connected(s, v, ['o-held_by'])}`;
  },
  holder: (s, v) => {
    const list = keeps(s, v.r);
    const land = byLand(s, list, areaUrl, listUrl('object'));
    return h`${block('keeps', t('holder.keeps'), h`<p>${t(list.length === 1 ? 'holder.countOne' : 'holder.count', list.length)} ${t('holder.more')}</p>${list.length ? comb(byKind(s, 'object', list), { label: t('holder.keeps'), ofRecord: true, rest: listUrl('object') }) : ''}`, 'wide first')}
${list.length ? block('lands', t('holder.lands'), comb(land.channels, { label: t('holder.lands'), ofRecord: true }), 'wide') : ''}${account(v)}${connected(s, v)}${facts(v)}`;
  },
  person: (s, v) => h`${datesBlock(v)}${lead(s, v)}${account(v)}${facts(v)}${connected(s, v)}`,
  state: (s, v) => h`${datesBlock(v)}${home(v)}${account(v)}${stateLists(s, v)}`,
  event: (s, v) => h`${datesBlock(v)}${account(v)}${connected(s, v, [], ['person', 'state', 'group'])}${facts(v)}`,
  source: (s, v) => {
    const rests = [...RECORDS, 'period', 'area'].flatMap((c) => (s.byClass.get(c) ?? []).filter((x) => x.id !== v.r.id && x.src.some((q) => q.id === v.r.id)));
    const by = [...Map.groupBy(rests, (x) => x.cls)].map(([c, l]) => ({ name: plural(s, c), n: l.length, href: `#h-rests-${c}`, list: l.sort(byImportance) })).sort((a, b) => b.n - a.n);
    return h`${facts(v)}${ids(v)}${rests.length ? h`${block('rests', t('source.rests'), comb(by, { label: t('source.rests'), ofRecord: true }), 'wide first')}${by.map((g) => block(`rests-${g.href.slice(9)}`, g.name, rows(g.list.slice(0, 40).map((x) => rowOf(s, x)))))}` : h`<p class="block">${t('source.none')}</p>`}`;
  },
  work: (s, v) => h`${datesBlock(v)}${lead(s, v)}${account(v)}${facts(v)}${connected(s, v)}`,
  route: (s, v) => h`${datesBlock(v)}${v.stops.length ? block('stops', t('route.stops'), h`<ol class="rows">${v.stops.map((x) => h`<li>${x.rec ? linked(s, x.rec) : x.text}${cites(x.note)}</li>`)}</ol>`) : ''}${account(v)}${connected(s, v)}`,
};
BLOCKS.topic = BLOCKS.work!;
BLOCKS.group = BLOCKS.work!;

/** A state: its rulers, its places, its events, its things, and what stood before and after it. */
function stateLists(s: Store, v: RecordView): Raw {
  // A list that names the rulers a second time says nothing new.
  const ruled = new Set(from(s, v.r, 'ruler_of'));
  const again = v.groups.filter((g) => g.list.every((x) => ruled.has(x))).map((g) => g.key);
  return h`${rulers(s, v.r)}${connected(s, v, [...again, 'o-in_area'], ['place', 'event', 'object', 'monument', 'work', 'state', 'person'])}${facts(v)}`;
}

/** One channel of a page of accounts: the label, the text, and its sources directly under it. An anchor stands once, at the first row of its source. */
function channelOf(id: string, title: string, text: Raw, notes: readonly number[], rowsOf: readonly SourceRow[], seen: Set<number>, level: 'h2' | 'h3'): Raw {
  const own = rowsOf.filter((s) => notes.includes(s.n));
  const line = (s: SourceRow): Raw => { if (seen.has(s.n)) return h`<li value="${s.n}">${raw(sourceLine(s).s.replace(/^<li[^>]*>|<\/li>$/g, ''))}</li>`; seen.add(s.n); return raw(sourceLine(s).s.replace('<li ', `<li value="${s.n}" `)); };
  const head = level === 'h2' ? h`<h2 id="h-${id}">${title}</h2>` : h`<h3 id="h-${id}">${title}</h3>`;
  return h`<section class="${level === 'h2' ? 'block' : 'reading'}" aria-labelledby="h-${id}">${head}${text}${own.length ? h`<ol class="sources" aria-label="${t('frame.sources', title)}">${own.map(line)}</ol>` : ''}</section>`;
}

/**
 * A page under a frame: 03-information-architecture.md, section 2.25. The order is that of the frame, and the channels are equal. Painful
 * history is quiet: no lists of the class, and the way out is its last line. Every other subject is a page of accounts in the usual colours.
 */
function framed(ctx: Ctx, v: RecordView): void {
  const { store } = ctx;
  const { r } = v;
  const f = v.frame!;
  const quiet = isQuiet(r);
  // The sources of the tension cards go on in the numbers of the page.
  const notes = new Notes();
  v.sources.forEach((s, i) => notes.add({ id: s.id, loc: `\u0000${i}` }));
  const cards = (CARDS[r.id] ?? []).filter((slug) => openTensions().has(slug)).map((slug) => tensionView(slug, notes)).filter((x) => x !== undefined);
  const list = [...v.sources, ...sourceRows(store, notes).slice(v.sources.length)];
  const seen = new Set<number>();
  const used = (text: string): number[] => [...new Set([...text.matchAll(/href="#src-(\d+)"/g)].map((m) => Number(m[1])))];
  const words = frameOf(r.id)?.left_to_others ?? [];
  const review = readPageReviews().entries.find((x) => x.id === r.id);
  const accounts = h`<section class="block wide" aria-labelledby="h-accounts"><h2 id="h-accounts">${f.accounts.title}</h2><p class="small">${v.quiet!.order}</p><div class="accounts">${f.accounts.list.map((a, i) => channelOf(`a-${i + 1}`, a.label, a.text, a.notes, list, seen, 'h3'))}</div></section>`;
  const core = channelOf('core', f.core.title, f.core.text, used(f.core.text.s), list, seen, 'h2');
  const after = f.after ? channelOf('after', t('frame.missing'), f.after, used(f.after.s), list, seen, 'h2') : '';
  const cardsBlock = cards.map((c) => h`<section class="block" aria-labelledby="h-t-${c.slug}"><h2 id="h-t-${c.slug}">${t('frame.tension')}</h2><h3>${c.question}</h3><p><strong>${c.agreed.title}:</strong> ${c.agreed.text}</p><h3>${c.readings.title}</h3><dl class="readings">${c.readings.list.map((x) => h`<div><dt>${x.label}</dt><dd>${x.says}${cites(...x.notes)}</dd></div>`)}</dl><p><strong>${c.open.title}:</strong> ${c.open.text}</p>${rest(c.readings.list.flatMap((x) => x.notes))}</section>`);
  function rest(ns: readonly number[]): Raw | '' { const own = list.filter((s) => ns.includes(s.n) && !seen.has(s.n)); own.forEach((s) => seen.add(s.n)); return own.length ? h`<ol class="sources">${own.map((s) => raw(sourceLine(s).s.replace('<li ', `<li value="${s.n}" `)))}</ol>` : ''; }
  const first = f.core.text.s.replace(/<sup[\s\S]*?<\/sup>/g, '').replace(/<[^>]+>/g, ' ').replace(/&#39;|&rsquo;/g, '’').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  const desc = /^.*?[.!?](?=\s|$)/.exec(first)?.[0] ?? first;
  const top = h`<h1>${v.title}</h1>${nameLine(r, v.forms)}${yearsLine(v.when, r)}`;
  const lists = quiet ? '' : r.cls === 'state' ? stateLists(store, v) : connected(store, v);
  const left = () => list.filter((s) => !seen.has(s.n));
  const body = h`
${core}
${accounts}
${after}
<div class="block joined">${f.written}</div>
${cardsBlock}
${words.length ? block('words', t('frame.words'), h`<p>${t('frame.words.line')}</p><ul class="rows">${words.map((w) => { const by = f.accounts.list.filter((a) => new RegExp(`\\b${w}`, 'i').test(a.text.s)).map((a) => a.label); return h`<li>“${w}” <span class="small">${by.length ? t('frame.words.by', by.join('; ')) : t('frame.words.none')}</span></li>`; })}</ul>`) : ''}
${block('cite', t('rec.cite'), h`${cite(v.citeName, r.url)}${review ? h`<p class="small">${t('frame.read', dayWords(review.date))}</p>` : ''}`)}
${lists}
${quiet ? '' : writtenAs(v)}
${left().length ? block('sources', t(quiet ? 'rec.sources' : 'frame.rest'), h`<ol class="sources">${left().map((s) => raw(sourceLine(s).s.replace('<li ', `<li value="${s.n}" `)))}</ol>`) : ''}
${quiet ? h`<p class="block way-out">${v.quiet!.wayOut.text} <a href="${v.quiet!.wayOut.href}">${v.quiet!.wayOut.label}</a></p>` : follow(waysOf(store, v))}`;
  const trail = trailOf(store, v).map(({ n: _n, ...p }) => (quiet ? { text: p.text } : p));
  ctx.page(r.url, document(store, { url: r.url, title: v.fullTitle, desc, share: SHARE_OF[r.cls]!, look: 'accounts', ...(quiet ? { tone: 'quiet' as const } : {}), jsonLd: { ...v.jsonLd, description: desc }, top, trail }, body), { family: 'quiet' });
}

export function recordPage(ctx: Ctx, r: R): void {
  const { store } = ctx;
  const { classIndex } = ctx.museum;
  const v = recordView(store, r, { classIndex, near: { km: 50, most: 8 } });
  if (v.frame) framed(ctx, v);
  else {
    const top = h`${v.kind ? h`<p class="kind">${v.kind}</p>` : ''}<h1>${v.title}</h1>${nameLine(r, v.forms)}${v.desc ? lede(v.desc) : ''}`;
    const body = h`${BLOCKS[r.cls]!(store, v)}
${writtenAs(v)}${r.cls === 'object' ? sameKind(store, r) : ''}${more(store, v)}${books(v)}${r.cls === 'source' ? '' : ids(v)}${extras(v)}
${sources(v.sources, v.citeName, r.url)}
${follow(waysOf(store, v))}`;
    ctx.page(r.url, document(store, { url: r.url, title: v.fullTitle, desc: v.description, ...(v.card ? { card: v.card } : {}), jsonLd: v.jsonLd, share: SHARE_OF[r.cls]!, trail: trailOf(store, v), top }, body), { family: r.cls === 'topic' ? 'work' : r.cls });
  }
  // A quiet page has no lists, so no list goes on from it.
  if (!isQuiet(r)) for (const g of v.groups) if (g.rest) fullList(ctx, v, g);
}

/** Who keeps the objects of this kind: the comb of the holders. */
function sameKind(store: Store, r: R): Raw | '' {
  const list = (store.byClass.get('object') ?? []).filter((x) => x.kind === r.kind);
  const by = new Map<R, number>();
  for (const o of list) for (const x of to(store, o, 'held_by')) by.set(x, (by.get(x) ?? 0) + 1);
  const title = t('object.kindHolders', capital(kindLabel(store, r, true)));
  return by.size > 1 ? block('kind-holders', title, comb([...by].map(([x, n]) => ({ name: x.label, n, ...(hasPage(store, x) ? { href: x.url } : {}) })), { label: title, ofRecord: true, rest: listUrl('holder') }), 'wide') : '';
}

/** The whole of a group that the page of the record cuts: 2.26. */
function fullList(ctx: Ctx, v: RecordView, g: Group): void {
  const { store } = ctx;
  const title = `${v.title}: ${g.title}`;
  const items = [...g.list].sort((a, b) => (a.chapter ?? '~').localeCompare(b.chapter ?? '~') || byImportance(a, b));
  const c = byPeriod(store, items, periodUrl, listUrl(g.list[0]!.cls));
  for (const p of listView(store, { base: g.url, items, from: v.r.id, cert: g.cert })) {
    write(ctx, p.url, { family: 'connections' }, { title: p.n > 1 ? t('list.titlePage', title, p.n) : title, desc: t('list.groupDesc', g.title, v.title), share: SHARE_OF[v.r.cls]!, trail: [everything(store), { text: v.title, href: v.r.url }] }, h`
${p.n === 1 && c.channels.filter((channel) => channel.n).length > 1 ? block('comb', t('list.byPeriod'), comb(c.channels, { label: t('list.byPeriod'), none: c.none, ofRecord: true }), 'wide first') : ''}
${block('list', t('list.these'), h`<ul class="rows">${p.rows.map((x) => rowItem(x))}</ul>${pager(p)}`)}
${follow([{ text: v.title, href: v.r.url }, v.area ? { text: v.area.label, href: areaUrl(v.area) } : undefined, v.chapter ? { text: v.chapter.label, href: periodUrl(v.chapter.id) } : undefined])}`);
  }
}
