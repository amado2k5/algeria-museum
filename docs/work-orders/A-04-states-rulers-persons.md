# A-04 · States, rulers, persons, events and works

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-03; E-03; the lines of `index/` |
| May run beside | A-08; both write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet |
| Size | estimated 5,000 to 25,000 records; the step stops above 80,000. Counted here: 15 states in the lists, 9 shared records by hand, 34 subjects left out for the frames |
| Second reader | yes: the join report, the dropped names, every row of the lists of steps 2 to 5, and a sample of 200 persons against their items |

## Goal

The museum knows who ruled each part of this land, who lived here, what happened and what was written, with dates and relations. A visitor can walk from a ruler to a city, a battle or a building.

## Read

- The engine's `contracts/wikidata.md`, whole; its `tools/ingest/lib/states.ts` and `tools/ingest/lib/leftout.ts`: the shapes of `schema/states.json` and `schema/caution.json`.
- `docs/engineering/05-editorial-frames.md`, sections 2 and 3: which events and persons stand under a frame or have no record.
- “The shared subjects”, “Run an import” and “Records by hand” of this folder's README.

## Inputs

- Manifest source `wikidata`, `entities`, and the lists of `index/must-not-miss/`: states, persons, events, works.
- Record classes made: `state`, `person`, `event`, `work`, `group`, `monument`, `holder`. Examples in the slice: `state/rustamids`, `person/abd-al-rahman-ibn-rustam`, `event/founding-of-tahert`, `monument/mosque-of-tahert`, `work/chronicle-of-ibn-al-saghir`, all in `ingest/selected/first.json`. The slice has no `group`: see the engine's `fixture/data/group/test-00.jsonl`.
- Files that this order writes: `schema/states.json`, `schema/rulers.json`, `schema/wikidata-types.json`, `schema/values.json`, `schema/names-guard.json`, `schema/first-rank.json`, `schema/picture-links.json`, `ingest/wikidata.json`, `ingest/selected/shared.json`, two steps in `ingest/order.json`, `docs/work-orders/proof/A-04-must-not-miss.md`, `docs/work-orders/proof/A-04-reader.md`.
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
   | `state/almoravids` | dynasty | Almoravids | A house of rulers from the western Sahara, with its seat at Marrakesh. | Q75613 | `own` "morocco" | “The Almoravids took Tlemcen and founded Tagrart beside it.” |
   | `state/almohads` | caliphate | Almohad Caliphate | The caliphs of Marrakesh who ruled the whole Maghreb in the 12th and 13th centuries. | Q199688 | `own` "morocco" | “The Almohads took Béjaïa in 1152.” |
   | `state/marinids` | dynasty | Marinids | A house of rulers with its seat at Fez. | Q582861 | `own` "morocco" | “The Marinids besieged Tlemcen and built the town of Mansoura before its walls.” |
   | `state/ottoman-empire` | empire | Ottoman Empire | The empire of the sultans of Istanbul. | Q12560 | `own` "turkey" | “The Regency of Algiers was a province of the Ottoman Empire.” |
   | `state/byzantine-empire` | empire | Byzantine Empire | The Roman empire of Constantinople. | Q12544 | `own` "turkey" | “The Byzantine empire held towns in the north of this land from 533.” |
   | `state/roman-empire` | empire | Roman Empire | The empire of Rome, which ruled the north of this land for about four centuries. | Q2277 | none | “Provinces of the Roman empire lay in the north of this land.” |
   | `topic/arabic-script` | script | Arabic script | The script in which Arabic is written, from right to left. | the number that islam.museum's record gives | `own` "im" | “Inscriptions and books of this land are written in it.” |

   Each has `src` with the item of Wikidata and the page that carries its tie; the tie's source stands in `x.s.tie`. The nine states get no row in `states.json` but `out`, “made by hand: a shared subject”.
4. **Left out, because the order of its page writes the record by hand.** The check `frames` asks each framed record for `x.frame`. The persons of A-54a stay records of this importer: `ingest/frames.json` gives them their frame there, and they stand in `contested` (next step). Each of these others gets a row `["Q…","<label as it stands in the harvested item>","made by hand, because its page stands under a frame"]` in `leave_out` of `ingest/wikidata.json`; the order in the last column makes the complete record. A row whose item is not in the harvest is not written: it could stop the run.

   | Q number | Title of the article or item, as read | Made by |
   |---|---|---|
   | Q1932580 | Mozabite people | A-30a |
   | Q648255 | Kabyle people | A-30a |
   | Q402515 | Chaoui people | A-30a |
   | Q58843 | Tuareg people | A-30a |
   | Q2007538 | Chaamba | A-30b |
   | Q110858728 | Algerians in France | A-30b |
   | Q577055 | Sahrawis | A-30b |
   | Q2076740 | History of the Jews in Algeria | A-30c |
   | Q466237 | Pieds-noirs | A-30c |
   | Q942985 | Harki | A-30c |
   | Q3054214 | Enfumades | A-50a |
   | Q2629782 | French conquest of Algeria | A-50a |
   | Q593024 | Sétif and Guelma massacre | A-50b |
   | Q200790 | Algerian War | A-50c |
   | Q3532562 | Torture during the Algerian War | A-50c |
   | Q1761043 | Battle of Algiers (1956–1957) | A-50d |
   | Q6889422 | Philippeville massacre | A-50d |
   | Q3297450 | Melouza | A-50d |
   | Q200472 | 1961 Paris massacre | A-50d |
   | Q2546598 | Oran massacre of 1962 | A-50d |
   | Q3592935 | 1988 October Riots | A-50e |
   | Q1071266 | Berber Spring | A-50e |
   | Q27559 | Printemps noir | A-50e |
   | Q61829297 | Hirak (Algeria) | A-50e |
   | Q899359 | Barbary corsairs | A-50f |
   | Q104778119 | Trans-Saharan slave trade | A-50f |
   | Q1891008 | Sand War | A-51 |
   | Q3062308 | Expulsion of Moroccans from Algeria | A-51 |
   | Q3359974 | Sahrawi refugee camps | A-51 |
   | Q3586959 | 1991 Algerian parliamentary election | A-52 |
   | Q507359 | Bentalha massacre | A-52 |
   | Q2637132 | Murder of the monks of Tibhirine | A-52 |
   | Q243551 | Ibadism | A-54b |
   | Q430634 | Baba Merzoug | A-55 |
5. **`contested` of `ingest/wikidata.json`,** rows `["Q…","label","reason"]`. A flagged record has no page of its own; the framed page tells it. At least: the invasion of Algiers of 1830 Q3317226 and the siege of Laghouat of 1852 Q16931833 (told by A-50a); the code for “natives” Q579391 and the Crémieux decree Q281348 (A-50a); the first nuclear test Q975058 and the test in the mountain Q4691517 (A-50b); the slave trade of the corsairs Q4859497 (A-50f); the front of Western Sahara Q240425 (A-51); the Charter of 2005 Q5086760 and the killings at Raïs Q6470782 (A-52); and every event of 1954 to 1962, of October 1988, of Kabylia in 1980 and 2001, and of 1992 to 2002 that the harvest has. The four persons of A-54a: the queen of the Aurès Q284295, Augustine of Hippo Q8018, Abu Madyan Q590185, Abd al-Rahman al-Tha'alibi Q3483161. Any other person who only took part in such an event is not flagged.
6. `ingest/wikidata.json`: `{"v":1,"max_records":80000,"aliases":{"en":8,"other":4},"imp":[40,10],"person_needs":["enwiki","arwiki","office"],"living_needs":["must-not-miss","imp-1","imp-2"],"patterns":true,"keep":[],"leave_out": step 4,"contested": step 5}`. Add the step `wikidata` after `im`.
7. **The words that the importer asks for.** `schema/rulers.json`: the slice's rows stay; add to `offices` each office whose item says that it is the rule of a state of step 2 (the dey of Algiers, the sultan of Tlemcen, the governor-general, the president of Algeria), number and label read in the harvested items, and to `ruler_of` and `houses` those states. `schema/values.json`: every word of occupation, office or title that `--plan` prints and no list holds is read and put into `known`, `as` or `out` with a reason. `schema/names-guard.json`: only names that the report shows as wrong, each with its evidence. The second reader checks every row of the three.
8. `schema/first-rank.json`: to the slice's slugs add each person, event and monument that stands under “must have a page” in A-10 to A-19d and whose item has 25 sitelinks or more. For each write the row `{"id","why":"No picture is imported yet; order A-06 brings the pictures."}` into `none` of `schema/picture-links.json`.
9. Plan, read, import, as “Run an import” says. Read `ingest/reports/joins.md` whole and the list “the test of must-not-miss”. Write `docs/work-orders/proof/A-04-must-not-miss.md`: one row for each state, person, event and work of the lists that **has** a record, with its id. States, events and works without a record follow, each with what is missing. **Persons without a record are one number in the last row, without a name, a Q number or a reason:** nobody may read from this repository who was left out.
10. Second reader, repair in the settings, import again, `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The engine leaves out whom it must. The report says a number, and no order, table or pull request says more.
- An event of the kinds `massacre`, `expulsion`, `famine` or `persecution` has no page until its frame is written and read. The framed records of this museum have the kind `event`.
- Holders of a present office are kept only by the test of the living. Relations of kin of persons who may be living are dropped.
- The label of an event uses the museum's words: “The war of independence, 1954 to 1962”, “The French taking of the country”.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- two rulers hold one office in the same years and both statements have a source;
- an item is an armed group of the modern period: write its number, never its name.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-04-must-not-miss.md 100` | 0 open. The rows and the number in the last row together make the number of `index/must-not-miss/summary.json`; no person without a record is named |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-04-reader.md 200` | 200 persons and every row of steps 2 to 7; 0 open |
| `python3 -I docs/work-orders/proof.py contested` | 0 records of the lists without the flag |
| `python3 -I docs/work-orders/proof.py shared state` | each state of “The shared subjects” has a record under its exact id, with the right `own` or none |
| `node .engine/bin/museum.ts private:check --on <today>` | 0 |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built` | all pass |
| `node .engine/bin/museum.ts graph:plan` | at most 144,500 nodes and 289,000 relations (85% of the limits) |

## Hand back

“Hand back, in every order” of this folder's README. Also: records by class; what the name guard dropped, as numbers; the one number of the private lists.
