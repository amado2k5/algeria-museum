// Pieces that the page of a record, a land and a period share.
import { cites, name } from '#engine/site/kit/parts.ts';
import { hijriOf, type FactRow, type NameRow, type RecordView } from '#engine/site/kit/views.ts';
import type { R } from '#engine/site/lib/store.ts';
import { h, type Raw } from '#engine/site/lib/html.ts';
import { t } from '#engine/site/lib/strings.ts';
import { block } from './shell.ts';

export const factList = (facts: readonly FactRow[]): Raw => h`<dl class="facts">${facts.map((f) => h`<div><dt>${f.label}</dt>${f.parts.map((p) => h`<dd>${p.href ? h`<a href="${p.href}"${p.external ? h` rel="external"` : ''}>${p.text}</a>` : p.text}${cites(p.note)}</dd>`)}</div>`)}</dl>`;

const form = (n: NameRow): Raw => h`<li>${name(n.text, n.lang)}${n.latin ? h` ${name(n.latin, n.latinLang)}` : ''} <span class="small">${n.langName}${n.typeName ? `, ${n.typeName}` : ''}${n.by ? `, ${n.by}` : ''}</span>${cites(n.note)}</li>`;
/** "Written as": every form of the name, its language, its kind, who used it, and its source. */
export const writtenAs = (v: Pick<RecordView, 'names'>): Raw | '' => (v.names.length ? block('names', t('rec.names'), h`<ul class="rows">${v.names.map(form)}</ul>`) : '');

/** The years of a state or a period, and the years of the Hijra beside them, which are computed. */
export function yearsLine(years: string, r: R | undefined): Raw | '' {
  const [a, b] = [r?.start && hijriOf(r.start), r?.end && hijriOf(r.end)];
  return years ? h`<p class="years">${years}${a ? h` · <span class="m-derived">${t('rec.hijri', b ? t('years.to', a, b) : a)}</span>` : ''}</p>` : '';
}
