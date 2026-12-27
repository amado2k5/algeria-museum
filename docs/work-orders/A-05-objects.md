# A-05 · Objects abroad and at home

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-04; E-13; lines of at least one holder in the harvest |
| May run beside | A-08; both write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet |
| Size | not measured: the harvest has no line for Algeria. The order runs for the holders that have lines on the day; the others come with A-80 |
| Second reader | yes: 100 objects, their place and their provenance against the holder's record |

## Goal

The things of this land that stand in open collections abroad have their page, filed under the place that they come from. Each page says who keeps the thing and how it came there, in the holder's words. The comb of holders shows the shares.

## Read

- The engine's `contracts/objects.md`, whole: sections 4 (where an object comes from), 5, 8 and 11.
- `docs/engineering/03-information-architecture.md`, sections 2.6, 2.7, 2.16 and 2.17; `docs/engineering/05-editorial-frames.md`, the rows on objects in French museums, the cannon and the skulls.

## Inputs

- Manifest sources, by rule: `met`, `walters`, `cleveland`, `aic`, `mia`, `nga`, `smithsonian`, `wellcome`, `rijksmuseum`, `berlin-muenzkabinett`. **A holder with lines is switched on; a holder without lines stays out of `holders` and is listed under “Not here yet”.** `princeton` stays off until its terms are clear; `penn-museum` stays off.
- Record classes: `object`, `media`. Example: `object/bronze-coin-struck-at-tahert`, `object/niche-from-sedrata` in `ingest/selected/first.json`, with `found_at` or `minted_at` and `held_by`.
- Files that this order writes: `ingest/objects.json`; one step `objects` in `ingest/order.json`; `docs/work-orders/proof/A-05-reader.md`.

## Steps

1. Branch `wo/A-05-objects` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. `ingest/objects.json`: `v` 1; `holders` by the rule above, in the order of the contract; `units` ["nmah","chndm","saam","fsg"]; `coins_per_mint_and_period` 12.
3. `home`: "algeria*", "algiers", "alger", "constantine", "oran", "tlemcen", "kabyl*", "aures", "aurès", "mzab", "m'zab", "ghardaia", "biskra", "tebessa", "theveste", "timgad", "thamugadi", "lambaesis", "djemila", "cuicul", "tipasa", "caesarea mauretaniae", "cherchell", "hippo regius", "bone, algeria", "cirta", "hoggar", "ahaggar", "tassili*", "bougie", "bejaia", "tahert". `elsewhere`: "morocc*", "tunis*", "libya*", "egypt*", "mali", "niger", "mauritania", "spain", "sicily", "syria*", "turkey". `not_the_country`: ["constantine the great","constantine i","oran, missouri","caesarea, cappadocia","caesarea, palestine","caesarea maritima"].
4. “North Africa”, “Maghreb”, “Barbary”, “Berber”, “Tuareg”, “Numidia” and “Mauretania” alone are no place in Algeria: such rows are counted and not imported. A coin of Numidia or Mauretania is imported when the holder names the mint or the king; it then gets `under_state` and its age, and `minted_at` only for a named mint.
5. `places`: rows `{"word","name","id","line"}` for the places of `home`, `id` and label read in the harvested items: Algiers Q3561, Constantine Q187346, Oran Q131818, Tlemcen Q185134, Biskra Q312759, Tébessa Q984575, Timgad Q459629, Lambaesis Q1309744, Djémila Q457362, Tipaza Q214843, Cherchell Q1617666, Hippo Regius Q858024, Cirta Q1093156, Béjaïa Q59975, Ghardaïa Q622841. `line` is the path of the part file in which the item stands. **The country itself has a row too:** `{ "word": "algeria", "name": "Algeria", "id": "Q262", "line": "wikidata/entities/part-00000.jsonl.gz" }` (read there on 27 December 2026). Without it a thing of which the holder says only “Algeria” has no edge to a place.
6. **One step for all holders**, after `shared` in `ingest/order.json`: `{"name": "objects", "run": "objects", "stage": "objects"}`. It runs them in the order of `holders`; a step for each holder does not exist. The slice's `first-records` stays the first of the stage `objects`. Then follow the eleven steps of the engine's `contracts/objects.md`, section 12.1, in their order: plan, compare with the counts, import, the looks at the pictures, and the import again until it ends with exit 0. If the pinned engine has no section 12.1, its version is too old: stop and ask.
7. Look whether an object of the slice comes twice: `object/bronze-coin-struck-at-tahert`, `object/niche-from-sedrata`, `object/wall-panel-from-sedrata`. If it does, the slice's record goes out of `ingest/selected/first.json`, and **after the import** the row old id to new id goes into `former` of `schema/former.json`. The import finds a double by its accession number, and these three records have none: write their rows by hand.
8. Paintings by French artists of the 19th century that show Algeria are objects of their holder with `depicts` or a tie to the place, never `made_in` by their subject. Their words (“harem”, “odalisque”, “Moorish type”) stand only inside the holder's own title.
9. Read the ten objects with the longest provenance. The museum repeats the holder's words and never calls a thing a gift or a find of its own accord. Second reader, repair, then the end of “Run an import”.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No picture is copied from the Rijksmuseum or the Smithsonian. From the coin cabinet of Berlin facts are taken, and no description.
- Human remains have no record from this order: the skulls returned in 2020 belong to A-55.
- A thing taken in war carries the holder's own statement; A-55 tells the subject.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a holder's record calls a thing human remains and shows it;
- a holder states that a thing was asked back or returned: note it for A-55;
- no holder has a line on the day: this order waits.

## Done when

| Command | Result |
|---|---|
| `grep -h '"by":"ingest/objects-' data/object/*.jsonl` piped to `wc -l` | the number of the plan; named by holder in the pull request |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-05-reader.md 100` | 100 rows, or all objects when there are fewer, 0 open: object, sentence on its provenance, the holder's words, and last the answer |
| `grep -h '"by":"ingest/objects-' data/object/*.jsonl` piped to `grep -vc held_by` | 0 |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table by holder: lines, records, with a place, without a place, left out by which word.
