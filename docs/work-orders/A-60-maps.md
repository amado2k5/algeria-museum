# A-60 · The moving map

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-02; A-07; E-09; E-15; lines for the terrain, the ground cover and the waters in the harvest |
| May run beside | every order of groups A and B after A-07; it changes no record |
| Model | Sonnet; the reader Opus |
| Size | frame `[-9, 18.5, 12.5, 37.8]` of `museum.json`, zooms 4 to 12, two archives (light and dark); 7 files of points, one for each land; the number of tiles comes from the report of the builder. The harvest has no line for Algeria yet |
| Second reader | yes: zooms 6, 9 and 12 in both themes at four places, 24 looks |

## Goal

The page `/map/` shows the land with its mountains, chotts, wadis and its firm coast, and every place with a sure position on it. It draws no border and says so in words, and without scripts it is complete.

## Read

- `docs/engineering/03-information-architecture.md`, section 2.32: the blocks, the three states and their exact words; `docs/engineering/04-design-system.md`, sections 1, 3 and 6; `docs/engineering/05-editorial-frames.md`, the row on the border war.
- The engine's `contracts/maps.md`, whole: section 3.2 has the credits, word for word, section 9 the settings. The order E-15 of the engine: the element `site/kit/atlas.ts`, the script `atlas.js`, the index and the points.
- The engine's `docs/runbook.md`: “The media release is public” and “R2 writes are shared”.

## Inputs

- By rule: `copernicus-dem`, `esa-worldcover`, `openstreetmap`, `natural-earth`. **If one has no line, this order waits and sends the request; no layer is built without its credit.**
- `ingest/maps.json` with `frame`, `units` and `pairs`, written by A-01a and A-02: this order changes `osm`, `notes` and `no_points` alone.
- `site/map-styles.json`: the colours of this map, decided by the engine (decision E30: white north, tan desert, the coast as a firm line). The lead lays it there. It is not changed; if it is missing, stop and tell.
- `site/templates/still.ts`: the still drawing of the slice, points on the degrees of the map. **This museum keeps it as its still map, so `build-locator.py` is not run.**
- `map.known` of `museum.json` holds the two pairs that the check `positions` reads (Tahert and Sedrata). It stays.
- **Example** of a point: `[35.3356,1.2272,"place/tahert","Tahert","high-plateaux",1,90,"تاهرت","ar"]`: latitude, longitude, id, name, group, step 1 to 3, rank 0 to 99, the name in its own script or null, its language or null. Step and rank here show the form: they are counted.
- **Files that this order writes:** `ingest/maps.json`; `derived/tiles/tiles.json`; `schema/geo/water.json`; `site/templates/map.ts` with `mapPage` and `pointFiles`, the function that cuts the points into files; the import of `mapPage` in `site/museum.ts`; `site/templates/tools.ts` and `site/scripts/map.js`, out of which the old map goes; the lines `map.…` of `site/strings/en.json`; `docs/work-orders/proof/A-60-looks.md`.

## Steps

1. Branch `wo/A-60-maps` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. In `ingest/maps.json`: `osm` the path of the extract with its hash and date; `overlays` []; `notes` the one sentence of step 3; `no_points` ["doubtful-position"]. Everything else stays.
3. **No border is drawn,** in the tiles, in the still map or as an overlay. No colour tells one state's ground from another's. The seven lands are shown by their names and their points, never by an outline.
4. **The sentence under the map,** as text that is always seen, and never in the picture: “This map draws no border. Western Sahara, which the United Nations lists as a territory without self-government, lies to the south-west of Algeria.” It takes the place of `map.silent.text` in `site/strings/en.json`. The words on Western Sahara are those of the frames.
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

6. **Build, one command after the other,** and read the output of each before the next:

   ```sh
   node .engine/tools/maps/inputs.ts --work "$MUSEUM_WORK"
   uv run .engine/tools/maps/build-basemap.py --work "$MUSEUM_WORK" --out "$MUSEUM_WORK/tiles"
   uv run .engine/tools/maps/build-geo.py --work "$MUSEUM_WORK"
   node .engine/tools/maps/tile-list.mjs --from "$MUSEUM_WORK/tiles" --out derived/tiles/tiles.json
   ```

   A flag that the tool's own `--help` names otherwise is written as the tool has it, and the pull request says so. `$MUSEUM_WORK/report.json` has the tiles and bytes by zoom, the credit line and the writes of an upload: compare them with “R2 writes are shared” of the runbook.
7. **The points.** `pointFiles(store)` in `site/templates/map.ts` cuts them by land: `/map/points-<land>.json`, seven files, each with the places and monuments of its land that have a sure position. `group` is the slug of the land; the step is the importance of the record (1 to 3); the rank falls with the number of sources. A file above 100 KB is cut again by step: `/map/points-<land>-2.json`, `-3`. `/map/index.json` names the frame, the two archives, the first file (the land with the most points), all files with box and group, the groups in the fixed order of the lands, the notes and the credits.
8. **The page.** `mapPage` in `site/templates/map.ts` prints the blocks of section 2.32 in their order: the still map and the lists stand first in the HTML, and the engine's element lays the moving map over the still one only when tiles, index and points are there. The words of the three states are those of section 2.32. The sentence of step 3 and the whole credit line stand under the map in both themes. A record under a frame has its point and its title, with no picture. The old `site/scripts/map.js`, `search/map.json` and the old `mapPage` go out.
9. Look at `/map/` at 390, 768 and 1440 pixels, in both themes, with and without scripts: 12 rows in `docs/work-orders/proof/A-60-looks.md`. Once more with the archive taken away: the page says “The map did not load. The lands below lead to every place.”
10. **The second reader** looks at zooms 6, 9 and 12 in both themes at four places: Algiers and its bay (the coast), the Djurdjura (a mountain), Ghardaïa (a town), Tindouf (a painful and disputed neighbourhood): 24 rows in the same file. Right is: no line of a border, no name inside the picture, no seam between two tiles.
11. **The archives are not in git.** They stay in `$MUSEUM_WORK/tiles/`, which is `/Volumes/country-build/work/a-60/algeria/tiles/`. The pull request gives their names, sizes and hashes, and the founder's step: “Put the two files `.pmtiles` of this folder into the release `media-packs` of the museum, as the runbook says for the packs of pictures.” No builder uploads.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No map is drawn by hand, from memory or from an image. No layer is used whose licence the engine does not open. Nothing is asked of another host by the page.
- No base, camp, prison, closed place or test ground gets a point beyond the point of its place record. No berm or military line is drawn or named.
- Old maps are objects, not layers.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the tiles are above the budget: lower `detail_tiles`, and if that does not suffice, ask;
- the land shows a line of a border by itself: stop, and name the layer.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py lies A-60` | seven pairs, all right |
| `ls -l derived/tiles/tiles.json schema/geo/water.json`, and `git status --short` piped to `grep -c pmtiles` | both there; and 0 |
| `ls -l dist/map/points-*.json dist/map/index.json`, after the build | seven files of points or more, none above 100,000 bytes, and the index |
| the line `credit` of `$MUSEUM_WORK/report.json`, by `grep -cF` in `dist/map/index.html` | 1 or more |
| `grep -c 'which the United Nations lists as a territory without self-government' dist/map/index.html` | 1 or more |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-60-looks.md 36` | 0 open: 12 looks of the builder, 24 of the second reader |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built`, `npm run check:browser` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: tiles and bytes by zoom; the names, sizes and hashes of the two archives, their folder, and the founder's step.
