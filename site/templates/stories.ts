// A story: a channel that a visitor follows from its mouth to its last garden. 03-information-architecture.md, section 2.24.
import { existsSync, readFileSync } from 'node:fs';
import { join as path } from 'node:path';
import { ROOT } from '#engine/tools/lib/paths.ts';
import { frameView, quietNotice } from '#engine/site/kit/frames.ts';
import type { Ctx } from '#engine/site/kit/museum.ts';
import { figure as picture } from '#engine/site/kit/parts.ts';
import { sourceRows } from '#engine/site/kit/views.ts';
import { h, join, type Raw } from '#engine/site/lib/html.ts';
import { capital, kindLabel } from '#engine/site/lib/labels.ts';
import { leavesOf, Notes, prose, writtenLine } from '#engine/site/lib/prose.ts';
import type { R } from '#engine/site/lib/store.ts';
import type { Story } from '#engine/site/lib/story.ts';
import { t } from '#engine/site/lib/strings.ts';
import { areaUrl, block, document, everything, follow, isQuiet, lede, linked, listUrl, periodUrl, sources } from './shell.ts';

export function storyPages(ctx: Ctx): void {
  const list = (ctx.store.byClass.get('story') ?? []).filter((r) => ctx.store.stories.has(r.slug));
  list.forEach((r, i) => storyPage(ctx, ctx.store.stories.get(r.slug)!, r, list[i + 1] ?? (i ? list[0] : undefined)));
}

function storyPage(ctx: Ctx, story: Story, r: R, next: R | undefined): void {
  const { store } = ctx;
  const notes = new Notes();
  const file = path(ROOT, story.file.replace(/\.md$/, '.cites.json'));
  const leaves = leavesOf(existsSync(file) ? readFileSync(file, 'utf8') : null);
  const quiet = quietNotice(store, r.id);
  const get = (id: string | undefined): R | undefined => (id ? store.byId.get(id) : undefined);
  const intro = prose(story.intro, notes, 1, leaves);
  const texts = [{ id: '', heading: '', html: intro.s }];
  const parts = story.parts.map((p) => {
    const f = quiet && p.views.length ? frameView(r.id, p, notes, leaves) : undefined;
    const views = f && quiet
      ? h`${f.core.text}<p class="small">${quiet.order}</p><div class="accounts">${f.accounts.list.map((a) => h`<section class="reading"><h3>${a.label}</h3>${a.text}</section>`)}</div>${f.after ?? ''}`
      : h`${p.text ? prose(p.text, notes, 1, leaves) : ''}${p.views.length ? h`<div class="accounts">${p.views.map((v) => h`<section class="reading"><h3>${v.label}</h3>${prose(v.text, notes, 2, leaves)}</section>`)}</div><p class="small">${t('story.views.note')}</p>` : ''}${p.after ? prose(p.after, notes, 1, leaves) : ''}`;
    texts.push({ id: `s-${p.n}`, heading: p.title, html: views.s });
    const place = get(p.place);
    const area = place?.area ? store.areas.find((a) => a.id === place.area) : undefined;
    const period = p.period ? store.chapters.find((c) => c.id === p.period) : undefined;
    const held = area && period ? store.inCrossing.get(`${area.id}|${period.id}`)?.length ?? 0 : 0;
    const see = p.see.map(get).filter((x): x is R => Boolean(x));
    const where: Raw[] = [...(place ? [linked(store, place)] : []), ...(period ? [h`<a href="${periodUrl(period.id)}">${period.label}</a>`] : [])];
    return { area, period, html: h`<section class="block part" id="s-${p.n}" aria-labelledby="h-s-${p.n}"><h2 id="h-s-${p.n}">${p.title}</h2>${where.length ? h`<p class="small">${join(where, ' · ')}</p>` : ''}${p.picture ? picture(store, p.picture) : ''}${views}${held ? h`<p class="held small">${t(held === 1 ? 'story.heldOne' : 'story.held', held, area!.label)}</p>` : ''}${see.length ? h`<h3>${t('story.goOn')}</h3><ul class="rows">${see.map((x) => h`<li>${linked(store, x)}</li>`)}</ul>` : ''}</section>` };
  });
  const last = parts.at(-1);
  ctx.page(r.url, document(store, { url: r.url, title: story.title, desc: story.line, ...(quiet ? { look: 'accounts' as const } : {}), ...(isQuiet(r) ? { tone: 'quiet' as const } : {}), trail: [everything(store), { text: t('home.stories'), href: listUrl('story') }], top: h`<h1>${story.title}</h1>${lede(story.line)}` }, h`
<div class="block">${intro}</div>
${parts.map((p) => p.html)}
<div class="block joined">${writtenLine(story.front)}</div>
${sources(sourceRows(store, notes), story.title, r.url)}
${follow([
    next ? { text: t('follow.next', next.label), href: next.url } : undefined,
    last?.area ? { text: last.area.label, href: areaUrl(last.area), n: (store.inArea.get(last.area.id) ?? []).length } : undefined,
    last?.period ? { text: last.period.label, href: periodUrl(last.period.id), n: (store.inChapter.get(last.period.id) ?? []).length } : undefined,
    { text: t('home.stories'), href: listUrl('story') }])}`), { family: 'story', text: { title: story.title, kind: capital(kindLabel(store, r)), parts: texts } });
}
