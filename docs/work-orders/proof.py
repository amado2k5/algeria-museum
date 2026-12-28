#!/usr/bin/env python3
"""The proofs of "Done when" that no command of the engine gives. Standard library only; it reads and changes nothing.

Run it from the root of the museum:  python3 -I docs/work-orders/proof.py <command> …
  words [600-900] <text> …      words of each text, without its head, headings, citations and directives; with limits: which text is outside
  cited [10/4] <text> …         citations, and the number of different sources; with limits: the least of each
  views [core=300-600] [account=100-200] [page=400-700] <text> …
                                words of the agreed core and of each `:: view`; at most one stated gap; a longest account above
                                1.5 times the shortest is a warning. A Q number stands for the text of that record
  parts <story> …               words and citations of each part, and the stops without a record
  road <text or list>           the distance in km between one stop and the next, from the positions of the records
  accounts <order>              the rows of docs/work-orders/accounts.md of that order: no text, outside the form (120 to 300 words, 3 citations,
                                2 sources), or no page in dist/
  accounts all                  the whole table: rows by order, records that stand twice, unknown orders, first ranks without a row
  names <order>                 the Q numbers under "must have a page" in that order: record, and page in dist/. A row of QUESTIONS.md excuses one;
                                persons stand there as a number alone: "persons without a record: 2"
  id <Q number>                 the id that the importer gave to the record of that number
  lies <order>                  the pairs "Q… north of Q…" and "Q… east of Q…" of that order, against the records
  table <file> [n]              the rows of the first table of a file; a row whose last cell is empty is open; n is the least number
                                with texts after n: n rows for each text that goes in (a page that waits is not counted)
  base                          the lists of A-01: periods, holders, sources, states.json, caution.json, the 40 own files
  units [record]                the provinces: each in exactly one land; with "record": each with its record, and the pairs of ingest/maps.json
  shared [state|topic|route]    the shared subjects of this museum in the engine's registry: the exact id, and its `own`
  sources <order>               the `source/…` ids of the tables of that order: record, licence, publisher, address
  framed <order>                the records of the table of frames of that order: x.frame, the flag, the labels, the missing accounts
  documents                     the needed accounts of the framed pages that are not in hand, and the pages that wait: by the tables of the
                                orders, and with docs/work-orders/accounts-found.md
  leave_out                     for A-04: the subjects whose record a framed order makes by hand, and the records of the importer that a
                                framed page tells (`contested`), read from the tables and steps of the orders
  sentence                      sentence 7 of section 4 of the frames in dist/: its words once at least, and no shorter form
  contested                     the rows "contested" of ingest/places.json and ingest/wikidata.json against the flags in data/
  pictures                      pictures that wait (waiting.mjs and the Commons queue); a row of QUESTIONS.md excuses one; the rows of ingest/alt.json
  lines                         ingest/unit-lines.json: provinces by 14 periods, each a line with its source, or "none"
  stories                       docs/work-orders/stories.json: 30 candidates, 19 taken; their stops, periods and lands
It ends with 1 when something is missing.
"""
import collections
import glob
import hashlib
import html
import json
import math
import os
import re
import subprocess
import sys

CITE = re.compile(r'\{cite:([^\s}]+)[^}]*\}')


def id_of(q):
    found = [r['id'] for r in records().values() if str(r.get('ext', {}).get('wikidata')) == q]
    if not found:
        sys.exit(f'no record has the number {q}')
    return found[0]


def text(path):
    if re.fullmatch(r'Q\d+', path):
        path = f'content/en/{id_of(path)}.md'
    with open(path, encoding='utf-8') as f:
        raw = f.read()
    return re.sub(r'\A---\n.*?\n---\n', '', raw, flags=re.S)


def words(body):
    body = re.sub(r'(?m)^(::|#).*$', '', CITE.sub('', body))
    return len(re.findall(r"[^\W_]+(?:['’\-][^\W_]+)*", body))


def limits(args, form):
    """Takes a first word such as 600-900 or 10/4 from the list of files."""
    m = re.fullmatch(form, args[0]) if args else None
    files = args[1:] if m else args
    if not files:
        sys.exit('no text is named')
    return [int(x) for x in m.groups()] if m else None, files


def asked():
    """What stands in QUESTIONS.md: an id or a number there has its question and is no fault."""
    with open('docs/work-orders/QUESTIONS.md', encoding='utf-8') as f:
        return set(re.findall(r'Q\d+|[a-z]+/[a-z0-9-]+', f.read()))


def records():
    out = {}
    for path in sorted(glob.glob('data/*/*.jsonl')):
        if os.path.basename(path).startswith('._'):
            continue
        with open(path, encoding='utf-8') as f:
            for line in f:
                if line.strip():
                    r = json.loads(line)
                    out[r['id']] = r
    return out


def page(r):
    cls, slug = r['id'].split('/', 1)
    cls = 'region' if cls == 'area' else cls
    return os.path.exists(f'dist/{cls}/{slug}/index.html')


def order_file(order):
    found = glob.glob(f'docs/work-orders/{order}-*.md')
    if len(found) != 1:
        sys.exit(f'no order {order}')
    with open(found[0], encoding='utf-8') as f:
        return f.read()


def rows(path):
    """The rows of the first table of a file, as lists of cells."""
    out = []
    with open(path, encoding='utf-8') as f:
        for line in f:
            if line.startswith('|'):
                out.append([c.strip() for c in line.strip().strip('|').split('|')] if not line.rstrip().endswith('||')
                           else [c.strip() for c in line.strip()[1:-1].split('|')])
            elif out:
                break
    if len(out) < 2:
        sys.exit(f'no table in {path}')
    return out[2:]


def targets(r, *predicates):
    return [e[1] for e in r.get('rel', []) if e[0] in predicates]


def ages():
    with open('schema/periods.json', encoding='utf-8') as f:
        return json.load(f)['chapters']


def age(r, chapters):
    given = targets(r, 'in_period')
    if given:
        return given[0]
    y = (r.get('start') or r.get('end') or {}).get('y')
    if y is None:
        return None
    here = [c for c in chapters if c['start'] <= y and (c['end'] is None or y < c['end'])]
    return min(here, key=lambda c: (c['end'] or 9999) - c['start'])['id'] if here else None


def land(r, recs, depth=0):
    given = targets(r, 'in_area')
    if given or depth > 3:
        return given[0] if given else None
    for t in targets(r, 'located_in', 'part_of', 'found_at', 'made_in', 'occurred_at', 'buried_in', 'died_in', 'born_in'):
        got = land(recs[t], recs, depth + 1) if t in recs else None
        if got:
            return got
    return None


def km(a, b):
    (p, q), (s, t) = ([math.radians(x) for x in v] for v in (a, b))
    h = math.sin((s - p) / 2) ** 2 + math.cos(p) * math.cos(s) * math.sin((t - q) / 2) ** 2
    return 12742 * math.asin(math.sqrt(h))


def c_words(args):
    least, files = limits(args, r'(\d+)-(\d+)')
    bad = False
    for f in files:
        n = words(text(f))
        wrong = n == 0 or bool(least) and not least[0] <= n <= least[1]
        bad |= wrong
        print(n, f, 'OUTSIDE' if wrong else '', sep='\t')
    return bad


def c_cited(args):
    least, files = limits(args, r'(\d+)/(\d+)')
    least, bad = least or [1, 1], False
    for f in files:
        got = CITE.findall(text(f))
        wrong = len(got) < least[0] or len(set(got)) < least[1]
        bad |= wrong
        print(f'{len(got)} citations', f'{len(set(got))} sources', f, 'TOO FEW' if wrong else '', sep='\t')
    return bad


def c_views(args):
    size, files = {'core': (300, 600), 'account': (100, 200), 'page': None}, []
    for a in args:
        m = re.fullmatch(r'(core|account|page)=(\d+)-(\d+)', a)
        if m:
            size[m[1]] = (int(m[2]), int(m[3]))
        else:
            files.append(a)
    if not files:
        sys.exit('no text is named')
    if size['page'] and not any(a.startswith('core=') for a in args):
        size['core'] = None
    bad = False

    def out(n, kind):
        return '' if not size[kind] or size[kind][0] <= n <= size[kind][1] else f'OUTSIDE {size[kind][0]} to {size[kind][1]}'
    for f in files:
        # A view ends at the next `:: view` or at its `:: end`. What stands before the first view is the core.
        core, views, here, gaps = [], [], None, 0
        for line in text(f).split('\n'):
            head = re.match(r':: view (.+)$', line)
            if head:
                here = []
                views.append((head[1].strip(), here))
            elif re.match(r':: end\s*$', line):
                here = None
            elif here is not None:
                here.append(line)
            elif not views:
                core.append(line)
        n = words('\n'.join(core))
        say = [(n, 'agreed core', out(n, 'core'))]
        for label, lines in views:
            body = '\n'.join(lines)
            gap = 'has found no published text' in body and words(body) <= 60
            gaps += gap
            wrong = '' if gap else out(words(body), 'account') or ('' if CITE.search(body) else 'NO CITATION')
            say.append((words(body), label, wrong))
        whole = words(text(f))
        say.append((whole, 'the whole page', out(whole, 'page')))
        sizes = [words('\n'.join(x)) for _, x in views if 'has found no published text' not in '\n'.join(x)]
        ratio = max(sizes) / max(min(sizes), 1) if sizes else 0
        say.append((f'{ratio:.2f}', 'longest against shortest', ''))
        if ratio > 1.5:
            print(f'warning: {f}: one account is {ratio:.2f} times as long as another; the page says why')
        say.append((gaps, 'stated gaps', 'MORE THAN 1: THE PAGE WAITS' if gaps > 1 else ''))
        say.append((len(views) - gaps, 'accounts with a source', 'FEWER THAN 2' if len(views) - gaps < 2 else ''))
        print(f)
        for row in say:
            print('', *row, sep='\t')
            bad |= bool(row[2])
    return bad


def c_parts(files):
    recs, bad = records(), False
    for f in files:
        body = text(f)
        parts = re.split(r'(?m)^## (.+)$', body)
        print(f'{words(body)}\tthe whole\t{f}')
        for title, part in zip(parts[1::2], parts[2::2]):
            ids = re.findall(r'(?m)^:: (?:place|period|see) (\S+)', part)
            lost = [i for i in ids if i not in recs]
            n = len(CITE.findall(part))
            bad |= bool(lost) or n == 0 or ':: place' not in part
            print(f'{words(part)}\t{title}\t{n} citations' + (f'\tno record: {", ".join(lost)}' if lost else ''))
        print(f'{len(parts) // 2}\tparts')
    return bad


def c_road(files):
    recs, bad = records(), False
    for f in files:
        with open(f, encoding='utf-8') as h:
            raw = h.read()
        if f.endswith('.json'):
            lists = {r['id']: r.get('stops', []) for r in json.loads(raw)['records']}
        else:
            lists = {f: re.findall(r'(?m)^:: place (\S+)', raw)}
        for name, stops in lists.items():
            bare = f.endswith('.json') and any(not isinstance(s, dict) or 's' not in s for s in stops)
            bad |= len(stops) < 3 or bare
            print(name, f'{len(stops)} stops', 'a stop without its source (s)' if bare else '', sep='\t')
            last = None
            for s in stops:
                i = s.get('id') if isinstance(s, dict) else s
                geo = recs.get(i, {}).get('geo') or (s.get('geo') if isinstance(s, dict) else None)
                say = i or s.get('t')
                print(f'  {km(last, geo):.1f} km' if last and geo else '  -', say, '' if geo else '(no position)', sep='\t')
                last = geo or last
    return bad


def c_accounts(args):
    if args == ['all']:
        return all_accounts()
    if not args:
        sys.exit('name an order, or "all"')
    recs, bad, mine = records(), 0, []
    for r in rows('docs/work-orders/accounts.md'):
        if r[-1] == args[0]:
            mine.append(r[0].strip('`'))
    for i in mine:
        f = f'content/en/{i}.md'
        if not os.path.exists(f):
            say = 'no text'
        else:
            body = text(f)
            got = CITE.findall(body)
            say = ', '.join(x for x in (
                f'{words(body)} words' if not 120 <= words(body) <= 300 else '',
                f'{len(got)} citations' if len(got) < 3 else '',
                'one source' if len(set(got)) < 2 else '',
                'no record' if i not in recs else '' if page(recs[i]) else 'no page in dist/') if x)
        if say:
            bad += 1
            print(i, say, sep='\t')
    print(f'{len(mine)} accounts of {args[0]}, {bad} missing or outside the form')
    return bad or not mine


def all_accounts():
    listed = [(r[0].strip('`'), r[-1]) for r in rows('docs/work-orders/accounts.md')]
    orders = {os.path.basename(f).split('-')[1] for f in glob.glob('docs/work-orders/A-*.md')}
    twice = [i for i, n in collections.Counter(i for i, _ in listed).items() if n > 1]
    unknown = [r for r in listed if r[1].removeprefix('A-') not in orders]
    for o, n in sorted(collections.Counter(o for _, o in listed).items()):
        print(n, o, sep='\t')
    ids = {i for i, _ in listed}
    print('without a row, of the first rank:', *sorted(i for i, r in records().items() if r.get('imp') == 1 and i not in ids))
    print(f'{len(listed)} rows; twice: {twice}; unknown order: {unknown}')
    return twice or unknown or not listed


def load(path):
    with open(path, encoding='utf-8') as f:
        return json.load(f)


OVERLAPS = {(3, -814), (6, 670), (9, 1081), (11, 1516)}


def c_base(_):
    bad = []
    chapters = ages()
    if [c['n'] for c in chapters] != list(range(1, 15)):
        bad.append(f'the periods are not 1 to 14: {[c["n"] for c in chapters]}')
    for a, b in zip(chapters, chapters[1:]):
        if a['end'] is None or (b['start'] != a['end'] and (b['n'], b['start']) not in OVERLAPS):
            bad.append(f'period {b["n"]} does not follow period {a["n"]}')
    if chapters[-1].get('end', 0) is not None:
        bad.append('the last period needs "end": null')
    bad += [f'period {c["n"]} has no line' for c in chapters if not c.get('long')]
    bad += [f'period {c["n"]}: its line begins with "The era"' for c in chapters if str(c.get('long', '')).startswith('The era')]
    known = {s['id'] for s in load('schema/sources.json')['sources']}
    holders = load('schema/holders.json')['holders']
    # Check the active rows of the order, including their order and uniqueness.
    with open('docs/work-orders/A-01-base-lists.md', encoding='utf-8') as order:
        rows = [line for line in order if line.startswith('   | `holder/')]
    expected = [line.split('`')[1] for line in rows if 'leave the row out for now' not in line]
    if len(rows) != 24 or len(expected) != 23 or len(set(expected)) != len(expected):
        bad.append('A-01 must list 24 distinct holders with one deferred')
    if [h['id'] for h in holders] != expected:
        bad.append('The holders must match the active rows of A-01 in order')
    if len(known) < 32:
        bad.append(f'{len(known)} sources; at least 32 are asked')
    bad += [f'{h["id"]}: no source {h["source"]}' for h in holders if h['source'] not in known]
    for name in ('states', 'caution'):
        if not os.path.exists(f'schema/{name}.json'):
            bad.append(f'schema/{name}.json is missing')
    if os.path.exists('schema/states.json'):
        states = load('schema/states.json')
        bad += [f'states.json lacks {k}' for k in ('line', 'dynasties', 'eras', 'others', 'out') if not isinstance(states.get(k), list)]
    if os.path.exists('schema/caution.json'):
        caution = load('schema/caution.json')
        bad += [f'caution.json: {k}' for k in ('person_desc', 'person_occupation', 'event_desc') if caution.get(k) != '(?!)']
    own = os.environ.get('MUSEUM_OWN_RAW', '/Volumes/country-build/work/algeria/own')
    good = total = 0
    with open('ingest/own-manifest.jsonl', encoding='utf-8') as f:
        for line in f:
            if line.strip():
                r, total = json.loads(line), total + 1
                path = os.path.join(own, r['local_path'])
                if os.path.exists(path):
                    with open(path, 'rb') as g:
                        good += hashlib.sha256(g.read()).hexdigest() == r['sha256']
    if good != total or total < 40:
        bad.append(f'own files: {good} of {total} are there and right; at least 40 are asked')
    print(*bad, sep='\n') if bad else None
    print(f'{len(chapters)} periods, {len(holders)} holders, {len(known)} sources, {good} of {total} own files, {len(bad)} faults')
    return bad


def provinces():
    return [u for u in load('schema/admin.json')['units'] if u.get('kind') == 'province']


def c_units(args):
    units, bad = provinces(), []
    lands = load('schema/areas.json')['areas']
    seen = collections.Counter(u for a in lands for u in a['units'])
    names = {u['unit'] for u in units}
    bad += [f'{u}: stands in {seen[u]} lands' for u in sorted(names) if seen[u] != 1]
    bad += [f'{u}: a land names it, and it is no province of the list' for u in sorted(set(seen) - names) if not re.fullmatch(r'Q\d+', u)]
    bad += [f'{u}: stands in {n} lands' for u, n in seen.items() if u not in names and n > 1]
    bad += [f'{a["id"]}: no province' for a in lands if not a['units']]
    if len(units) < 58:
        bad.append(f'{len(units)} provinces; 69 are expected, and 58 at the least')
    if args == ['record']:
        recs = records()
        bad += [f'{u["unit"]}: no record {u.get("record", "named")}' for u in units if u.get('record') not in recs]
        pairs = load('ingest/maps.json').get('pairs', [])
        pairs = [{'shape': k, 'place': v} for k, v in pairs.items()] if isinstance(pairs, dict) else pairs
        bad += [f'the shape {p.get("shape")}: no record {p.get("place")}' for p in pairs if p.get('place') not in recs]
        print(f'{len(pairs)} pairs of shape and place')
    print(*bad, sep='\n') if bad else None
    print(f'{len(units)} provinces, {len(lands)} lands, {len(bad)} faults')
    return bad


def c_shared(args):
    part = order_table('docs/work-orders/README.md', '## The shared subjects')
    recs, bad = records(), 0
    want = [r for r in part if not args or r[0].strip('`').split('/')[0] == args[0]]
    for r in want:
        i = r[0].strip('`')
        own = re.search(r'own: "([a-z]+)"', r[3])
        own = own[1] if own else None
        rec = recs.get(i)
        say = 'no record' if not rec else '' if rec.get('own') == own else f'own is {rec.get("own")}, and {own} is asked'
        if say:
            bad += 1
            print(i, say, sep='\t')
    print(f'{len(want)} shared subjects, {bad} faults')
    return bad or not want


def order_table(path, heading):
    with open(path, encoding='utf-8') as f:
        after = f.read().split('\n' + heading, 1)
    if len(after) < 2:
        sys.exit(f'no part "{heading}" in {path}')
    out = []
    for line in after[1].split('\n'):
        if line.lstrip().startswith('|'):
            out.append([c.strip() for c in line.strip().strip('|').split('|')])
        elif out:
            break
    return out[2:]


def c_sources(args):
    if not args:
        sys.exit('name an order')
    recs, bad = records(), 0
    want = list(dict.fromkeys(re.findall(r'(?m)^\s*\| `(source/[a-z0-9-]+)`', order_file(args[0]))))
    for i in want:
        r = recs.get(i)
        facts = {f.get('k') for f in (r or {}).get('facts', [])}
        say = 'no record' if not r else ', '.join(x for x in (
            '' if r.get('lic') else 'no licence', '' if 'publisher' in facts else 'no publisher',
            '' if r.get('url') or any(s.get('url') for s in r.get('src', [])) else 'no address') if x)
        if say:
            bad += 1
            print(i, say, sep='\t')
    print(f'{len(want)} sources, {bad} missing or incomplete')
    return bad or not want


def c_framed(args):
    if not args:
        sys.exit('name an order')
    table = re.findall(r'(?m)^\s*\| `([a-z]+/[a-z0-9-]+|Q\d+)` \| `([a-z0-9-]+)` \| ([A-G])[^|]*\| ([^|]+) \|', order_file(args[0]))
    needed = {}
    for page, label, how in re.findall(r'(?m)^\s*\| `([^`]+)` \| ([^|]+) \| (needed|wished) \|', order_file(args[0])):
        needed[page, label.strip()] = how == 'needed'
    recs, excused, bad = records(), asked(), 0
    frames = load('schema/perspectives.json')['frames']
    for i, frame, kind, labels in table:
        labels = [x.strip() for x in labels.split(';')]
        wished = {x for x in labels if not needed.get((i, x), True)}
        if i.startswith('Q'):
            i = next((x['id'] for x in recs.values() if str(x.get('ext', {}).get('wikidata')) == i), i)
        r, f, say = recs.get(i), frames.get(i), []
        if i in excused and not f and r:
            left = [k for k in ('frame', 'tensions') if (r.get('x') or {}).get(k)]
            half = ['x.' + k for k in left] + (['a text'] if os.path.exists(f'content/en/{i}.md') else [])
            half += [f'no flag "{k}"' for k in ('contested', 'below-floor') if k not in r.get('flags', [])]
            bad += bool(half)
            print(i, 'waits, with a row in QUESTIONS.md' + (', and is half done: ' + '; '.join(half) if half else ''), sep='\t')
            continue
        if not r:
            say.append('no record')
        else:
            say += [] if (r.get('x') or {}).get('frame') == frame else ['x.frame is not ' + frame]
            say += [] if 'contested' in r.get('flags', []) else ['no flag "contested"']
        if not f:
            say.append('no entry in "frames"')
        else:
            say += [] if f.get('kind') == kind else [f'kind {f.get("kind")}, and {kind} is asked']
            path = f'content/en/{i}.md'
            closing = text(path).rsplit(':: end', 1)[-1] if os.path.exists(path) else ''
            if not closing:
                say.append('no text')
            same = {'Academic consensus': 'Academic debate', 'Academic debate': 'Academic consensus'}
            for x in labels:
                if '<' in x:
                    ok = any(y.startswith('Finding of') for y in f['labels']) or (x in wished and 'finding' in closing.lower())
                else:
                    ok = x in f['labels'] or same.get(x) in f['labels'] or (x in wished and x in closing)
                say += [] if ok else [f'"{x}" is no label of the page' + (' and not named in its closing part' if x in wished else '')]
        if say:
            told = i in excused
            bad += not told
            print(i, '; '.join(say) + (', and a row in QUESTIONS.md' if told else ''), sep='\t')
    print(f'{len(table)} framed records, {bad} with a fault and without a row in QUESTIONS.md')
    return bad or not table


def c_documents(_):
    need, kind = {}, {}
    for path in sorted(glob.glob('docs/work-orders/A-[35]*.md')):
        with open(path, encoding='utf-8') as f:
            t = f.read()
        for page, label, how, state in re.findall(r'(?m)^\s*\| `([^`]+)` \| ([^|]+) \| (needed|wished) \|[^|]*\| (in hand|not in hand|none known) \|', t):
            need.setdefault(page, {})[label] = (how == 'needed', state == 'in hand')
        for page, k in re.findall(r'(?m)^\s*\| `([a-z]+/[a-z0-9-]+|Q\d+)` \| `[a-z0-9-]+` \| ([A-G])[^|]*\| [^|]+ \|', t):
            kind[page] = k
    path, found, sought = 'docs/work-orders/accounts-found.md', set(), set()
    if os.path.exists(path):
        found = {(r[0].strip('`'), r[1]) for r in order_table(path, '## Found')}
        sought = {(r[0].strip('`'), r[1]) for r in order_table(path, '## Not found')}

    def waits(page, more):
        rows = need[page]
        hand = [x for x in rows if rows[x][1] or (page, x) in more]
        missing = [x for x in rows if rows[x][0] and x not in hand]
        return len(missing) > 1 or len(hand) < 2 or (kind.get(page) == 'D' and list(rows)[0] in missing)
    bad = []
    for page, rows in sorted(need.items(), key=lambda x: sum(n and not h for n, h in x[1].values())):
        missing = [x for x in rows if rows[x][0] and not rows[x][1] and (page, x) not in found]
        bad += [x for x in missing if (page, x) not in sought]
        if missing:
            print(page, 'waits' if waits(page, found) else 'could be written', '; '.join(missing), sep='\t')
    strange = [k for k in found | sought if k[1] not in need.get(k[0], {})]
    for k in strange:
        print('no such page and label in the orders:', *k, sep='\t')
    n = sum(a for rows in need.values() for a, _ in rows.values())
    print(f'{len(need)} pages, {n} needed accounts, {sum(a and b for rows in need.values() for a, b in rows.values())} in hand by the orders')
    print(f'before: {sum(waits(p, set()) for p in need)} pages wait; after: {sum(waits(p, found) for p in need)}; {len(bad)} needed accounts without a row in accounts-found.md')
    return bad or strange or not need


def c_leave_out(_):
    own, told = {}, {}
    for path in sorted(glob.glob('docs/work-orders/A-[35]*.md')):
        order = re.match(r'A-\d\d[a-z]?', os.path.basename(path))[0]
        with open(path, encoding='utf-8') as f:
            t = f.read()
        if '**The frames,**' not in t:
            continue
        for q in re.findall(r'(?m)^\s*\| `[a-z]+/[a-z0-9-]+` \|[^|]*\|[^|]*\|[^|]*\|[^|]*\| (Q\d+) \|', t):
            own[q] = order
        for q in re.findall(r'(?m)^\s*\| (Q\d+) \| [^|]+ \| `[a-z0-9-]+` \|', t):
            told[q] = order
        for part in re.findall(r'\(([^()]*`contested` by A-04[^()]*)\)', t):
            told.update({q: order for q in re.findall(r'Q\d+', part)})
    print('leave_out')
    print(*(f'{q}\t{o}' for q, o in own.items()), sep='\n')
    print('contested')
    print(*(f'{q}\t{o}' for q, o in told.items() if q not in own), sep='\n')
    print(f'{len(own)} subjects that an order makes by hand, {len(set(told) - set(own))} records of the importer that a framed page tells')
    return not own


def c_sentence(_):
    with open('docs/engineering/05-editorial-frames.md', encoding='utf-8') as f:
        part = f.read().split('\n## 4.', 1)[1].split('\n## 5.', 1)[0]
    m = re.search(r'(?ms)^7\. "(.+?)"', part)
    if not m:
        sys.exit('sentence 7 is not found in section 4 of the frames')
    want = ' '.join(m[1].split())
    full, short = [], []
    for path in glob.glob('dist/**/index.html', recursive=True):
        with open(path, encoding='utf-8') as f:
            body = ' '.join(html.unescape(re.sub(r'<[^>]+>', ' ', f.read())).split())
        if want in body:
            full.append(path)
        elif 'does not name armed groups' in body or 'names an armed group' in body:
            short.append(path)
    print('the whole sentence:', *full)
    print('another form:', *short)
    return not full or short


def c_contested(_):
    want = {}
    for f in ('ingest/places.json', 'ingest/wikidata.json'):
        want.update({r[0]: r[1] for r in load(f)['contested']})
    by = {str(r['ext']['wikidata']): r for r in records().values() if r.get('ext', {}).get('wikidata')}
    bare = [by[q]['id'] for q in want if q in by and 'contested' not in by[q].get('flags', [])]
    for q in want:
        if q not in by:
            print('no record:', q, want[q], sep='\t')
    print(f'{len(want)} rows, {len(bare)} records without the flag', *bare)
    return bare


def c_pictures(_):
    got = subprocess.run(['node', 'docs/work-orders/waiting.mjs'], capture_output=True, text=True)
    if got.returncode:
        sys.exit('docs/work-orders/waiting.mjs did not run: ' + next((x for x in got.stderr.splitlines() if 'Error' in x), 'no message'))
    waiting = [line.split('\t')[0] for line in got.stdout.splitlines() if line]
    queue = 'ingest/reports/commons-queue.jsonl'
    if os.path.exists(queue):
        seen = {r['id'] for r in load('content/reviews/media.json')['reviewed']}
        with open(queue, encoding='utf-8') as f:
            waiting += [i for i in (json.loads(line)['id'] for line in f if line.strip()) if i not in seen]
    waiting = list(dict.fromkeys(waiting))
    excused = asked()
    left = [i for i in waiting if i not in excused]
    alt = load('ingest/alt.json')
    alt = alt if isinstance(alt, list) else next(v for v in alt.values() if isinstance(v, list))
    broken = [r for r in alt if len(r) != 3 or not all(str(x).strip() for x in r) or not 20 <= len(r[2]) <= 160]
    first = {r['img'][0] for r in records().values() if r.get('img') and r.get('imp') in (1, 2)}
    none = sorted(first - {r[0] for r in alt})
    print(*('waits: ' + i for i in left), *('no words: ' + i for i in none), sep='\n')
    print(f'{len(waiting)} waiting, {len(left)} of them without a row in QUESTIONS.md; {len(alt)} rows of words, {len(broken)} broken; {len(none)} first pictures without words')
    return left or broken or none


def c_id(args):
    print(id_of(args[0]))
    return False


def c_names(args):
    steps = order_file(args[0]).split('\n## Steps')[1].split('\n## Rules')[0]
    want = []
    for line in steps.splitlines():
        if 'must have a page' in line:
            want += re.findall(r'\bQ\d+\b', line.split('must have a page', 1)[1])
    want = list(dict.fromkeys(want))
    recs, excused = records(), asked()
    by = {str(r['ext']['wikidata']): r for r in recs.values() if r.get('ext', {}).get('wikidata')}
    # A person without a record is a number and nothing more: this command names nobody who has no record.
    with open('docs/work-orders/QUESTIONS.md', encoding='utf-8') as f:
        persons = sum(int(n) for line in f if f'| {args[0]} |' in line for n in re.findall(r'persons without a record: (\d+)', line))
    none = sum(1 for q in want if q not in by and q not in excused)
    bad = none != persons
    print(f'{none} without a record and without a row of their own; QUESTIONS.md counts {persons} persons')
    for q in want:
        r = by.get(q)
        if r and not page(r):
            told = q in excused or r['id'] in excused
            bad |= not told
            print(q, r['id'], 'no page in dist/' + (', and a row in QUESTIONS.md' if told else ''), sep='\t')
    print(f'{len(want)} names')
    return bad or not want


def c_lies(args):
    by = {str(r['ext']['wikidata']): r for r in records().values() if r.get('ext', {}).get('wikidata')}
    pairs = re.findall(r'(Q\d+)\W+(north|east) of\W[^|\n]*?(Q\d+)', order_file(args[0]))
    bad = not pairs
    for a, way, b in pairs:
        axis = 0 if way == 'north' else 1
        ra, rb = by.get(a), by.get(b)
        if not (ra and rb and ra.get('geo') and rb.get('geo')):
            say = 'no record or no position'
        else:
            say = 'right' if ra['geo'][axis] > rb['geo'][axis] else 'WRONG'
        bad |= say != 'right'
        print(ra['id'] if ra else a, f'{way} of', rb['id'] if rb else b, say, sep='\t')
    return bad


def c_table(args):
    got = rows(args[0])
    openrows = [r for r in got if not r[-1]]
    for r in openrows:
        print('open:', *r[:3], sep='\t')
    print(f'{len(got)} rows, {len(openrows)} open')
    return bool(openrows) or len(got) < int(args[1] if len(args) > 1 else 0) * max(1, len(args[2:]))


def c_lines(_):
    units = [u['unit'] for u in provinces()]
    chapters = [c['id'] for c in ages()]
    known = {r for r in records() if r.startswith('source/')}
    got = load('ingest/unit-lines.json')['lines']
    bad, told, none = [f'unknown province {u}' for u in got if u not in units], 0, 0
    for u in units:
        bad += [f'{u}: unknown period {c}' for c in got.get(u, {}) if c not in chapters]
        for c in chapters:
            x = got.get(u, {}).get(c)
            if x == {'none': True}:
                none += 1
            elif not x or not str(x.get('line', '')).strip():
                bad.append(f'{u} {c}: nothing')
            else:
                told += 1
                bad += [f'{u} {c}: {len(x["line"])} signs'] if len(x['line']) > 200 else []
                bad += [f'{u} {c}: no source {x.get("src")}'] if x.get('src') not in known else []
                bad += [f'{u} {c}: no place in the source ("at")'] if not str(x.get('at', '')).strip() else []
    print(*bad, sep='\n') if bad else None
    print(f'{len(units)} provinces by {len(chapters)} periods: {told} lines, {none} "none", {len(bad)} faults')
    return bad


def c_stories(_):
    with open('docs/work-orders/stories.json', encoding='utf-8') as f:
        listed = json.load(f)['stories']
    recs, chapters, bad = records(), ages(), False
    seen = {True: (collections.Counter(), collections.Counter(), collections.Counter()),
            False: (collections.Counter(), collections.Counter(), collections.Counter())}
    for s in listed:
        lost = [i for i in s['stops'] if i not in recs]
        here = [recs[i] for i in s['stops'] if i in recs]
        lands = [x for x in (land(r, recs) for r in here) if x]
        most = collections.Counter(lands).most_common(1)
        home = most[0][0] if most and most[0][1] * 2 > len(s['stops']) else None
        full = sum(len(r.get('src', [])) > 1 for r in here)
        for chosen in {False, s.get('taken') is not None}:
            a, l, h = seen[chosen]
            a.update({x for x in (age(r, chapters) for r in here) if x})
            l.update(set(lands))
            h.update([home] if home else [])
        if lost or not 5 <= len(s['stops']) <= 8:
            bad = True
            print(s['title'], f'{len(s["stops"])} stops', 'no record: ' + ', '.join(lost) if lost else '', sep='\t')
        else:
            print(s.get('taken', '-'), s['title'], home or 'no one land', f'{full} of {len(here)} full', sep='\t')
    # The first story is chosen from the start.
    walk = [recs[i] for i in re.findall(r'(?m)^:: place (\S+)', text('content/en/story/from-tahert-to-sedrata.md')) if i in recs]
    a, l, h = seen[True]
    a.update({x for x in (age(r, chapters) for r in walk) if x})
    of = [x for x in (land(r, recs) for r in walk) if x]
    l.update(set(of))
    top = collections.Counter(of).most_common(1)
    h.update([top[0][0]] if top and top[0][1] * 2 > len(walk) else [])
    taken = sorted(s['taken'] for s in listed if s.get('taken') is not None)
    faults = [] if len(listed) == 30 else [f'{len(listed)} candidates, and 30 are asked']
    if taken != list(range(1, 20)):
        faults.append(f'{len(taken)} are taken, and the numbers 1 to 19 are asked')
    every = [x['id'] for x in load('schema/areas.json')['areas']]
    for chosen, name, most in ((False, 'the candidates', 10), (True, 'the chosen and the first story', 6)):
        a, l, h = seen[chosen]
        faults += [f'{name}: no stop in the period {c["n"]}' for c in chapters if not a[c['id']]]
        faults += [f'{name}: {k} is touched {l[k]} times, and 2 are asked' for k in every if l[k] < 2]
        faults += [f'{name}: {h[k]} lie in {k}, and {most} is the most' for k in every if h[k] > most]
        print(f'{name}: periods', *(f'{c["n"]}:{a[c["id"]]}' for c in chapters))
        print(f'{name}: lands touched', *(f'{k.split("/")[1]}:{n}' for k, n in sorted(l.items())))
        print(f'{name}: in one land', *(f'{k.split("/")[1]}:{n}' for k, n in sorted(h.items())))
    print(*faults, sep='\n') if faults else None
    return bad or faults


def goes_in(args):
    """The arguments without the texts of pages that wait: a text that is not there, and whose id has a row in QUESTIONS.md."""
    left = []
    for a in args:
        m = re.fullmatch(r'content/[a-z]{2}/([a-z-]+/[^/]+)\.md', a)
        if m and not os.path.exists(a):
            with open('docs/work-orders/QUESTIONS.md', encoding='utf-8') as f:
                waits = re.search(r'(?<![\w/-])' + re.escape(m[1]) + r'(?![\w-])', f.read())
            if waits:
                print(f'waits, with a row in QUESTIONS.md: {m[1]}')
                continue
        left.append(a)
    if any(a.endswith('.md') and a.startswith('content/') for a in args) and not any(a.startswith('content/') for a in left):
        print('every page of this order waits')
        sys.exit(0)
    return left


COMMANDS = {k[2:]: v for k, v in globals().items() if k.startswith('c_')}
if __name__ == '__main__':
    if len(sys.argv) < 2 or sys.argv[1] not in COMMANDS:
        sys.exit(__doc__)
    try:
        failed = COMMANDS[sys.argv[1]](goes_in(sys.argv[2:]))
    except FileNotFoundError as e:
        sys.exit(f'the file {e.filename} is not there')
    except json.JSONDecodeError as e:
        sys.exit(f'a file is no JSON: {e}')
    except KeyError as e:
        sys.exit(f'a list lacks the key {e}: see its shape in the order that writes it')
    except IndexError:
        sys.exit(f'the command "{sys.argv[1]}" needs one more word: run proof.py without words to see its form')
    sys.exit(1 if failed else 0)
