// What every page of The Share has (docs/engineering/03-information-architecture.md, sections 2.0 and 3): the header with its
// five words, the channel to this page, the comb, "Follow the channel", the sources, the footer.
import { config, country, family } from '#engine/tools/lib/config.mjs';
import { head, type HeadOpts } from '#engine/site/kit/head.ts';
import type { Ctx, PageInfo } from '#engine/site/kit/museum.ts';
import { cites, name, sourceLine } from '#engine/site/kit/parts.ts';
import type { NameRow, Row, SourceRow } from '#engine/site/kit/views.ts';
import { hasPage } from '#engine/site/lib/floor.ts';
import { frameOf } from '#engine/site/lib/frames.ts';
import { h, join, num, raw, type Raw } from '#engine/site/lib/html.ts';
import { capital } from '#engine/site/lib/labels.ts';
import { dataTermsLine, textLicence } from '#engine/site/lib/licence.ts';
import { origin } from '#engine/site/lib/meta.ts';
import { STORY_CLASSES, type Area, type R, type Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';

export const LOOK = { firstFonts: ['EB Garamond', 'Inter'], themeColour: { dark: '#1D2019', light: '#FEFEFE' } } as const;

/** The six ways to divide, the five of the header first. */
export const SHARES = ['region', 'period', 'people', 'kind', 'holder', 'language'] as const;
export type Share = (typeof SHARES)[number];
export const shareUrl = (s: Share): string => `/share/${s}/`;
/** The share under which the page of each class stands in the header. */
export const SHARE_OF: Readonly<Record<string, Share>> = {
  area: 'region', place: 'region', monument: 'region', route: 'region', period: 'period', state: 'period', event: 'period',
  person: 'people', group: 'people', object: 'kind', work: 'kind', topic: 'kind', holder: 'holder', source: 'language',
};

export const slugOf = (id: string): string => id.slice(id.indexOf('/') + 1);
export const areaUrl = (a: Pick<Area, 'id'>): string => `/region/${slugOf(a.id)}/`;
export const periodUrl = (id: string): string => `/period/${slugOf(id)}/`;
export const listUrl = (cls: string): string => `/ledger/${cls}/`;
export const kindUrl = (cls: string, kind: string): string => `${listUrl(cls)}kind/${kind}/`;
export const plural = (store: Store, cls: string): string => capital(store.schema.classes[cls]!.plural);
export const link = (r: Pick<R, 'url' | 'label'>): Raw => h`<a href="${r.url}">${r.label}</a>`;
export const linked = (store: Store, r: R): Raw => (hasPage(store, r) ? link(r) : h`<span class="nolink">${r.label}</span>`);
/** A people or a group that is named and has no page says so in its row. */
export const unwritten = (r: R, noPage: boolean): Raw | '' => (noPage && r.cls === 'group' ? h` <span class="small">${t('page.unwritten')}</span>` : '');
/** All records of the ten classes that a comb counts. */
export const counted = (store: Store): R[] => STORY_CLASSES.flatMap((c) => store.byClass.get(c) ?? []);
export const figure = (n: number, claim?: string): Raw => h`<span class="n"${claim ? raw(` data-claim="${claim}"`) : ''}>${num(n)}</span>`;

// ---- The comb ---------------------------------------------------------------------------------------------------

export type Channel = { name: string; n: number; href?: string; note?: string; picture?: Raw | '' };
export type CombOpts = {
  /** The heading of the comb, for a screen reader when the page prints none. */
  label: string;
  /** The names that have no record: they stand in a line under the comb. */
  none?: readonly { name: string; href?: string }[];
  /** What is divided, when it is not every record: "sources". */
  of?: 'records' | 'sources';
  /** The name of the whole for the check `claims`, where the engine counts the same thing. */
  claim?: string;
  /** On the page of a record the count stands in a sentence; elsewhere the check `claims` asks for a name for each figure, and it has none for a sum of classes. */
  ofRecord?: boolean;
  /** Twelve channels at most, and then "All others" with this address. A comb of lands or of periods has all. */
  rest?: string;
};
/** The least part of a hundred that a channel is drawn with. */
const LEAST = 6;
const hundred = (n: number, all: number): string => (n * 100 < all ? t('comb.under') : t('comb.in', Math.round((n * 100) / all)));

/** The comb: what is divided, as channels with a width each. */
export function comb(channels: readonly Channel[], o: CombOpts): Raw {
  const all = channels.reduce((n, c) => n + c.n, 0);
  let list = channels.filter((c) => c.n);
  if (o.rest && list.length > 12) list = [...list.slice(0, 11), { name: t('comb.others'), n: list.slice(11).reduce((n, c) => n + c.n, 0), href: o.rest }];
  const of = o.of ?? 'records';
  const one = all === 1 ? '.one' : '';
  const [before = '', after = ''] = t(o.ofRecord || o.claim ? `comb.line.${of}${one}` : 'comb.line.plain', '\u0000').split('\u0000');
  const none = o.none?.length ? h`<p class="none">${t('comb.none')} ${join(o.none.map((x) => (x.href ? h`<a href="${x.href}">${x.name}</a>` : x.name)), '; ')}.</p>` : '';
  if (!list.length) return h`${none}`;
  return h`<div class="comb-box"><p class="comb-line">${before}${figure(all, o.claim)}${after}</p>
<ol class="comb ${list.length > 8 ? 'pile' : 'row'}" aria-label="${o.label}">${list.map((c) => {
    const thin = c.n * 100 < LEAST * all;
    const inner = h`${c.picture ?? ''}<span class="name">${c.name}</span> <span class="n">${num(c.n)}</span><span class="vh">${o.ofRecord ? h` ${t(`comb.unit.${of}${c.n === 1 ? '.one' : ''}`)}` : ''}, ${hundred(c.n, all)}</span>${c.note ? h` <span class="note">${c.note}</span>` : ''}${thin ? h` <span class="note">${t('comb.wider')}</span>` : ''}`;
    return h`<li data-share="${Math.min(100, Math.max(LEAST, Math.round((c.n * 100) / all)))}">${c.href ? h`<a class="channel" href="${c.href}">${inner}</a>` : h`<div class="channel">${inner}</div>`}</li>`;
  })}</ol>${none}</div>`;
}

export type Combed = { channels: Channel[]; none: { name: string; href?: string }[] };
/** Records by land, with all lands. What states no land has a channel of its own. */
export function byLand(store: Store, list: readonly R[], href: (a: Area) => string | undefined, rest?: string): Combed {
  const out: Combed = { channels: [], none: [] };
  for (const a of store.areas) { const n = list.filter((r) => r.area === a.id).length; const to = href(a); (n ? out.channels : out.none).push({ name: a.label, n, ...(to ? { href: to } : {}) } as Channel); }
  const n = list.filter((r) => !r.area).length;
  if (n) out.channels.push({ name: t('comb.noLand'), n, ...(rest ? { href: rest } : {}) });
  return out;
}
/** Records by period, with all periods, in the order of time. */
export function byPeriod(store: Store, list: readonly R[], href: (id: string) => string | undefined, rest?: string): Combed {
  const out: Combed = { channels: [], none: [] };
  for (const c of store.chapters) { const n = list.filter((r) => r.chapter === c.id).length; const to = href(c.id); (n ? out.channels : out.none).push({ name: c.label, n, ...(to ? { href: to } : {}) } as Channel); }
  const n = list.filter((r) => !r.chapter).length;
  if (n) out.channels.push({ name: t('comb.noPeriod'), n, ...(rest ? { href: rest } : {}) });
  return out;
}

// ---- Lists and blocks -------------------------------------------------------------------------------------------

/** One record in a list: its name, its names in other scripts, and what tells it apart. */
export function rowItem(row: Row, note: Raw | string = '', anchor = ''): Raw {
  const small = [row.kind, row.where, row.when, row.doubt].filter(Boolean).join(' · ');
  return h`<li${anchor ? raw(` id="${anchor}"`) : ''}>${row.url ? h`<a href="${row.url}">${row.label}</a>` : h`<span class="nolink">${row.label}</span>`}${row.names.map((n) => h` ${name(n.text, n.lang)}`)}${small ? h` <span class="small">· ${small}</span>` : ''}${note ? h` <span class="small">${note}</span>` : ''}${unwritten(row.r, !row.url)}${row.desc ? h` <span class="desc">${row.desc}</span>` : ''}</li>`;
}
export const rows = (list: readonly Row[]): Raw | '' => (list.length ? h`<ul class="rows">${list.map((r) => rowItem(r))}</ul>` : '');

/** One block of a page with its heading; nothing when it is empty. */
export function block(id: string, title: string | Raw, body: Raw | '' | undefined, cls = ''): Raw | '' {
  return body && body.s.trim() ? h`<section class="block${cls ? ` ${cls}` : ''}" aria-labelledby="h-${id}"><h2 id="h-${id}">${title}</h2>${body}</section>` : '';
}

/** A line of names in other scripts, under the title. Tamazight in Latin letters stands first when a source gives it. */
export function nameLine(r: Pick<R, 'names'>, forms: readonly NameRow[]): Raw | '' {
  const own = (r.names ?? []).filter((n) => n.lang === 'ber-Latn' || n.lang === 'kab').map((n) => name(n.t, n.lang));
  const list = [...own, ...forms.map((n) => h`${name(n.text, n.lang)}${n.latin ? h` ${name(n.latin, n.latinLang)}` : ''}${cites(n.note)}`)];
  return list.length ? h`<p class="forms">${join(list, h`<span class="gap" aria-hidden="true"> </span>`)}</p>` : '';
}

/** The channel to this page: from the widest to the narrowest. */
export type Trail = readonly { text: string; href?: string; n?: number }[];
function trail(parts: Trail): Raw | '' {
  if (!parts.length) return '';
  const list = h`<ol>${parts.map((p) => h`<li>${p.href ? h`<a href="${p.href}">${p.text}</a>` : p.text}${p.n === undefined ? '' : h` <span class="n">${num(p.n)}</span>`}</li>`)}</ol>`;
  return parts.some((p) => p.href) ? h`<nav class="trail" aria-label="${t('trail.label')}">${list}</nav>` : h`<div class="trail">${list}</div>`;
}
export const everything = (store: Store): Trail[number] => ({ text: t('trail.all'), href: '/', n: counted(store).length });

/** The last block of every page. */
export type Way = { text: string; href: string; n?: number };
export function follow(ways: readonly (Way | undefined)[]): Raw | '' {
  const list = ways.filter((w): w is Way => Boolean(w));
  return list.length ? h`<nav class="block follow" aria-labelledby="h-follow"><h2 id="h-follow">${t('follow')}</h2><ul>${list.map((w) => h`<li><a href="${w.href}">${w.text}</a>${!w.n ? '' : h` <span class="n">${num(w.n)}</span>`}</li>`)}</ul></nav>` : '';
}
export const headerWays = (): Way[] => SHARES.slice(0, 5).map((s) => ({ text: t(`share.${s}`), href: shareUrl(s) }));

export const cite = (title: string, url: string): Raw => h`<p>“${title}${/[.!?]$/.test(title) ? '' : '.'}” <cite>${config().title}</cite>. ${origin()}${url}</p>`;
export function sources(list: readonly SourceRow[], citeName: string, url: string): Raw {
  return h`${list.length ? block('sources', t('rec.sources'), h`<ol class="sources">${list.map(sourceLine)}</ol>`) : ''}${block('cite', t('rec.cite'), cite(citeName, url))}`;
}

/** The field. It has no `name`: without scripts it leads to the lists on the page of the answers, and no word is sent to the host. */
export const field = (id: string): Raw => h`<form class="find" action="/search/" role="search" data-find><label for="${id}">${t('find.field')}</label><span class="ask"><input id="${id}" type="search" autocomplete="off" spellcheck="false"><button type="submit">${t('find.button')}</button></span></form>`;

/** What a visitor can do for the museum. The shop is a site of the family. */
const SHOP = 'https://shop.islam.museum/';
const PART = [['/about/volunteer/', 'part.volunteer'], [SHOP, 'part.shop'], ['/about/donate/', 'part.donate']] as const;
const partLinks = (url: string): Raw => h`<ul>${PART.map(([href, key]) => h`<li><a href="${href}"${href === SHOP ? raw(' rel="external"') : ''}${url === href ? raw(' aria-current="page"') : ''}>${t(key)}</a></li>`)}</ul>`;
/** The one address of the museum for letters. */
export const mail = (): string => `${country().slug}@islam.museum`;
export const mailLink = (): Raw => h`<a class="mail" href="mailto:${mail()}">${mail()}</a>`;
/** The emblem of the museum. Beside the name it is decoration; where it stands alone it has a description. */
export const emblem = (size: number, alt = ''): Raw => h`<img class="emblem" src="/emblem.svg" width="${size}" height="${size}" alt="${alt}">`;

const FOOT = [
  ['foot.counts', [['about.method.title', '/about/method/'], ['about.sources.title', '/about/sources/'], ['about.data.title', '/about/data/'], ['names.title', '/ledger/'], ['map.title', '/map/']]],
  ['foot.use', [['about.title', '/about/'], ['about.cite.title', '/about/cite/'], ['about.accessibility.title', '/about/accessibility/'], ['about.privacy.title', '/about/privacy/'], ['about.colophon.title', '/about/colophon/']]],
] as const;

/**
 * The quiet pages (03-information-architecture.md, section 2.25): the frames of the kinds A, B and C, and the page on the remains returned
 * from Paris, whose frame is of kind G: the order that makes that page writes its id into QUIET_PAGES. Every other page under a frame has the
 * usual colours.
 */
const QUIET_KINDS: ReadonlySet<string> = new Set(['A', 'B', 'C']);
const QUIET_PAGES: ReadonlySet<string> = new Set<string>([]);
export function isQuiet(r: Pick<R, 'id'>): boolean {
  const frame = frameOf(r.id);
  return frame !== undefined && (QUIET_KINDS.has(frame.kind) || QUIET_PAGES.has(r.id));
}

export type PageOpts = HeadOpts & {
  /** The page for the styles: "home" and "search" have the field in their own text. */
  page?: 'home' | 'search';
  share?: Share;
  trail?: Trail; top: Raw | '';
  scripts?: readonly string[];
  /** A page of accounts has a wider place for its channels. A quiet page has no colour, no comb and no movement. */
  look?: 'accounts';
  tone?: 'quiet';
};

export function document(store: Store, o: PageOpts, body: Raw): string {
  const { title, lang } = config();
  const { parent, sisters } = family();
  return h`<!doctype html>
<html lang="${lang}" dir="ltr">
<head>
${head(LOOK, { early: ['/assets/theme.js'], ...o })}
</head>
<body${o.page ? raw(` data-page="${o.page}"`) : ''}>
<a class="skip" href="#main">${t('site.skip')}</a>
<header class="site-head"><a class="home" href="/">${emblem(36)}${title}</a>
<nav class="words" aria-label="${t('nav.label')}"><ul>${SHARES.slice(0, 5).map((s) => h`<li><a href="${shareUrl(s)}"${o.share === s ? raw(' aria-current="page"') : ''}>${t(`share.${s}`)}</a></li>`)}</ul></nav>
<nav class="part-ways" aria-label="${t('part.label')}">${partLinks(o.url)}</nav>
<div class="ask-top">${field('find-top')}<a class="find-link" href="/search/">${t('find.button')}</a></div></header>
<main id="main" tabindex="-1"${o.tone ? raw(` data-tone="${o.tone}"`) : ''}${o.look ? raw(` data-look="${o.look}"`) : ''}>
<div class="lead">${trail(o.trail ?? [])}${o.top}</div>
${body}
</main>
<footer class="site-foot"><nav class="foot-part" aria-labelledby="foot-part"><h2 id="foot-part">${emblem(40)}${t('part.label')}</h2>${partLinks('')}<p>${mailLink()}</p></nav>
${FOOT.map(([key, list]) => h`<nav aria-labelledby="${key.replace('.', '-')}"><h2 id="${key.replace('.', '-')}">${t(key)}</h2><ul>${list.map(([word, href]) => h`<li><a href="${href}">${t(word)}</a></li>`)}</ul></nav>`)}
<div><h2>${t('foot.device')}</h2><p><button type="button" data-switch="theme" data-dark="${t('switch.theme.dark')}" data-light="${t('switch.theme.light')}" hidden>${t('switch.theme.dark')}</button> <span class="small">${t('foot.device.note')}</span></p></div>
<nav aria-labelledby="foot-sisters"><h2 id="foot-sisters">${t('foot.sisters')}</h2><ul><li><a href="${parent.url}" rel="external">${parent.name}</a></li>${sisters.map((s: { url: string; name: string }) => h`<li><a href="${s.url}" rel="external">${s.name}</a></li>`)}</ul></nav>
<p class="terms">${t('foot.line', textLicence(), dataTermsLine(store))}</p></footer>
${['/assets/site.js', ...(o.scripts ?? [])].map((s) => h`<script type="module" src="${s}"></script>`)}
</body>
</html>
`.s;
}
/** Writes one page that is not of a record. */
export function write(ctx: Ctx, url: string, info: PageInfo, o: Omit<PageOpts, 'url' | 'top'> & { top?: Raw | '' }, body: Raw): void {
  ctx.page(url, document(ctx.store, { url, ...o, top: h`<h1>${o.title}</h1>${o.top ?? ''}` }, body), info);
}
export const lede = (text: string | Raw): Raw => h`<p class="lede">${text}</p>`;
