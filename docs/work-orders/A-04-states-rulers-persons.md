# A-04 · States, rulers, persons, events and works

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-03; E-03; the lines of `index/` |
| May run beside | A-08; both write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet |
| Size | estimated 5,000 to 25,000 records; the step stops above 80,000. Counted here: 15 states in the lists, 9 shared records by hand, 33 subjects left out for the frames |
| Second reader | yes: the join report, the dropped names, every row of the lists of steps 2 to 6, and a sample of 200 persons against their items |

## Goal

The museum knows who ruled each part of this land, who lived here, what happened and what was written, with dates and relations. A visitor can walk from a ruler to a city, a battle or a building.

## Read

- The engine's `contracts/wikidata.md`, whole; its `tools/ingest/lib/states.ts` and `tools/ingest/lib/leftout.ts`: the shapes of `schema/states.json` and `schema/caution.json`.
- `docs/engineering/05-editorial-frames.md`, sections 2 and 3: which events and persons stand under a frame or have no record.
- “The shared subjects”, “Run an import” and “Records by hand” of this folder's README.

## Inputs

- Manifest source `wikidata`, `entities`, and the lists of `index/must-not-miss/`: states, persons, events, works.
- Record classes made: `state`, `person`, `event`, `work`, `group`, `monument`, `holder`. Examples in the slice: `state/rustamids`, `person/abd-al-rahman-ibn-rustam`, `event/founding-of-tahert`, `monument/mosque-of-tahert`, `work/chronicle-of-ibn-al-saghir`, all in `ingest/selected/first.json`. The slice has no `group`: see the engine's `fixture/data/group/test-00.jsonl`.
- Files that this order writes: `schema/states.json`, `schema/rulers.json`, `schema/wikidata-types.json`, `schema/values.json`, `schema/names-guard.json`, `schema/first-rank.json`, `schema/picture-links.json`, `schema/own-voice.json`, `schema/record-fixes.json`, `ingest/wikidata.json`, `ingest/selected/shared.json`, two steps in `ingest/order.json`, `docs/work-orders/proof/A-04-must-not-miss.md`, `docs/work-orders/proof/A-04-reader.md`.
- Not to be touched: records with `own: "im"`; the 47 records of the slice.

## Steps

1. Branch `wo/A-04-states-rulers-persons` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. **`schema/states.json`.** `line`, `dynasties` and `eras` have rows `[record id, Q number, label]`; `others` has rows `[record id, Q number, label, what ties it to this land]`; `out` has rows `[Q number, label, reason]`. No year stands in the file: it comes from the item.
   - `line`, in this order: `state/numidia` Q102679 Numidia; `state/mauretania` Q309272 Mauretania; `state/regency-of-algiers` Q3045696 Regency of Algiers; `state/french-algeria` Q218272 French Algeria; `state/algeria` Q262 Algeria.
   - `dynasties`: `state/zirids` Q205718; `state/hammadids` Q588672; `state/zayyanids` Q17030701 (its label is “Kingdom of Tlemcen”). `state/rustamids` Q940123 is in the slice and gets no row.
   - `eras`: [].
   - `others`: Ancient Carthage Q2429397 (“Its ports stood on this coast.”), Mauretania Caesariensis Q734505 (“Its capital was Caesarea, today's Cherchell.”), the province of Africa Q181238 (“It held the east of this land.”), the Vandal Kingdom Q10416611 (“The Vandals took Hippo, today's Annaba.”), the Mauro-Roman Kingdom Q25080783 (“Its inscriptions stand at Altava.”), the Kingdom of Altava Q22948839 (“Altava lies near today's Tlemcen.”), the Kingdom of the Aurès Q56376888 (“It lay in the Aurès.”), the Exarchate of Africa Q246737 (“It held towns in the north-east of this land.”), the Aghlabids Q207600 (“They ruled the east of this land from Kairouan.”), the Idrisids Q431575 (“A branch of the house ruled at Tlemcen.”), the Hafsids Q752662 (“They ruled Béjaïa and Constantine.”), the Kingdom of Beni Abbas Q3446243 and the Kingdom of Kuku Q3446186 (“It lay in Kabylia.”). Read each tie in the article or the item before you write it, and write what the source says when it says it otherwise.
   - `out`: every other state of the harvest, with its reason. After the plan the importer names each state that stands in no list: put each into one. A tribe is no state: “a tribe, no state”.
3. **The shared subjects by hand,** in `ingest/selected/shared.json`, with the step `{ "name": "shared", "run": "selected", "stage": "wikidata", "list": "shared" }` directly after `wikidata`. The first eight are at home in another museum: a short record with `own`, no account here. The Roman empire is told here.

   | `id` | `kind` | `label` | `desc` | Wikidata | `own` | `tie` |
   |---|---|---|---|---|---|---|
   | `state/abbasid-caliphate` | caliphate | Abbasid Caliphate | The caliphs of Baghdad, whose governors ruled Ifriqiya from 762 to 800. | Q12536 | `own` "iraq" | “An army of the Abbasid caliphs fought the Ibadis of the Maghreb before Tahert was founded.” |
   | `state/umayyad-caliphate` | caliphate | Umayyad Caliphate | The caliphs of Damascus, whose armies and governors came to the Maghreb in the 7th and 8th centuries. | Q8575586 | `own` "syria" | “Governors of the Umayyad caliphs led the armies that came into this land.” |
   | `state/fatimid-caliphate` | caliphate | Fatimid Caliphate | The caliphs whose rule began among the Kutama of this land and later had its seat in Cairo. | Q160307 | `own` "egypt" | “The Fatimids came to power with the Kutama of the east of this land, and took Tahert in 909.” |
   | `state/almoravids` | dynasty | Almoravids | A house of rulers from the western Sahara, with its seat at Marrakesh. | Q75613 | `own` "morocco" | “The Almoravids held the coast of this land as far as beyond Algiers by 1082.” |
   | `state/almohads` | caliphate | Almohad Caliphate | The caliphs of Marrakesh who ruled the whole Maghreb in the 12th and 13th centuries. | Q199688 | `own` "morocco" | “The Almohads took Béjaïa in 1152.” |
   | `state/marinids` | dynasty | Marinids | A house of rulers with its seat at Fez. | Q582861 | `own` "morocco" | “The Marinids besieged Tlemcen and built the town of Mansoura before its walls.” |
   | `state/ottoman-empire` | empire | Ottoman Empire | The empire of the sultans of Istanbul. | Q12560 | `own` "turkey" | “The Regency of Algiers was a province of the Ottoman Empire.” |
   | `state/byzantine-empire` | empire | Byzantine Empire | The Roman empire of Constantinople. | Q12544 | `own` "turkey" | “The Byzantine empire held towns in the north of this land from 533.” |
   | `state/roman-empire` | empire | Roman Empire | The empire of Rome, which ruled the north of this land for about four centuries. | Q2277 | none | “Provinces of the Roman empire lay in the north of this land.” |
   | `topic/arabic-script` | script | Arabic script | The script in which Arabic is written, from right to left. | the number that islam.museum's record gives | `own` "im" | “Inscriptions and books of this land are written in it.” |

   Each has `src` with the item of Wikidata and the page that carries its tie; the tie's source stands in `x.s.tie`. **The page of each tie,** in the English Wikipedia, with the revision that was read on 26 December 2026; its notes lead to the study:

   | Record | Article and revision |
   |---|---|
   | `state/abbasid-caliphate` | no article that was read carries the tie: read Ibn Khaldun, `source/ibn-khaldun-de-slane-1852`, on Ibn al-Ash'ath and Ibn Rustam |
   | `state/umayyad-caliphate` | “Berber Revolt”, 1393167897, for the governors; “Muslim conquest of the Maghreb”, 1388750678, for the armies |
   | `state/fatimid-caliphate` | “Fatimid Caliphate”, 1391012926, for the Kutama; “Tiaret”, 1377928858, for 909 |
   | `state/almoravids` | “Almoravid dynasty”, 1391149729 |
   | `state/almohads` | “Almohad Caliphate”, 1390977238 |
   | `state/marinids` | “Marinid Sultanate”, 1390178466 |
   | `state/ottoman-empire` | “Regency of Algiers”, 1393323513 |
   | `state/byzantine-empire` | “Vandalic War”, 1393280541, and “Mauretania Caesariensis”, 1392438864 |
   | `state/roman-empire` | “Mauretania Caesariensis”, 1392438864 |
   | `topic/arabic-script` | “Great Mosque of Tlemcen”, 1387122301, for the inscription of 1138 |

   Where the page says it otherwise, the tie says what the page says. The nine states get no row in `states.json` but `out`, “made by hand: a shared subject”.
4. **Left out, because the order of its page writes the record by hand.** The orders A-30a to A-55 make these records complete, with the frame that the check `frames` asks for. `python3 -I docs/work-orders/proof.py leave_out` reads their tables and prints each number with the order that makes the record. For each printed row whose item is in the harvest, write `["Q…","<label as it stands in the harvested item>","made by hand, because its page stands under a frame"]` into `leave_out` of `ingest/wikidata.json`. A row whose item is not in the harvest is not written: it could stop the run. **No list of these subjects stands here,** and none is written into a report or the pull request.
5. **`contested` of `ingest/wikidata.json`,** rows `["Q…","label","reason"]`. A flagged record has no page of its own; the framed page tells it. The same command prints, under `contested`, the numbers of the records of the importer that a framed order names: those of A-54a and A-52, which get their frame through `ingest/frames.json`, and those that a framed page tells beside its own subject. Flag also every event of 1954 to 1962, of October 1988, of Kabylia in 1980 and 2001, and of 1992 to 2002 that the harvest has. A person who only took part in such an event is not flagged. An event that is an attack of an armed group is not listed anywhere: the import brings the class, and the engine leaves out what it must.
6. **The settled names and the plain labels** (“Settled names that hold a refused word” of the README). Write `schema/own-voice.json` before the first plan, `{"names":[{"name":"…","why":"…"}]}`, sorted by name, each name letter for letter as its holder writes it in English: `Council of the Revolution` (the body that governed Algeria from 1965), `Martyrs' Memorial` (the monument above Algiers, also Maqam Echahid), `National Council of the Algerian Revolution` (the parliament of the front, 1956 to 1962), `National Liberation Army`, `National Liberation Front`, and `Popular Front for the Liberation of Saguia el-Hamra and Río de Oro` (the name under which the United Nations lists the party). Then plain labels, as rows of `labels` in `schema/record-fixes.json` (a new file; `[Q number, label of the source, label of the record, reason]`): “Invasion of Algiers in 1830” Q3317226 becomes “French troops take Algiers, 1830”. The check `own-voice` names every other label with a refused word: say who did what, where and when. The label of the source is written letter for letter as it stands in the item, because a row that finds nothing stops the run.
7. `ingest/wikidata.json`: `{"v":1,"max_records":80000,"aliases":{"en":8,"other":4},"imp":[40,10],"person_needs":["enwiki","arwiki","office"],"living_needs":["must-not-miss","imp-1","imp-2"],"patterns":true,"keep":[],"leave_out": step 4,"contested": step 5}`. Add the step `wikidata` after `im`.
8. **The words that the importer asks for.** `schema/rulers.json`: the slice's rows stay; add to `offices` each office whose item says that it is the rule of a state of step 2 (the dey of Algiers, the sultan of Tlemcen, the governor-general, the president of Algeria), number and label read in the harvested items, and to `ruler_of` and `houses` those states. `schema/values.json`: every word of occupation, office or title that `--plan` prints and no list holds is read and put into `known`, `as` or `out` with a reason. `schema/names-guard.json`: only names that the report shows as wrong, each with its evidence. The second reader checks every row of the three.
9. `schema/first-rank.json`: to the slice's slugs add each person, event and monument that stands under “must have a page” in A-10 to A-19d and whose item has 25 sitelinks or more. For each write the row `{"id","why":"No picture is imported yet; order A-06 brings the pictures."}` into `none` of `schema/picture-links.json`.
10. Plan, read, import, as “Run an import” says. Read `ingest/reports/joins.md` whole and the list “the test of must-not-miss”. Write `docs/work-orders/proof/A-04-must-not-miss.md`: one row for each state, person, event and work of the lists that **has** a record, with its id. States, events and works without a record follow, each with what is missing. **Persons without a record are one number in the last row, without a name, a Q number or a reason:** nobody may read from this repository who was left out.
11. Second reader, repair in the settings, import again, `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The engine leaves out whom it must. The report says a number, and no order, table or pull request says more.
- An event of the kinds `massacre`, `expulsion`, `famine` or `persecution` has no page until its frame is written and read. The framed records of this museum have the kind `event`.
- Holders of a present office are kept only by the test of the living. Relations of kin of persons who may be living are dropped.
- The label of an event uses the museum's words: “The war of independence, 1954 to 1962”, “The French taking of the country”. A name that one side gives to an event is no settled name.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- two rulers hold one office in the same years and both statements have a source;
- an item is an armed group of the modern period: write its number, never its name.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-04-must-not-miss.md 100` | 0 open. The rows and the number in the last row together make the number of `index/must-not-miss/summary.json`; no person without a record is named |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-04-reader.md 200` | 200 persons and every row of steps 2 to 8; 0 open |
| `python3 -I docs/work-orders/proof.py contested` | 0 records of the lists without the flag |
| `node .engine/bin/museum.ts check own-voice` | passes: no label holds a refused word outside the settled names |
| `python3 -I docs/work-orders/proof.py shared state` | each state of “The shared subjects” has a record under its exact id, with the right `own` or none |
| `node .engine/bin/museum.ts private:check --on <today>` | 0 |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built` | all pass |
| `node .engine/bin/museum.ts graph:plan` | at most 144,500 nodes and 289,000 relations (85% of the limits) |

## Hand back

“Hand back, in every order” of this folder's README. Also: records by class; what the name guard dropped, as numbers; the one number of the private lists.
