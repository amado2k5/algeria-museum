# A-02 · Places: the gazetteer

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-01a; E-01; the state GROWING, FINAL or HANDED OVER of the harvest (“Read the state first” of this folder's README); the lines of `index/` (asked by A-01) |
| May run beside | A-08; both write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet |
| Size | estimated 1,400 to 10,000 records, from the four counts of the engine's `contracts/places.md`, section 8 (4,901, 1,706, 1,433 and 10,018); 69 provinces and about 1,541 communes, by the article “Provinces of Algeria”, revision 1391916681 |
| Second reader | no |

## Goal

The museum has the towns, villages, oases, mountains and ancient sites of Algeria, each with its position, its province, its land and its names in its own scripts. A visitor who types the name of a home town finds it.

## Read

- The engine's `contracts/places.md`, whole: rules, settings (section 8), report (section 9).
- `docs/engineering/03-information-architecture.md`, sections 1, 2.3, 2.10, 2.13 and 4; `docs/engineering/01-concept.md`, sections 5 and 6.
- “Read the state first”, “Run an import”, “The seven lands” and “A repair of a record” of this folder's README.

## Inputs

- Manifest sources, by rule: `wikidata` (`entities`) is needed. **If `pleiades` has a line, `pleiades_only` is true; if not, false, and A-80 changes it. If `al-thurayya` has a line, it gives identifiers only: its names, roads and distances are not used.**
- The files `index/gazetteer/…`, `index/must-not-miss/places-top-1000.json` and `index/must-not-miss/summary.json` of the harvest.
- `schema/geo/units-1.json`, `ingest/maps.json`, `units` of `schema/admin.json` and `schema/areas.json`: all four written by A-01a.
- Record class made: `place`. Example, `data/place/selected-first-00.jsonl`: `place/tahert`, `place/tiaret`, `place/tiaret-province`, `place/tiaret-district`, `place/sedrata`. The importer joins these five by their Wikidata number and does not make them twice.
- Files that this order writes: `ingest/places.json`; `schema/wikidata-types.json`; `record` in `units` of `schema/admin.json`; `pairs` in `ingest/maps.json`; `ingest/selected/provinces.json` and its step `provinces`, when a province has no record in the harvest; `schema/record-fixes.json`, when a place needs a row in `rels`; `ingest/reports/places-by-hand.md`; `data/place/` by the import; `site/addresses.lock`.

## Steps

1. Branch `wo/A-02-places` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. Read the state and count the lines (“Count the harvest” of the README). Without a line for `wikidata` or for the files of `index/` this order waits.
3. Write `ingest/places.json`: `v` 1; `floor` "A"; `max_records` 20000; `expect` {"records": the number of the first plan, "within": 0.15}; `nature_wikipedias` 5; `pleiades_only` by the rule above; `join_km` {"pleiades":25,"thurayya":10,"same_name":3}; `units` null; `hold_types` []; `keep`, `leave_out` and `contested` [].
4. `name_languages`: `en` Latn; `ar` Arab; `arq` Arab and Latn; `fr` Latn; `kab` Latn and Tfng; `ber` and `zgh` Tfng, Latn and Arab; `shy` Latn and Arab; `la` Latn; `grc` Grek; `he` Hebr; `ota` Arab. Every language of `museum.json` is among them; the run stops when one is missing. A language of the harvest that is not in this list is not kept.
5. Write the museum's rows of `schema/wikidata-types.json`, in the shape of the engine's file (`[Q, label, class, kind]`): the types that the harvested items of provinces, districts and communes carry under P31. Read each number and its label in the item of Tiaret Province, of Tiaret District and of one commune, never from memory; the kinds are `province`, `district` and `commune`. A commune and its town are often two items: when their names are the same and their points lie within 3 km, the town is kept and the commune gets a row in `leave_out`, “the commune of the town of the same name”.
6. Add the step `{ "name": "places", "run": "places", "stage": "places" }` to `ingest/order.json`, after `base` and before `first-records`. Plan, read the plan, then import.
7. **Tie each province to its record:** write `"record":"place/<slug>"`, and `"item":"Q…"` where it is still missing, into each row of `units` of `schema/admin.json`, and one row `{"shape","place"}` for each shape into `pairs` of `ingest/maps.json`. Test each pair: the point of the record lies in the shape. A new province without a record in the harvest is made by hand in `ingest/selected/provinces.json` (“Records by hand”): `id`, `kind` “province”, `label` “<Name> Province”, `desc` “Province of Algeria since the law of April 2026.”, `rel` with `in_area`, the point of its chief town, `src` with the law or the article that names it. The list has its step in `ingest/order.json`, directly after `places`: `{ "name": "provinces", "run": "selected", "stage": "places", "list": "provinces" }`.
8. **Two lands of one name of a town.** The unit that a source states comes before the outline, and the nearest unit wins. A single place that lies in another land than its unit says so by a row in `rels` of `schema/record-fixes.json`: `pred` “in_area”, `target` the land, `alone` true, and the words of its source. Look at these six in the result, each with a land that must come out: Souk Ahras Q402992 (the Aurès and the east), Bouïra Q722522 (Kabylia), Relizane Q402738 (the west), M'Sila Q402825 (the High Plateaux), Biskra Q312759 and Béchar Q638704 (the Saharan Atlas and the northern oases).
9. Check the first 100 rows of `places-top-1000.json` by hand, one row each in the table of `ingest/reports/places-by-hand.md`: Q number, land, position, name in Arabic, and last the record or the reason. Repair by a row in `keep`, `leave_out` or `contested`, never in `data/`.
10. Four places belong to subjects of the frames: Reggane Q582905, In Ekker Q3149614, In Amenas Q3118424, Tindouf Q328510. They are plain places with a plain page; nothing on them is flagged. Raïs and Bentalha come only when the harvest has them as places and not as events.
11. Choose the slugs once, by section 4 of the information architecture. Run the import a second time, then the checks, the build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No place of Western Sahara, of Morocco or of another neighbour becomes a place of Algeria. A point near a border is decided by the statement of the source, never by the outline alone.
- French names of towns (Philippeville, Bône, Orléansville) are names of their time: `type` “variant”, never the title.
- No name is written from memory, in any script.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the plan is more than 15% away from the number that you set in `expect.records` after the first plan;
- a place has two provinces by two sources, and both state a unit.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py table ingest/reports/places-by-hand.md 100` | 100 rows or more, 0 open |
| `python3 -I docs/work-orders/proof.py units record` | every province has a record, and every pair of `ingest/maps.json` leads to one |
| `grep -h '"by":"ingest/places"' data/place/*.jsonl` piped to `grep -vc '"in_area"'`, and to `wc -l` | the first is at most 2% of the second; each such place is listed in `ingest/reports/places.md` |
| `node .engine/bin/museum.ts ingest --on <today>` a second time, then `git status --short` | no new change |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: records by kind and by land; how many places have a name in ar, fr, kab, zgh, la and grc.
