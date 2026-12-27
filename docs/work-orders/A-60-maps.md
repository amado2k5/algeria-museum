# A-60 · The moving map

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-02; A-07; E-09; E-15; the pull request `design-repairs` of this museum, which brings `site/map-styles.json`; lines for the terrain, the ground cover and the waters in the harvest |
| May run beside | every order of groups A and B after A-07; it changes no record |
| Model | Sonnet; the reader Opus |
| Size | frame `[-9, 18.5, 12.5, 37.8]` of `museum.json`, two archives (light and dark). By the engine's way of counting: 5,057 tiles in zooms 4 to 10, 6,914 with the edge, and 72,119 for the whole of zooms 11 and 12, of which only the ground around places is built; the report of the builder has the true number |
| Second reader | yes: zooms 6, 9 and 12 in both themes at four places, 24 looks; then the page by keyboard alone, with a screen reader, with two fingers, without scripts and without the archives |

## Goal

The page `/map/` shows the land with its mountains, chotts, wadis and its firm coast, and every place with a sure position on it. It draws no border and says so in words, and without scripts it is complete.

## Read

- The engine's `contracts/maps.md`: sections 3.2 (the credits, word for word), 4.1, 6a, 6b and 9. The element, the index and the points are the engine's; this order gives the page, the lists, the cut, the words and the colours.
- `docs/engineering/03-information-architecture.md`, section 2.32: the blocks, the three states and their exact words; `docs/engineering/04-design-system.md`, sections 1, 3, 6 and 12; `docs/engineering/05-editorial-frames.md`, the row on the border war.
- The engine's `docs/runbook.md`, steps 4 and 5, “The media release is public” and “R2 writes are shared”: to know what the founder does, not to do it.

## Inputs

- By rule: `copernicus-dem`, `esa-worldcover`, `openstreetmap`, `natural-earth`. **If one has no line, this order waits and sends the request; no layer is built without its credit.**
- `ingest/maps.json` with `frame`, `units` and `pairs`, written by A-01a and A-02: this order changes `osm`, `overlays`, `notes` and `no_points` alone.
- `site/map-styles.json`: the colours of this map (decision E30: white north, tan desert, the coast as a firm line). It comes with the pull request `design-repairs`; read it on `main`. If it is not there, this order waits for that pull request. It is not changed.
- `site/templates/still.ts`: the still drawing of the slice. **This museum keeps it as its still map, so `build-locator.py` is not run.** Its open ring for a rough position stays in the still map alone.
- `map.known` of `museum.json` holds the two pairs that the check `positions` reads (Tahert and Sedrata). It stays.
- **Example** of a point as the engine writes it: `[35.3356,1.2272,"place/tahert","Tahert","high-plateaux",1,90,"تاهرت","ar"]`: latitude, longitude, address, name, group, step, rank, the name in its own script or null, its language or null.
- **Files that this order writes:** `ingest/maps.json`; `derived/tiles/tiles.json`; `schema/geo/water.json`; `site/templates/map.ts` with `mapPage`; its import in `site/museum.ts`; `site/templates/tools.ts` and `site/scripts/map.js`, out of which the old map goes; `site/templates/record.ts` (the link from a place to the map); `site/scripts/map-address.js`; the sheet in `site/styles/` with the four properties of `.map-part`; the lines `map.…` of `site/strings/en.json`; `site/check-pages.json`; `site/promises.json`; `docs/work-orders/proof/A-60-looks.md`.

## Steps

1. Branch `wo/A-60-maps` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. In `ingest/maps.json`: `osm` as `{"path","sha256","planet"}`, the extract with its hash and the day of its data; `overlays` []; `notes` with the sentence of step 4 as the first; `no_points` ["kind:province","kind:district"], because the point of a province would lie on its chief town. Places with a rough, a doubtful or a snapped position get no point by the engine itself. Everything else stays.
3. **No border is drawn,** in the tiles, in the still map or as an overlay, and no shape of OpenStreetMap ever becomes an overlay. No colour tells one state's ground from another's. The seven lands are shown by their names and their points, never by an outline.
4. **The sentence under the map,** as text that is always seen, and never in the picture: “This map draws no border. Western Sahara, which the United Nations lists as a territory without self-government, lies to the south-west of Algeria.” It is the first of `notes`: with archives and without this sentence the build stops. The words on Western Sahara are those of the frames. Should an overlay ever be allowed here: `frame` has one exact form, and the tools stop at any other: `05-editorial-frames.md, section 2`, and behind it, when one row is meant, a comma and the first cell of that row, letter for letter.

4a. **The notes on printed maps,** `schema/map-notes.json` (contract, section 7b). A scan of a printed map that shows land with a disputed border, or whose date is doubtful, waits in the import until this file has a note for it. The note then stands before the credit of the map on every page. An engine without `schema/disputed-borders.json` does not know the file: stop and tell. The file is `{ "notes": [ … ] }`, and its rows are:

   - **a disputed land,** `{ "land": "<id>", "note": "…" }`: one or two sentences in the words of its row in section 2 of `docs/engineering/05-editorial-frames.md`, without a verdict and without a word that the row does not carry:

     | `land` | The row of the frames | Scans that show it |
     |---|---|---|
     | `western-sahara` | “The border war with Morocco in 1963; the expulsions of 1975; the camps at Tindouf and Western Sahara” | 0 |

   - **a doubtful date,** `{ "map": "<local_path of its line>", "note": "…" }`, for each such map that a page or a list of the museum uses: the date that is printed on the map itself, or the one in the record of its holder, and the note says which of the two. Open the map or the record; nobody guesses a year. When both are silent, the note says that. A row for a map takes the place of the notes on lands: when the map also shows a land of the table, the note says both.

   On 27 December 2026 the harvest has no such scan; the note stands ready for the maps that come later. A map without its note stays out, and the hand-back says how many. The import reads the file by itself.

5. **One known pair for each land,** before a tile is built: it proves that no source has its columns exchanged.

   | Land | The pair |
   |---|---|
   | The coast and the Tell | Algiers Q3561 north of Médéa Q1982137 |
   | Kabylia | Tizi Ouzou Q277201 north of Bouïra Q722522 |
   | The Aurès and the east | Annaba Q45942 east of Sétif Q244004 |
   | The west | Oran Q131818 north of Tlemcen Q185134 |
   | The High Plateaux | Djelfa Q2794758 east of Tiaret Q565568 |
   | The northern oases | Touggourt Q852515 north of Ouargla Q852469 |
   | The deep Sahara | Djanet Q1014380 east of Tamanrasset Q205792 |

6. **Build, one command after the other,** and read the output of each before the next. The folder of the archives is `/Volumes/country-build/work/maps/algeria/tiles/`; their names are `light-<yyyymmdd>.pmtiles` and `dark-<yyyymmdd>.pmtiles`, and a name never means other bytes:

   ```sh
   export TILES=/Volumes/country-build/work/maps/algeria/tiles
   mkdir -p "$TILES"
   node .engine/tools/maps/inputs.ts --work "$MUSEUM_WORK"
   uv run .engine/tools/maps/build-basemap.py --work "$MUSEUM_WORK" --out "$TILES"
   uv run .engine/tools/maps/build-geo.py --work "$MUSEUM_WORK"
   node .engine/tools/maps/tile-list.mjs --from "$TILES" --out derived/tiles/tiles.json
   ```

   A flag that the tool's own `--help` names otherwise is written as the tool has it, and the pull request says so. `$MUSEUM_WORK/report.json` has the tiles and bytes by zoom, the credit line and the writes of an upload: compare them with “R2 writes are shared” of the runbook.
7. **The page.** `mapPage` in `site/templates/map.ts` calls `mapPart(ctx, { still, lists, groups, cut, address: 'map-address.js' })` of `site/kit/atlas.ts` and lays what comes back into the page: `part` into `<main>`, `scripts` at the end of `<body>`, `styles` into the `styles` of `head()`. The engine writes `/map/index.json`, `/map/first.json` and the files of points; this museum writes none of them.

   | Option | Here |
   |---|---|
   | `still` | the drawing of `site/templates/still.ts` with its own text |
   | `lists` | the seven lands with all their places as links, whole; a place with a rough position stands here with “about here” |
   | `groups` | the seven lands with their slugs, in their fixed order |
   | `cut` | a record under a land: `file` and `group` the slug of the land; `step` the importance of the record, 1 to 3; `rank` 0 to 99, higher with more sources in `src`. A record without a land: `null` |

   A file above 100,000 bytes stops the build: cut that land by step, `<slug>-2` and `<slug>-3`; and when `first.json` is too big, give step 1 to fewer places. `index` and `first` are no names for a file.
8. **The address of a view** is `#<zoom>/<lat>/<lon>`, or `#<land>`. `site/scripts/map-address.js` exports `readAddress(hash, index)`: the slug of a land gives `{ group }`, everything else `null`. **Nothing stands behind `?`:** it would reach the server. In `site/templates/record.ts` the link from a place to the map becomes `/map/#11/<lat>/<lon>`, with four decimals, and stands only on a page whose position is exact.
9. **The words** in `site/strings/en.json`, in the voice of this museum and with the three states of section 2.32: `map.label`, `map.wait`, `map.off` (“The map did not load. The lands below lead to every place.”), `map.part-off`, `map.count`, `map.count-most`, `map.none`, `map.groups`, `map.lines`, `map.list`, `map.to-list`, `map.close`, `map.credit`, `map.in`, `map.out`, `map.north`, `map.south`, `map.west`, `map.east`, `map.whole`. Lines of the old map that no template reads any more go out, `map.silent.text` among them. **The look:** the sheet gives `.map-part` the properties `--map-text`, `--map-face`, `--map-size` (12 pixels or more) and `--map-room`.
10. **The old map goes out:** `site/scripts/map.js`, the old `mapPage` in `site/templates/tools.ts`, and the file `/search/map.json` with the code that writes it.
11. **`site/check-pages.json`:** `families` keeps `"map": "/map/"`. In `scripted` the row with `/map/?at=` goes out, and this one comes: `{ "fills": "map", "page": "/map/#11/<lat>/<lon of Algiers>", "service": "map", "ready": "#map-part[data-answered]", "region": "#map-part", "empty": "/map/#11/<lat>/<lon of a point in the frame without a place>" }`.
12. **`site/promises.json`,** in the same pull request as `derived/tiles/tiles.json`: `atlas` from `false` to `{ "page": "/map/", "index": "/map/index.json" }`; `/search/map.json` out of `search`; and in `about` the words that the museum has no atlas of tiles go out. The check `map` fails when only one of `tiles.json` and `atlas` is there.
13. Look at `/map/` at 390, 768 and 1440 pixels, in both themes, with and without scripts: 12 rows in `docs/work-orders/proof/A-60-looks.md`.
14. **The second reader** looks at zooms 6, 9 and 12 in both themes at four places: Algiers and its bay (the coast), the Djurdjura (a mountain), Ghardaïa (a town), Tindouf (a painful and disputed neighbourhood): 24 rows in the same file. Right is: no line of a border, no name inside the picture, no seam between two tiles. Then five rows more: the page by keyboard alone; with a screen reader; with two fingers on a phone or its simulator; without scripts; and with the archives taken away, where the still map stays and the page says `map.off`.
15. **The archives are not in git, and nobody but the founder uploads.** `node .engine/tools/maps/release-tiles.mjs --from "$TILES"` compares the files with the list and prints the founder's commands; it uploads nothing. Its output goes into the pull request with the names, sizes and hashes. The founder attaches the two files to the release `media-packs`, which makes them public at once, and starts Media; after that anybody may run `release-tiles.mjs --check`, which only reads.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No map is drawn by hand, from memory or from an image. No layer is used whose licence the engine does not open. Nothing is asked of another host by the page.
- No base, camp, prison, closed place or test ground gets a point beyond the point of its place record. No berm or military line is drawn or named. No open ring stands on the moving map. A record under a frame has its point and its title, with no picture.
- Old maps are objects, not layers. The licences page links `/assets/vendor/licences.txt`.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the tiles are above the budget: lower `detail_tiles`, and if that does not suffice, ask;
- the land shows a line of a border by itself: stop, and name the layer;
- the contract on the engine's `main` says it otherwise than this order: the contract holds, and the pull request names the difference.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py lies A-60` | seven pairs, all right |
| `node -e 'import("./.engine/tools/ingest/lib/map-notes.ts").then((m) => console.log(m.mapRules().notes.length))'` | 1 or more: the notes on printed maps are read, and no row has a fault |
| `ls -l derived/tiles/tiles.json schema/geo/water.json`, and `git status --short` piped to `grep -c pmtiles` | both there; and 0 |
| `find dist/map -name '*.json' -size +100000c`, and `ls dist/map/index.json dist/map/first.json`, after the build | the first prints nothing; the second both files |
| `test -e dist/search/map.json && echo there`, and `grep -rc 'map/?' site/templates site/check-pages.json` piped to `grep -vc ':0$'` | nothing; and 0 |
| the value `credit` of `derived/tiles/tiles.json`, by `grep -cF` in `dist/map/index.html` | 1 or more |
| `grep -c 'which the United Nations lists as a territory without self-government' dist/map/index.html` | 1 or more |
| `node .engine/tools/deploy/smoke.mjs --files-only`, after the build | names no file that is missing |
| `node .engine/tools/maps/release-tiles.mjs --from /Volumes/country-build/work/maps/algeria/tiles` | both files agree with the list; the commands for the founder are printed |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-60-looks.md 41` | 0 open: 12 looks of the builder, 29 of the second reader |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built`, `npm run check:browser` | all pass, the checks `map` and `map-styles` among them |

## Hand back

“Hand back, in every order” of this folder's README. Also: tiles and bytes by zoom; how many places have no point, by reason and as numbers; the names, sizes and hashes of the two archives, and the output of `release-tiles.mjs`.
