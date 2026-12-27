// A land, a period, and a land in a period. 03-information-architecture.md, sections 2.10 to 2.12.
import type { Ctx } from '#engine/site/kit/museum.ts';
import { figure as picture } from '#engine/site/kit/parts.ts';
import { areaView, chapterView, crossingView, timelineView, type ClassGroup, type RecordView, type SourceRow } from '#engine/site/kit/views.ts';
import { h, join, type Raw } from '#engine/site/lib/html.ts';
import type { R, Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';
import { byKind } from './shares.ts';
import { still } from './still.ts';
import { areaUrl, block, byLand, byPeriod, comb, document, everything, figure, follow, lede, listUrl, nameLine, periodUrl, rows, shareUrl, slugOf, sources, write } from './shell.ts';
import { factList, writtenAs, yearsLine } from './parts.ts';

const crossUrl = (area: string, period: string): string => `/region/${slugOf(area)}/${slugOf(period)}/`;
const total = (store: Store, area: string, period: string): number => store.inCrossing.get(`${area}|${period}`)?.length ?? 0;

/** The groups of a land or a period: each with its count, its best known records and the way to all of that class. */
const groups = (list: readonly ClassGroup[], claim?: string): Raw => h`${list.map((g) => block(`g-${g.cls}`, h`${g.label} ${figure(g.list.length, claim && `records:${g.cls}:${claim}`)}`, h`${rows(g.rows)}${g.list.length > g.rows.length ? h`<p><a href="${listUrl(g.cls)}">${t('list.all', g.label)}</a></p>` : ''}`))}`;

function account(v: RecordView | undefined): Raw | '' {
  return v?.account ? h`<div class="block">${v.account}</div>` : '';
}

export function landPages(ctx: Ctx): void {
  const { store } = ctx;
  const { classIndex } = ctx.museum;
  store.areas.forEach((a, i) => {
    const v = areaView(store, a, { most: 8, classIndex });
    const rec = v.record;
    const all = store.inArea.get(a.id) ?? [];
    const url = areaUrl(a);
    const trail = [everything(store), { text: t('share.region'), href: shareUrl('region') }];
    const parts = byPeriod(store, all, (id) => (total(store, a.id, id) ? crossUrl(a.id, id) : periodUrl(id)), listUrl('place'));
    const top = h`<h1>${a.label}</h1>${rec ? nameLine(rec.r, rec.forms) : ''}${rec?.desc ? lede(rec.desc) : ''}`;
    const beside = [v.before, v.after].filter((x) => x !== undefined);
    const point = all.filter((r) => r.cls === 'place' && r.geo);
    const list: readonly SourceRow[] = rec?.sources ?? [];
    ctx.page(url, document(store, { url, title: a.label, desc: rec?.description ?? a.label, share: 'region', trail, top, ...(rec?.card ? { card: rec.card } : {}), ...(rec ? { jsonLd: rec.jsonLd } : {}) }, h`
${all.length ? block('comb', t('land.byPeriod'), comb(parts.channels, { label: t('land.byPeriod'), none: parts.none, ofRecord: true }), 'wide first') : h`<p class="block">${t('land.empty')}</p>`}
${rec?.facts.length ? block('beside', t('land.beside'), factList(rec.facts)) : ''}
${account(rec)}
${rec?.pictures.lead ? picture(store, rec.pictures.lead, { of: rec.r, lead: true }) : ''}
${v.units.length ? block('units', t('land.units'), rows(v.units)) : ''}
${block('where', t('place.where'), still(store, point, t('still.land', a.label)))}
${groups(v.groups)}
${rec ? writtenAs(rec) : ''}
${beside.length ? block('neighbours', t('land.neighbours'), h`<p>${join(beside.map((x) => h`<a href="${areaUrl(x)}">${x.label}</a>`), '; ')}</p>`) : ''}
${sources(list, a.label, url)}
${follow([
      ...v.chapters.filter((c) => c.count).slice(0, 3).map((c) => ({ text: c.chapter.label, href: crossUrl(a.id, c.chapter.id), n: c.count })),
      v.after ?? store.areas[0] !== a ? { text: t('follow.nextLand', (v.after ?? store.areas[0]!).label), href: areaUrl(v.after ?? store.areas[0]!), n: (store.inArea.get((v.after ?? store.areas[0]!).id) ?? []).length } : undefined,
      { text: t('share.region'), href: shareUrl('region') }])}`), { family: 'land' });
    for (const c of store.chapters) if (total(store, a.id, c.id)) crossing(ctx, i, c.id);
  });
}

function crossing(ctx: Ctx, areaAt: number, period: string): void {
  const { store } = ctx;
  const area = store.areas[areaAt]!;
  const at = store.chapters.findIndex((c) => c.id === period);
  const chapter = store.chapters[at]!;
  const v = crossingView(store, area, chapter, { most: 100 });
  const url = crossUrl(area.id, period);
  const title = t('cross.title', area.label, chapter.label);
  const next = store.chapters.slice(at + 1).find((c) => total(store, area.id, c.id)) ?? store.chapters.find((c) => c.id !== period && total(store, area.id, c.id));
  write(ctx, url, { family: 'land-period' }, {
    title, desc: t('cross.desc', area.label, chapter.label), share: 'region', top: h`<p class="years">${v.years}</p>`,
    trail: [everything(store), { text: area.label, href: areaUrl(area), n: (store.inArea.get(area.id) ?? []).length }],
  }, h`
${block('comb', t('cross.comb'), comb(v.groups.map((g) => ({ name: g.label, n: g.list.length, href: `#h-g-${g.cls}` })), { label: t('cross.comb') }), 'wide first')}
${v.groups.map((g) => block(`g-${g.cls}`, h`${g.label} ${figure(g.list.length)}`, h`${rows(g.rows)}${g.list.length > g.rows.length ? h`<p><a href="${listUrl(g.cls)}">${t('list.all', g.label)}</a></p>` : ''}`))}
${follow([
    next ? { text: t('cross.title', area.label, next.label), href: crossUrl(area.id, next.id), n: total(store, area.id, next.id) } : undefined,
    { text: chapter.label, href: periodUrl(period), n: (store.inChapter.get(period) ?? []).length },
    { text: area.label, href: areaUrl(area), n: (store.inArea.get(area.id) ?? []).length }])}`);
}

export function periodPages(ctx: Ctx): void {
  const { store } = ctx;
  const { classIndex } = ctx.museum;
  store.chapters.forEach((c, i) => {
    const v = chapterView(store, c, { most: 12, classIndex, groupOrder: ['state', 'group', 'place', 'event', 'person', 'object', 'monument', 'work', 'topic', 'route'] });
    const rec = v.record;
    const all = store.inChapter.get(c.id) ?? [];
    const url = periodUrl(c.id);
    const lands = byLand(store, all, (a) => (total(store, a.id, c.id) ? crossUrl(a.id, c.id) : areaUrl(a)), '/ledger/');
    const r = rec?.r;
    const top = h`<h1>${c.label}</h1>${yearsLine(v.years, r)}${rec ? nameLine(rec.r, rec.forms) : ''}${rec?.desc ? lede(rec.desc) : ''}`;
    // Each source of a record of this period counts once.
    const used = new Set<R>(all.flatMap((x) => x.src.map((s) => store.byId.get(s.id)).filter((s): s is R => Boolean(s))));
    const kinds = byKind(store, 'source', [...used]);
    const events = timelineView(store, { most: 12 }).find((x) => x.chapter.id === c.id)?.rows ?? [];
    const list = v.groups.map((g) => (g.cls === 'event' && events.length ? { ...g, rows: events } : g));
    const [next, before] = [store.chapters[i + 1], store.chapters[i - 1]];
    ctx.page(url, document(store, { url, title: c.label, desc: rec?.description ?? c.label, share: 'period', top, trail: [everything(store), { text: t('share.period'), href: shareUrl('period') }], ...(rec?.card ? { card: rec.card } : {}), ...(rec ? { jsonLd: rec.jsonLd } : {}) }, h`
${all.length ? block('comb', t('period.byLand'), comb(lands.channels, { label: t('period.byLand'), none: lands.none, ofRecord: true }), 'wide first') : h`<p class="block">${t('period.empty')}</p>`}
${account(rec)}
${groups(list)}
${kinds.length ? block('rests', t('period.rests'), comb(kinds, { label: t('period.rests'), of: 'sources', ofRecord: true, rest: listUrl('source') }), 'wide') : ''}
${rec ? writtenAs(rec) : ''}
${sources(rec?.sources ?? [], c.label, url)}
${follow([
      next ? { text: t('follow.nextPeriod', next.label), href: periodUrl(next.id), n: (store.inChapter.get(next.id) ?? []).length } : undefined,
      before ? { text: t('follow.beforePeriod', before.label), href: periodUrl(before.id), n: (store.inChapter.get(before.id) ?? []).length } : undefined,
      { text: t('share.period'), href: shareUrl('period') }])}`), { family: 'period' });
  });
}
