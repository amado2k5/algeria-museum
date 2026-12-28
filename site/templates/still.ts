// The still drawing: where something lies, as points on the degrees of the map. It draws no border and no coast, because
// the museum has no map data yet (site/design.json, "map"). It is an SVG in the page and needs no script.
import { config } from '#engine/tools/lib/config.mjs';
import { hasPage } from '#engine/site/lib/floor.ts';
import { h, raw, type Raw } from '#engine/site/lib/html.ts';
import { byImportance, type R, type Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';

/** The places and monuments with a position that a map may show: a doubtful point is not drawn. */
export const mapped = (store: Store): R[] => (['place', 'monument'] as const).flatMap((c) => store.byClass.get(c) ?? []).filter((r) => r.geo && !r.flags?.includes('doubtful-position') && hasPage(store, r));
export const isRough = (r: Pick<R, 'geo' | 'flags'> & { geop?: string }): boolean => Boolean(r.flags?.includes('rough-position')) || r.geop === 'centroid';

/** Units of the drawing for one degree. */
const SCALE = 20;
const COS = Math.cos((29 * Math.PI) / 180);
/** The drawing. `here` are the points of this page, drawn large; the others stand small. With `ids`, each point of the page has the id of its record, so that a link can lead to it. */
export function still(store: Store, here: readonly R[], label: string, ids = false): Raw | '' {
  const [w, s, e, n] = config().map!.frame as [number, number, number, number];
  const points = here.filter((r) => r.geo && !r.flags?.includes('doubtful-position'));
  if (!points.length) return '';
  const x = (lon: number): string => (((lon - w) * COS) * SCALE).toFixed(1);
  const y = (lat: number): string => ((n - lat) * SCALE).toFixed(1);
  const lines: Raw[] = [];
  for (let lon = Math.ceil(w / 5) * 5; lon < e; lon += 5) lines.push(h`<path d="M${x(lon)} 0V${y(s)}"/>${lon + 3 < e ? h`<text x="${(Number(x(lon)) + 4).toFixed(1)}" y="${(Number(y(s)) - 6).toFixed(1)}">${lon < 0 ? t('still.west', -lon) : lon ? t('still.east', lon) : '0°'}</text>` : ''}`);
  for (let lat = Math.ceil(s / 5) * 5; lat < n; lat += 5) lines.push(h`<path d="M0 ${y(lat)}H${x(e)}"/><text x="4" y="${(Number(y(lat)) - 4).toFixed(1)}">${t('still.north', lat)}</text>`);
  const own = new Set(points.map((r) => r.id));
  // Context points recur on every land map. Keep the foreground and its links complete.
  const context = mapped(store).filter((r) => !own.has(r.id)).sort(byImportance).slice(0, 100);
  return h`<figure class="still"><svg viewBox="0 0 ${x(e)} ${y(s)}" role="img" aria-label="${label}"><g class="degrees">${lines}</g><g class="others">${context.map((r) => h`<circle cx="${x(r.geo![1])}" cy="${y(r.geo![0])}" r="2.8"/>`)}</g><g class="own">${points.map((r) => h`<circle${ids ? h` id="${r.id}"` : ''}${isRough(r) ? raw(' class="rough"') : ''} cx="${x(r.geo![1])}" cy="${y(r.geo![0])}" r="8"/>`)}</g></svg><figcaption>${t('still.caption')}</figcaption></figure>`;
}
