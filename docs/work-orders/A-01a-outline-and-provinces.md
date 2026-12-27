# A-01a · The outline of the country and its provinces

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-01; E-09; lines for the shapes of Algeria in the harvest (asked by A-01) |
| May run beside | A-08; both write `ingest/order.json` only when they import, and this order imports the step `base` alone |
| Model | Sonnet |
| Size | 69 provinces, counted by the article “Provinces of Algeria” of the English Wikipedia (revision 1391916681); one outline |
| Second reader | yes: the table of provinces and lands, every row against its source |

## Goal

The museum knows where the country ends for its own sums, which provinces it has today, and in which of the seven lands each lies. Every later import asks these three things, so this order comes before all of them.

## Read

- The engine's `contracts/maps.md`, sections 2.4, 6 and 9: shapes, files and settings; `contracts/places.md`, sections 3.3 and 8; `contracts/im.md`, section 1: who reads the outline.
- `docs/engineering/01-concept.md`, section 5; `docs/engineering/05-editorial-frames.md`, the row on the border war of 1963.
- “Read the state first” and “The seven lands” of this folder's README.

## Inputs

- Harvest, by rule: shapes of Algeria from `geoboundaries` or Natural Earth. **If a line has a licence that the engine's `classOfLine` opens, use the finest such file with provinces; if only a country outline is open, use that and leave the shapes of the provinces for A-80; if none is open, this order waits.**
- The slice's `schema/areas.json` (seven rows, `units` empty) and `schema/admin.json` (`units` with the one row `tiaret`; `unit_key` “unit”).
- Example of a unit: `{"unit":"tiaret","kind":"province","name":"Tiaret Province","item":"<the Q number of the item of the province, read in it>"}`. `item` ties the key to its item (engine point AD).
- Files that this order writes: `ingest/maps.json`; `schema/geo/units-1.json`; `units` of `schema/admin.json` and of `schema/areas.json`; `docs/work-orders/proof/A-01a-provinces.md`; the area records by the step `base`.

## Steps

1. Branch `wo/A-01a-outline-and-provinces` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. Read the state of the harvest. When the shapes are there, write `ingest/maps.json` with `frame` as in `museum.json`, `zooms` [4,12], `detail_tiles` 6000, `units` with the file of shapes, and the other keys at their defaults: `pairs` {}, `overlays` [], `notes` [], `no_points` []. A-60 fills the rest.
3. Build the shapes with the tools of E-09, `node .engine/tools/maps/inputs.ts --work "$MUSEUM_WORK"` and `uv run .engine/tools/maps/build-geo.py` with the options that its own `--help` names. The result is `schema/geo/units-1.json`, under the name that the contract gives, with source, licence, credit and year at its head.
4. **The outline is for sums, never for a line on a page.** It says whether a point lies in the country. No template draws it: the maps of this museum draw no border (decision E30 of the engine).
5. **The list of provinces.** Take it from the text of the law: Law no. 26-06 of 4 April 2026, Official Journal of Algeria no. 25 of 5 April 2026, which amends Law no. 84-09 (69 provinces, 1,541 communes; announced on 16 November 2025). If it is not in the harvest, from the harvested items of Q240601 and the article “Provinces of Algeria”, revision 1391916681, which counts 69: 48 since 1984, 10 more since December 2019 and 11 more, announced in November 2025 and made by the law of April 2026 (Aflou, Barika, Ksar Chellala, Messaad, Aïn Oussera, Boussaâda, El Abiodh Sidi Cheikh, El Kantara, Bir El Ater, Ksar El Boukhari, El Aricha). Shapes older than April 2026 have fewer: a new province without a shape stands in the list all the same, and its row says so.
6. Write one row for each into `units` of `schema/admin.json`: `unit` is the name in small Latin letters with hyphens and without accents, `kind` “province”, `name` “<Name> Province”, `item` the Q number of the province, read in its own item; a province whose item was not read stands without `item`, and A-02 adds it. The row `tiaret` stays and gets its `item`.
7. **Province to land.** Write the table `docs/work-orders/proof/A-01a-provinces.md`: province, chief town with its Q number, the land, the rule of “The seven lands” of the README that decides, the source, and last the reader's answer. Then put each `unit` into `units` of exactly one row of `schema/areas.json`. The nearest unit wins: a district that lies in another land than its province goes into that land's `units` by its Q number, with a row in the same table.
8. The second reader checks every row. Repair, run the step `base`, then the checks and the build.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A province lies in one land in this museum, also where its ground reaches over two. The page of the land says so in words; a province is split only by naming one of its districts under another land.
- No sentence of this order calls a land the centre, an edge or the south “empty”.
- Shapes under ODbL or CC BY-SA stand in a file of their own.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the law and the other source name different provinces: both lists into the question, and the law's list is used;
- a province fits two lands by the rules of the README: propose one, and go on with the others.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py units` | every province stands in exactly one land; 69 provinces, or the number of the law with its source; no land without a province |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-01a-provinces.md 58` | one row for each province, 0 open |
| `ls -l schema/geo/units-1.json` | there, and below 900,000 bytes |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: the source, the licence and the year of the shapes; the provinces that have no shape yet.
