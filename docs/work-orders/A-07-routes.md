# A-07 · Roads across the Sahara and along the coast

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-02; E-12 |
| May run beside | A-03 to A-06 and A-08; all write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet |
| Size | 10 roads by hand; the Roman roads of Itiner-e are counted when the harvest has its lines |
| Second reader | no |

## Goal

A visitor can follow a road stop by stop: the well, the oasis, the port. Each stop has a source that names it on this road. The roads of the central Sahara have their home in this museum.

## Read

- The engine's `contracts/routes.md`, sections 3.4, 6 and 9.
- `docs/engineering/03-information-architecture.md`, section 2.15; `docs/engineering/02-journeys.md`, section 5; “Records by hand” and “The shared subjects” of this folder's README.

## Inputs

- Record class: `route`. The slice has no example: see the engine's `fixture/data/route/test-00.jsonl`: `"stops":[{"id":"place/test-town-alpha","s":0},{"t":"Test Milestone","geo":[5,5.2],"s":0}]`.
- Harvest: `itiner-e` when it has a line (CC BY 4.0). **If it has, its main roads in the outline come by the importer; if not, the two Roman roads are written by hand from the books, and A-80 looks again.**
- Files that this order writes: `ingest/routes.json`; `ingest/selected/routes.json`; two steps in `ingest/order.json`; `ingest/own-manifest.jsonl`; `site/promises.json` and `site/check-pages.json` (the family `route`); `site/addresses.lock`.

## Steps

1. Branch `wo/A-07-routes` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. Write `ingest/routes.json`: `{"v":1,"near_km":2,"gap_km":2,"min_stops":2,"to":{}}`.
3. Write these records into `ingest/selected/routes.json`. The stops of the fourth column are where to look first: a stop stands on the page only when the named source has it on this road, in the source's order, with its `s`.

   | `id` | `kind` | `label` | `desc` | Stops to look for | Sources | `tie` |
   |---|---|---|---|---|---|---|
   | `route/central-sahara-roads` | caravan-route | Roads across the central Sahara | The roads of caravans between the oases of the northern Sahara and the lands beyond it. | Ouargla, In Salah, Tamanrasset, In Guezzam; and the arm by Ghadames, Illizi and Djanet | Duveyrier 1864, `lestouaregdunor00duvegoog`; Barth 1857, `Travelsdiscoverv118Bart`; the article “Trans-Saharan trade” Q465279 | “The roads cross the Sahara of this land.” |
   | `route/touat-road` | caravan-route | The road of the Touat | The road along the oases of the Saoura, the Gourara and the Touat. | Béni Abbès, Timimoun, Adrar, Reggane | Martin 1908, `lesoasissaharien00mart`; Leo Africanus, `historydescripti93leoa` | “The road runs through the oases of the Touat.” |
   | `route/tlemcen-to-the-touat` | caravan-route | From Tlemcen to the Touat | The road by which the merchants of Tlemcen traded with the Sahara. | Tlemcen, Aïn Séfra, Béni Abbès, Adrar | Yahya Ibn Khaldun, `histoiredesbeni00goog`; Leo Africanus, `historydescripti93leoa` | “The road began at Tlemcen.” |
   | `route/tahert-to-ouargla` | caravan-route | From Tahert to Ouargla | The road of the Ibadis between their two cities. | Tahert, Laghouat, Ghardaïa, Ouargla, Sedrata | al-Bakri, `fr103andalus05`; Abu Zakariyya, `chronique-d-abou-zakaria` | “The road ran from Tahert to Ouargla.” |
   | `route/roman-coast-road` | roman-road | The Roman road along the coast | The road that joined the ports of Mauretania. | Caesarea (Cherchell), Tipasa, Icosium (Algiers), Saldae (Béjaïa), Hippo Regius (Annaba) | the lines of Itiner-e; Shaw 1738, `travelsorobserva00shaw` | “The road joined the ports of this coast.” |
   | `route/theveste-to-lambaesis` | roman-road | From Theveste to Lambaesis | The road of the Third Legion along the north of the Aurès. | Theveste (Tébessa), Mascula (Khenchela), Thamugadi (Timgad), Lambaesis | the lines of Itiner-e; Ballu 1894, `tebessalambeseti00balliala` | “The road ran along the north of the Aurès.” |
   | `route/abd-al-mumin-to-bejaia` | road | Abd al-Mu'min's road to Béjaïa | The way of the Almohad army of 1152, as Ibn Khaldun tells it. | Tlemcen, Algiers, Béjaïa | Ibn Khaldun, volume 2, `bub_gb_3dYOAAAAQAAJ` | “The army went from Tlemcen to Béjaïa.” |
   | `route/barth-in-the-central-sahara` | road | Heinrich Barth in the central Sahara | The way of a traveller of 1850 through the Tassili n'Ajjer. | the stops that Barth names between Ghat and the Aïr on today's Algerian ground | Barth 1857, `Travelsdiscoverv118Bart` | “Barth crossed the south-east of this land in 1850.” |
   | `route/railway-algiers-to-oran` | railway | The railway from Algiers to Oran | The first long railway of the country, built in the 19th century. | Algiers, Blida, Chlef, Relizane, Oran | the list of the railways of Algeria, Q17633646, and the article that it leads to | “The railway joins Algiers and Oran.” |
   | `route/trans-sahara-highway` | road | The Trans-Sahara Highway | The road from Algiers to Lagos, planned in the 1960s. | Algiers, Ghardaïa, El Goléa, In Salah, Tamanrasset, In Guezzam | the article “Trans-Sahara Highway”, Q1449946 | “The road crosses this land from north to south.” |

4. The pages of the books are read one by one, as “A book that is queued” says. A road with fewer than three stops that a source names waits: name it in the pull request. `route/central-sahara-roads` must stand: the registry asks for it.
5. A line on the map is drawn only where a source has the line. Else the stops are points.
6. Add the importer `routes` and the list `routes`, both of the stage `routes`, behind the last step of an earlier stage and before `library`. Import, check, build, `addresses:lock`.
7. **The new family.** `families` of `site/promises.json` gets `"route": "/route/"` and, because the slice has such a page and does not name it, `"state": "/state/"`; `families` of `site/check-pages.json` gets one built page, `"route": "/route/central-sahara-roads/"`; its `about` no longer says that the family has no page.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No name, no road and no distance comes from al-Thurayya.
- The page of the roads says in one sentence that enslaved people were marched along them, and leads to `topic/slave-trade-across-the-sahara` once that page is read (A-50f).
- No camp, base or crossing of today's borders is a stop. No route of migrants of today is drawn.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a stop lies in Western Sahara or across a disputed line: give it as a named point, and ask before a line is drawn.

## Done when

| Command | Result |
|---|---|
| `node .engine/tools/deploy/smoke.mjs --files-only`, after the build | names no file that is missing |
| `python3 -I docs/work-orders/proof.py road ingest/selected/routes.json` | each road has three stops or more, each stop its `s` |
| `for r in central-sahara-roads touat-road tlemcen-to-the-touat tahert-to-ouargla roman-coast-road theveste-to-lambaesis abd-al-mumin-to-bejaia barth-in-the-central-sahara railway-algiers-to-oran trans-sahara-highway; do if ! test -f dist/route/$r/index.html; then echo $r; fi; done`, after the build | prints only roads that wait for a book, each named in the pull request, and never `central-sahara-roads` |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table of the roads: stops, stops with a record, sources.
