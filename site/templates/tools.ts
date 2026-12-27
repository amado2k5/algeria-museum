// The answers, the map, the page that ties two records, and the page for a wrong address. 03-information-architecture.md,
// sections 2.31 to 2.33 and 2.35.
import { existsSync, readFileSync } from 'node:fs';
import { join as path } from 'node:path';
import { config } from '#engine/tools/lib/config.mjs';
import { ROOT } from '#engine/tools/lib/paths.ts';
import type { Ctx } from '#engine/site/kit/museum.ts';
import { hasPage } from '#engine/site/lib/floor.ts';
import { h, num, type Raw } from '#engine/site/lib/html.ts';
import { byImportance, STORY_CLASSES, type R, type Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';
import { LISTS } from './ledger.ts';
import { isRough, mapped, still } from './still.ts';
import { areaUrl, block, document, everything, field, figure, follow, headerWays, lede, linked, listUrl, plural, write } from './shell.ts';

/** The words that a script writes, as one attribute. */
const words = (prefix: string, keys: readonly string[]): string => JSON.stringify(Object.fromEntries(keys.map((k) => [k, t(`${prefix}.${k}`)])));

export function searchPage(ctx: Ctx): void {
  const { store } = ctx;
  const order = ['place', ...LISTS.filter((c) => c !== 'place')];
  const names = words('find', ['one', 'many', 'none', 'failed', 'failedLink', 'short', 'similarOnly', 'similar', 'scope', 'scopeNone', 'only', 'whole', 'textsOnly']);
  write(ctx, '/search/', { family: 'search' }, {
    title: t('find.field'), desc: t('find.desc'), page: 'search', scripts: ['/assets/find.js'],
    top: h`<form class="find" action="/search/" role="search" id="find-form"><label for="q">${t('find.label')}</label><span class="ask"><input id="q" type="search" autocomplete="off" spellcheck="false" aria-describedby="find-said"><button type="submit">${t('find.button')}</button></span></form>`,
  }, h`
<section class="block answers" aria-label="${t('find.answers')}"><noscript><p class="m-notice">${t('find.noscript')}</p></noscript>
<p id="find-said" class="needs-script" role="status">${t('find.before')}</p>
<div id="names-found" class="needs-script" data-fills="names-found" data-strings="${names}"></div>
<div id="texts-found" class="needs-script" data-fills="texts-found" data-strings="${words('texts', ['title', 'titleOne', 'none', 'failed'])}"></div></section>
${block('lists', t('names.title'), h`<ul class="rows">${order.map((c) => h`<li><a href="${listUrl(c)}">${plural(store, c)}</a> ${figure((store.byClass.get(c) ?? []).length, `records:${c}`)}</li>`)}</ul>`)}
${follow(headerWays())}`);
}

export function mapPage(ctx: Ctx): void {
  const { store } = ctx;
  const points = mapped(store);
  // The file of the map: the frame of the country and each point. The script draws it; the list of the lands needs none.
  ctx.out.write('search/map.json', `${JSON.stringify({ v: 1, frame: config().map!.frame, places: points.map((r) => ({ id: r.id, url: r.url, label: r.label, lat: r.geo![0], lon: r.geo![1], ...(isRough(r) ? { rough: 1 } : {}), land: store.areas.find((a) => a.id === r.area)?.label ?? '' })) })}\n`);
  write(ctx, '/map/', { family: 'map' }, { title: t('map.title'), desc: t('map.desc'), trail: [everything(store)], scripts: ['/assets/map.js'] }, h`
<section class="block wide" aria-label="${t('map.title')}"><noscript><p class="m-notice">${t('map.noscript')}</p></noscript>
<div id="map" class="needs-script" data-fills="map" data-strings="${words('map', ['one', 'many', 'none', 'whole', 'failed', 'closer', 'wider', 'west', 'east', 'north', 'south', 'label', 'rough', 'degN', 'degS', 'degE', 'degW'])}"></div></section>
${block('silent', t('map.silent'), h`<p>${t('map.silent.text')}</p><p>${t('map.silent.rough')}</p>`)}
${block('lands', t('share.region'), h`<ul class="lands">${store.areas.map((a) => { const all = store.inArea.get(a.id) ?? []; return h`<li><a href="${areaUrl(a)}">${a.label}</a> <span class="n">${num(all.length)}</span>${still(store, points.filter((r) => r.area === a.id), t('still.land', a.label), true)}</li>`; })}</ul>`, 'wide')}
${block('sources', t('map.sources'), h`<p>${t('map.sources.text')}</p>`)}
${follow(store.areas.filter((a) => store.inArea.has(a.id)).map((a) => ({ text: a.label, href: areaUrl(a), n: store.inArea.get(a.id)!.length })))}`);
}

type Step = { a: R; b: R; words: string };
/** The shortest way between two records along the ties of the records themselves, six steps at most. */
function way(store: Store, from: R, to: R): Step[] | undefined {
  const came = new Map<R, Step & { back: R } | null>([[from, null]]);
  let edge = [from];
  for (let i = 0; i < 6 && edge.length; i++) {
    const next: R[] = [];
    for (const x of edge) {
      const ties: [R | undefined, Step | undefined][] = [
        ...(x.rel ?? []).map((e): [R | undefined, Step | undefined] => { const y = store.byId.get(e[1]); return [y, y && { a: x, b: y, words: store.schema.predicates[e[0]]?.out ?? e[0] }]; }),
        ...x.inb.map((e): [R | undefined, Step | undefined] => { const y = store.byId.get(e[1]); return [y, y && { a: y, b: x, words: store.schema.predicates[e[0]]?.out ?? e[0] }]; }),
      ];
      for (const [y, step] of ties) if (y && step && !came.has(y) && STORY_CLASSES.includes(y.cls) && hasPage(store, y)) { came.set(y, { ...step, back: x }); next.push(y); }
    }
    if (came.has(to)) break;
    edge = next;
  }
  const out: Step[] = [];
  for (let at = came.get(to); at; at = came.get(at.back)) out.unshift({ a: at.a, b: at.b, words: at.words });
  return out.length ? out : undefined;
}
/** Three pairs of well known records that are joined in two steps or more: the build proves each of them. */
function examples(store: Store): { from: R; to: R; steps: Step[] }[] {
  const best = (cls: string): R[] => [...(store.byClass.get(cls) ?? [])].filter((r) => hasPage(store, r)).sort(byImportance);
  const out: { from: R; to: R; steps: Step[] }[] = [];
  for (const [a, b] of [['object', 'person'], ['work', 'place'], ['person', 'monument'], ['object', 'event'], ['object', 'place']] as const) {
    const found = best(a).flatMap((x) => best(b).map((y) => ({ from: x, to: y, steps: way(store, x, y) }))).find((x) => x.steps && x.steps.length > 1 && !out.some((o) => o.from === x.from));
    if (found?.steps) out.push({ ...found, steps: found.steps });
    if (out.length === 3) break;
  }
  return out;
}

export function betweenPage(ctx: Ctx): void {
  const { store } = ctx;
  const file = path(ROOT, 'derived', 'graph-plan.json');
  const plan = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) as { nodes?: number | unknown[] | Record<string, number> } : undefined;
  const nodes = typeof plan?.nodes === 'number' ? plan.nodes : Array.isArray(plan?.nodes) ? plan.nodes.length : undefined;
  const relations = Object.fromEntries(Object.entries(store.schema.predicates).map(([k, p]) => [k, p.out]));
  const S = JSON.stringify({ ...JSON.parse(words('between', ['many', 'one', 'none', 'failed', 'choose', 'same'])) as Record<string, string>, relations, own: { area: '/region/' } });
  write(ctx, '/channel/', { family: 'between' }, { title: t('between.title'), desc: t('between.desc'), trail: [everything(store)], early: ['/assets/theme.js', '/assets/asked.js'], scripts: ['/assets/between.js'], top: lede(t('between.desc')) }, h`
<section class="block answers" aria-label="${t('between.title')}"><noscript><p class="m-notice">${t('between.noscript')}</p></noscript>
<form id="between-form" class="pair-form needs-script" action="/channel/"><div><label for="between-from">${t('between.from')}</label><input id="between-from" type="text" autocomplete="off" spellcheck="false"></div><div><label for="between-to">${t('between.to')}</label><input id="between-to" type="text" autocomplete="off" spellcheck="false"></div><button type="submit">${t('between.button')}</button></form>
<div id="between-names" class="needs-script" data-fills="between-names" data-strings="${words('between.names', ['one', 'many', 'none', 'failed'])}" aria-live="polite"></div>
<div id="between" class="needs-script" data-fills="between" data-strings="${S}" aria-live="polite"></div>
</section>
${block('examples', t('between.examples'), h`${examples(store).map((x) => h`<h3><a href="/channel/?from=${x.from.id}&amp;to=${x.to.id}">${t('between.pair', x.from.label, x.to.label)}</a></h3><ol class="steps">${x.steps.map((s) => h`<li>${linked(store, s.a)} <span class="small">${s.words}</span> ${linked(store, s.b)}</li>`)}</ol>`)}${nodes === undefined ? '' : h`<p class="small">${t('between.covers', nodes)}</p>`}`)}
${follow([{ text: t('names.title'), href: '/ledger/' }, { text: t('shares.title'), href: '/share/' }])}`);
}

export function notFoundPage(ctx: Ctx): void {
  const title = t('notfound.title');
  const body: Raw = h`${follow([...headerWays(), { text: t('names.title'), href: '/ledger/' }])}`;
  ctx.notFound(document(ctx.store, { url: '/404.html', title, index: false, top: h`<h1>${title}</h1>${lede(t('notfound.text'))}${field('find-lost')}` }, body));
}
