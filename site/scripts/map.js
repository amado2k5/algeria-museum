// The map: points on the degrees, drawn from one small file of the build. Nothing comes from another host.
import { el, load, say } from './names.js';

const box = document.getElementById('map');
const root = document.documentElement;
const S = JSON.parse(box.dataset.strings);
const SVG = 'http://www.w3.org/2000/svg';
const svg = (tag, attrs, ...kids) => { const n = document.createElementNS(SVG, tag); for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v); n.append(...kids); return n; };
const COS = Math.cos((29 * Math.PI) / 180);

const data = await load('/search/map.json');
if (!data) {
  box.replaceChildren(el('p', { role: 'status' }, S.failed));
  root.setAttribute('data-broken', '');
} else start(data);
root.setAttribute('data-map-ready', '');

function start({ frame, places }) {
  let view = asked() ?? frame;
  let chosen = named();
  const status = el('p', { role: 'status' });
  const picked = el('p', { class: 'picked' });
  const back = el('button', { type: 'button' }, S.whole);
  const sheet = svg('svg', { role: 'group', 'aria-label': S.label });
  const tools = el('div', { class: 'map-tools' }, ...[['closer', () => zoom(0.5)], ['wider', () => zoom(2)], ['north', () => move(0, 1)], ['south', () => move(0, -1)], ['west', () => move(-1, 0)], ['east', () => move(1, 0)]].map(([k, f]) => { const b = el('button', { type: 'button' }, S[k]); b.addEventListener('click', f); return b; }));
  back.addEventListener('click', () => { view = frame; draw(); });
  box.replaceChildren(status, sheet, picked, tools);
  // Each point is one element for as long as the page lives, so a new size of the window takes no focus away.
  const grid = svg('g', { class: 'degrees', 'aria-hidden': 'true' });
  const points = places.map((p) => {
    const [touch, dot] = ['touch', 'dot'].map((name) => svg('circle', { class: name }));
    const g = svg('g', { class: `point${p.rough ? ' rough' : ''}`, role: 'button', tabindex: '0', 'aria-label': p.rough ? `${p.label}, ${S.rough}` : p.label }, touch, dot);
    const take = () => { chosen = p; onTop(g); draw(); };
    g.addEventListener('click', take);
    g.addEventListener("focus", () => onTop(g));
    g.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); take(); } });
    return { p, g, touch, dot };
  });
  sheet.append(grid, ...points.map((x) => x.g));
  /** The chosen point lies above its neighbours, and keeps the focus. */
  function onTop(g) { const had = document.activeElement === g; if (sheet.lastChild !== g) sheet.append(g); if (had) g.focus(); }

  /** "#<class>/<slug>" chooses the point of a record. What stands behind the # never reaches a server. */
  function named() { return places.find((p) => p.id === location.hash.slice(1)); }
  /** "#box=west,south,east,north" opens the map at a part of it. */
  function asked() {
    const b = new URLSearchParams(location.hash.slice(1)).get('box')?.split(',').map(Number);
    return b?.length === 4 && b.every(Number.isFinite) && b[0] < b[2] && b[1] < b[3] ? b : undefined;
  }
  function zoom(by) {
    const [w, s, e, n] = view;
    const [cx, cy] = by < 1 && chosen ? [chosen.lon, chosen.lat] : [(w + e) / 2, (s + n) / 2];
    const half = [Math.min(40, Math.max(0.2, ((e - w) * by) / 2)), Math.min(30, Math.max(0.15, ((n - s) * by) / 2))];
    view = [cx - half[0], cy - half[1], cx + half[0], cy + half[1]];
    draw();
  }
  function move(x, y) {
    const [w, s, e, n] = view;
    const [dx, dy] = [((e - w) / 4) * x, ((n - s) / 4) * y];
    view = [w + dx, s + dy, e + dx, n + dy];
    draw();
  }
  function draw() {
    const [w, s, e, n] = view;
    const wide = 1000;
    const k = wide / ((e - w) * COS);
    const high = (n - s) * k;
    // Points and words keep their size on the screen, whatever its width.
    const unit = wide / Math.max(280, box.clientWidth);
    const x = (lon) => (lon - w) * COS * k;
    const y = (lat) => (n - lat) * k;
    const step = [10, 5, 2, 1, 0.5, 0.2, 0.1].find((d) => (n - s) / d >= 3) ?? 0.1;
    const round = (v) => Math.round(v * 10) / 10;
    grid.replaceChildren();
    const word = (at, text) => svg('text', { ...at, 'font-size': 13 * unit }, text);
    const degree = (v, plus, minus) => (round(v) ? say(v < 0 ? S[minus] : S[plus], round(Math.abs(v))) : '0°');
    for (let lon = Math.ceil(w / step) * step; lon < e; lon += step) grid.append(svg('path', { d: `M${x(lon)} 0V${high}` }), ...(x(lon) + 50 * unit < wide ? [word({ x: x(lon) + 5 * unit, y: high - 6 * unit }, degree(lon, 'degE', 'degW'))] : []));
    for (let lat = Math.ceil(s / step) * step; lat < n; lat += step) grid.append(svg('path', { d: `M0 ${y(lat)}H${wide}` }), word({ x: 5 * unit, y: y(lat) - 5 * unit }, degree(lat, 'degN', 'degS')));
    let inside = 0;
    for (const { p, g, touch, dot } of points) {
      const seen = p.lon > w && p.lon < e && p.lat > s && p.lat < n;
      inside += Number(seen);
      if (seen) g.removeAttribute('display'); else g.setAttribute('display', 'none');
      g.setAttribute('aria-pressed', String(p === chosen));
      for (const [c, r] of [[touch, 22], [dot, 6]]) for (const [k, v] of [['cx', x(p.lon)], ['cy', y(p.lat)], ['r', r * unit]]) c.setAttribute(k, v);
    }
    sheet.setAttribute('viewBox', `0 0 ${wide} ${Math.round(high)}`);
    status.replaceChildren(inside ? say(inside === 1 ? S.one : S.many, inside) : `${S.none} `, ...(inside ? [] : [back]));
    picked.replaceChildren(...(chosen ? [el('a', { href: chosen.url }, chosen.label), ' ', el('span', { class: 'small' }, [chosen.land, chosen.rough ? S.rough : ''].filter(Boolean).join(' · '))] : []));
    root.toggleAttribute('data-empty', !inside);
  }
  let width = 0;
  new ResizeObserver(() => { if (box.clientWidth !== width) { width = box.clientWidth; draw(); } }).observe(box);
  const come = () => { if (chosen && chosen === named()) { onTop(points.find((x) => x.p === chosen).g); box.scrollIntoView({ block: 'center' }); } };
  addEventListener('hashchange', () => { view = asked() ?? view; chosen = named() ?? chosen; draw(); come(); });
  width = box.clientWidth;
  draw();
  come();
}
