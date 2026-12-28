# A-01 · The base lists

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | the thin slice (done); the engine at its first version, to which the lead has moved the pin of `museum.json` |
| May run beside | nothing: every other order of this folder waits for it |
| Model | Sonnet |
| Size | 14 periods, 7 lands, 23 active holders, 32 sources; 40 files of the slice (counted with `wc -l ingest/own-manifest.jsonl`) |
| Second reader | no |

## Goal

The museum has its fourteen periods with their years, its seven lands, its holders and its first sources, each row with a source. Every later order files its records under these lists, so a visitor finds the same periods and lands on every page.

## Read

- `docs/engineering/01-concept.md`, sections 4 and 5: the titles of the periods and the fixed order of the lands. Its years are working spans; no page takes a year from them.
- `docs/engineering/03-information-architecture.md`, sections 2.3, 2.4, 2.5, 2.10 and 2.11.
- “The engine”, “Work folders”, “Run an import” and “Ask the ground work” of this folder's README. This order needs no harvest and can run today.
- The engine's `tools/ingest/lib/chronology.ts` (the shape of `schema/periods.json`), `tools/ingest/base.ts`, `tools/ingest/lib/states.ts` and `tools/ingest/lib/leftout.ts`: the code that reads the files of this order.

## Inputs

- Record classes made by the step `base`: `period`, `area`, `holder`, `source`.
- Example of a period: the slice's row of `period/rustamids-of-tahert-and-their-neighbours` in `schema/periods.json`. Example of a source: `source/wikidata` in `schema/sources.json`. Example of a holder: `holder/louvre` in `ingest/selected/first.json`; it and `holder/national-museum-of-antiquities-and-islamic-arts` stay there and get no second row in `schema/holders.json`.
- Files that this order writes: `schema/periods.json`, `schema/holders.json`, `schema/sources.json`, `schema/states.json`, `schema/caution.json`, `schema/first-rank.json`, `schema/picture-links.json`, `site/strings/en.json`, one line of `site/templates/parts.ts`, `site/addresses.lock`, and the records that the step `base` makes.
- Not to be touched: `data/` by hand, `ingest/selected/first.json`, `schema/areas.json`, `schema/admin.json` (A-01a fills their `units`), the drive of the harvest.

## Steps

1. Branch `wo/A-01-base-lists` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. The 40 files that `ingest/own-manifest.jsonl` names are saved in `/Volumes/country-build/work/algeria/own/`. Check them and fetch nothing: each `local_path` is there and its `sha256` is that of the manifest. A file that is missing or differs is a question, not a new fetch.
3. **Write the fourteen rows of `chapters`** in `schema/periods.json`, `n` 1 to 14, letter by letter as they stand here. Every year, line and note is final; nothing is added from memory. Each was read on 26 December 2026 in the source that its `note` names. The step `base` prints the note behind the sentence “The first year of the chapter is taken from …”.

   ```json
   {"n":1,"id":"period/first-people","label":"The first people","long":"The years in which people lived in this land by hunting and gathering, and made their tools of stone.","start":-2400000,"end":-10000,"deep":true,"shown_start":"the first people","src":{"start":{"wikidata":"Q60851742","label":"Aïn Boucherit","note":"The article “Aïn Boucherit” of the French Wikipedia (revision 238478649) says that the stone tools found there were published in 2018 and dated up to 2.4 million years."},"end":{"wikidata":"Q1653440","label":"Saharan rock art","note":"The article “Saharan rock art” of the English Wikipedia (revision 1384073349) lets it begin about 12,000 years ago. The museum takes the round year."}}}
   {"n":2,"id":"period/painted-and-engraved-sahara","label":"The painted and engraved Sahara","long":"The years in which people painted and engraved the rocks of the Tassili, the Hoggar and the Saharan Atlas, and kept cattle where the desert is today.","start":-10000,"end":400,"src":{"start":{"wikidata":"Q1653440","label":"Saharan rock art","note":"The article “Saharan rock art” of the English Wikipedia (revision 1384073349) lets it begin about 12,000 years ago. The museum takes the round year."},"end":{"wikidata":"Q3531165","label":"Tin Hinan Tomb","note":"The article “Tin Hinan Tomb” of the English Wikipedia (revision 1339708205) puts the woman who was buried at Abalessa into the third or fourth century. The museum lets the period end with that century."}}}
   {"n":3,"id":"period/punic-ports-and-numidian-kings","label":"Punic ports and Numidian kings","long":"The years in which Punic ports stood on the coast and the kings of Numidia ruled inland.","start":-814,"end":-46,"src":{"start":{"wikidata":"Q2429397","label":"Ancient Carthage","note":"The article “Ancient Carthage” of the English Wikipedia (revision 1393337245) says that Carthage was settled around 814 BC. The article “Hippo Regius” (revision 1391548570) puts the first Phoenicians at Hippo, today's Annaba, into the twelfth century BC."},"end":{"wikidata":"Q849653","label":"Battle of Thapsus","note":"The article “Battle of Thapsus” of the English Wikipedia (revision 1381864315) puts the battle into 46 BC; after it Rome made a province of the kingdom of Juba I."}}}
   {"n":4,"id":"period/roman-africa","label":"Roman Africa","long":"The years in which Rome ruled the north of this land, and its towns were built or rebuilt in stone.","start":-46,"end":429,"src":{"start":{"wikidata":"Q849653","label":"Battle of Thapsus","note":"The article “Battle of Thapsus” of the English Wikipedia (revision 1381864315) puts the battle into 46 BC; after it Rome made a province of the kingdom of Juba I."},"end":{"wikidata":"Q10416611","label":"Vandal Kingdom","note":"The article “Vandal Kingdom” of the English Wikipedia (revision 1385884835) says that the Vandals crossed to North Africa in 429."}}}
   {"n":5,"id":"period/vandals-byzantines-and-kingdoms-of-the-interior","label":"Vandals, Byzantines and the kingdoms of the interior","long":"The years in which Vandals and then Byzantines held the coast and its towns, and kingdoms of the land itself ruled the interior.","start":429,"end":698,"src":{"start":{"wikidata":"Q10416611","label":"Vandal Kingdom","note":"The article “Vandal Kingdom” of the English Wikipedia (revision 1385884835) says that the Vandals crossed to North Africa in 429."},"end":{"wikidata":"Q246737","label":"Exarchate of Africa","note":"The article “Exarchate of Africa” of the English Wikipedia (revision 1392438823) says that Hasan ibn al-Nu'man took Carthage in 698."}}}
   {"n":6,"id":"period/coming-of-islam-and-first-muslim-century","label":"The coming of Islam and the first Muslim century","long":"The years in which Islam came to this land, and in which its people took part in governing it or rose against its governors.","start":670,"end":777,"src":{"start":{"wikidata":"Q423772","label":"Uqba ibn Nafi","note":"The article “Uqba ibn Nafi” of the English Wikipedia (revision 1390305405) says that he was made governor of Ifriqiya in 670 and began the building of Kairouan. The period begins before the one before it ends: until 698 the coast and the interior had different rulers."},"end":{"wikidata":"Q940123","label":"Rustamid dynasty","note":"Wikidata gives 777 as a year in which it began, beside 767, and 909 as the year in which it ended."}}}
   … the slice's row of `period/rustamids-of-tahert-and-their-neighbours`, unchanged but for `"n":7` …
   … the slice's row of `period/fatimids-zirids-and-hammadids`, unchanged but for `"n":8` …
   {"n":9,"id":"period/almoravids-and-almohads","label":"Almoravids and Almohads","long":"The years in which the Almoravids and then the Almohads ruled the west and at last the whole north of this land.","start":1081,"end":1235,"src":{"start":{"wikidata":"Q185134","label":"Tlemcen","note":"The article “Tlemcen” of the English Wikipedia (revision 1392314185) says that Yusuf ibn Tashfin founded the town of Tagrart there in 1081 or 1082. The museum takes the first of the two years. The period begins before the one before it ends: until 1152 the Hammadids ruled at Béjaïa."},"end":{"wikidata":"Q17030701","label":"Kingdom of Tlemcen","note":"The article “Kingdom of Tlemcen” of the English Wikipedia (revision 1389005589) says that Yaghmurasen ibn Zyan declared his independence in 1235."}}}
   {"n":10,"id":"period/zayyanids-of-tlemcen-and-their-neighbours","label":"The Zayyanids of Tlemcen and their neighbours","long":"The years in which the house of Zayyan ruled from Tlemcen, between the Marinids in the west and the Hafsids in the east.","start":1235,"end":1551,"src":{"start":{"wikidata":"Q17030701","label":"Kingdom of Tlemcen","note":"The article “Kingdom of Tlemcen” of the English Wikipedia (revision 1389005589) says that Yaghmurasen ibn Zyan declared his independence in 1235."},"end":{"wikidata":"Q17030701","label":"Kingdom of Tlemcen","note":"The article “Kingdom of Tlemcen” of the English Wikipedia (revision 1389005589) says that the Ottomans of Algiers took Tlemcen in 1551."}}}
   {"n":11,"id":"period/regency-of-algiers","label":"The Regency of Algiers","long":"The years in which Algiers was the seat of a province of the Ottoman Empire that chose its own rulers.","start":1516,"end":1830,"src":{"start":{"wikidata":"Q3045696","label":"Regency of Algiers","note":"The article “Regency of Algiers” of the English Wikipedia (revision 1393323513) gives 1516 to 1830. The period begins before the one before it ends: until 1551 the house of Zayyan ruled at Tlemcen."},"end":{"wikidata":"Q3317226","label":"Invasion of Algiers","note":"The article “Invasion of Algiers (1830)” of the English Wikipedia (revision 1383096669) says that the landing began on 14 June 1830."}}}
   {"n":12,"id":"period/french-rule","label":"French rule","long":"The years in which France took this land and ruled it, from the landing of June 1830 to the first day of the war of independence.","start":1830,"end":1954,"src":{"start":{"wikidata":"Q3317226","label":"Invasion of Algiers","note":"The article “Invasion of Algiers (1830)” of the English Wikipedia (revision 1383096669) says that the landing began on 14 June 1830."},"end":{"wikidata":"Q200790","label":"Algerian War","note":"The article “Algerian War” of the English Wikipedia (revision 1393385117) says that it began on 1 November 1954."}}}
   {"n":13,"id":"period/war-of-independence","label":"The war of independence","long":"The years from 1 November 1954 to the independence of 5 July 1962.","start":1954,"end":1962,"src":{"start":{"wikidata":"Q200790","label":"Algerian War","note":"The article “Algerian War” of the English Wikipedia (revision 1393385117) says that it began on 1 November 1954."},"end":{"wikidata":"Q200790","label":"Algerian War","note":"The article “Algerian War” of the English Wikipedia (revision 1393385117) gives 5 July 1962 as the day of independence."}}}
   {"n":14,"id":"period/independent-algeria","label":"Independent Algeria","long":"The years since the independence of 5 July 1962.","start":1962,"end":null,"src":{"start":{"wikidata":"Q200790","label":"Algerian War","note":"The article “Algerian War” of the English Wikipedia (revision 1393385117) gives 5 July 1962 as the day of independence."}}}
   ```

4. **The other keys of the file,** also final:
   - `first_sure_year` -46. From this year on the limits of the periods are known to the year; the limits before it print with “c.”.
   - `first_dated_year` -203: the battle of Cirta, Q1660792, which the article “Battle of Cirta” of the English Wikipedia (revision 1387417425) puts into 203 BC. A bare year before it prints with “c.”.
   - `first_days` {"1830":[6,14],"1954":[11,1],"1962":[7,5]}: the days of the notes above.
   - `about`: say in it what these three keys mean here and from which source each comes; that the cut into periods is the museum's own; and that four pairs overlap. A record with a bare year in an overlap goes to the shorter period (`chapterForYear`): -814 to 400 to period 3 or 4 and not to 2; 670 to 697 to period 6; 1081 to 1151 to period 9; 1516 to 1550 to period 11.
   - `words`:

   ```json
   [["pal(a)?eolithic|acheulean|aterian|iberomaurusian","period/first-people"],["neolithic|capsian|rock art|bubaline","period/painted-and-engraved-sahara"],["punic|phoenician|numidian","period/punic-ports-and-numidian-kings"],["roman africa|mauretania caesariensis","period/roman-africa"],["vandal|byzantine","period/vandals-byzantines-and-kingdoms-of-the-interior"],["rustamid|rostemid|rostémid","period/rustamids-of-tahert-and-their-neighbours"],["hammadid|zirid","period/fatimids-zirids-and-hammadids"],["almoravid|almohad","period/almoravids-and-almohads"],["zayyanid|abdalwadid|ziyanid","period/zayyanids-of-tlemcen-and-their-neighbours"],["regency of algiers|ottoman algeria","period/regency-of-algiers"],["french algeria|french colonial","period/french-rule"]]
   ```

5. **`schema/holders.json`:** the 23 active rows below and no other, each as `{"id","label","short","city","country","url","source"}`; `short` is the label without its first “The”. The ids of the first 14 are those of the engine's `contracts/objects.md`, section 5: the importer of A-05 stops when one is missing or differs. The addresses were read from the items of Wikidata (P856) on 26 December 2026; the item of the museum in Oran gives none, so its row leads to the item.

   | `id` | `label` | `city`, `country` | Wikidata | `url` | `source` |
   |---|---|---|---|---|---|
   | `holder/metropolitan-museum-of-art` | The Metropolitan Museum of Art | New York, United States | `Q160236` | `https://www.metmuseum.org/` | `source/met` |
   | `holder/cleveland-museum-of-art` | The Cleveland Museum of Art | Cleveland, United States | `Q657415` | `https://www.clevelandart.org/` | `source/cleveland` |
   | `holder/rijksmuseum` | Rijksmuseum | Amsterdam, Netherlands | `Q190804` | `https://www.rijksmuseum.nl/en` | `source/rijksmuseum` |
   | `holder/princeton-university-art-museum` | Princeton University Art Museum | Princeton, United States | `Q2603905` | `http://artmuseum.princeton.edu` | `source/princeton` |
   | `holder/walters-art-museum` | The Walters Art Museum | Baltimore, United States | `Q210081` | `https://thewalters.org/` | `source/walters` |
   | `holder/art-institute-of-chicago` | Art Institute of Chicago | Chicago, United States | `Q239303` | `https://www.artic.edu` | `source/aic` |
   | `holder/minneapolis-institute-of-art` | Minneapolis Institute of Art | Minneapolis, United States | `Q1700481` | `http://www.artsmia.org/` | `source/mia` |
   | `holder/national-gallery-of-art` | National Gallery of Art | Washington, United States | `Q214867` | `https://www.nga.gov/` | `source/nga` |
   | `holder/national-museum-of-american-history` | National Museum of American History | Washington, United States | `Q148584` | `http://americanhistory.si.edu/` | `source/smithsonian` |
   | `holder/cooper-hewitt` | Cooper Hewitt, Smithsonian Design Museum | New York, United States | `Q1129820` | `https://www.cooperhewitt.org/` | `source/smithsonian` |
   | `holder/smithsonian-american-art-museum` | Smithsonian American Art Museum | Washington, United States | `Q1192305` | `http://americanart.si.edu/` | `source/smithsonian` |
   | `holder/national-museum-of-asian-art` | National Museum of Asian Art | Washington, United States | `Q105749808` | `https://asia.si.edu/` | `source/smithsonian` |
   | `holder/wellcome-collection` | Wellcome Collection | London, United Kingdom | `Q7981191` | `http://www.wellcomecollection.org` | `source/wellcome` |
   | `holder/muenzkabinett-berlin` | Münzkabinett, Staatliche Museen zu Berlin | Berlin, Germany | none read: see below | `https://ikmk.smb.museum/` | `source/berlin-muenzkabinett` |
   | `holder/national-museum-of-fine-arts-of-algiers` | National Museum of Fine Arts of Algiers | Algiers, Algeria | `Q2912600` | `http://www.musee-beauxarts.dz/` | `source/wikidata` |
   | `holder/cirta-national-museum` | Cirta National Museum | Constantine, Algeria | `Q16665606` | `http://www.cirtamuseum.org.dz/` | `source/wikidata` |
   | `holder/ahmed-zabana-national-museum` | Ahmed Zabana National Museum | Oran, Algeria | none yet: leave the row out for now | none yet | none yet |
   | `holder/national-library-of-algeria` | National Library of Algeria | Algiers, Algeria | `Q2901476` | `http://www.biblionat.dz/` | `source/wikidata` |
   | `holder/algerian-national-archives` | Algerian National Archives | Algiers, Algeria | `Q4787283` | `https://archives-can.dz/` | `source/wikidata` |
   | `holder/musee-du-quai-branly` | Musée du quai Branly – Jacques Chirac | Paris, France | `Q167863` | `https://quaibranly.fr` | `source/wikidata` |
   | `holder/musee-de-l-homme` | Musée de l'Homme | Paris, France | `Q670268` | `http://www.museedelhomme.fr/` | `source/wikidata` |
   | `holder/bibliotheque-nationale-de-france` | Bibliothèque nationale de France | Paris, France | `Q193563` | `https://www.bnf.fr/en` | `source/wikidata` |
   | `holder/musee-de-l-armee` | Musée de l'Armée | Paris, France | `Q1996069` | `http://www.musee-armee.fr/en/` | `source/wikidata` |
   | `holder/archives-nationales-d-outre-mer` | Archives nationales d'outre-mer | Aix-en-Provence, France | `Q2860545` | `https://archives-nationales-outre-mer.culture.gouv.fr/` | `source/wikidata` |

   The coin cabinet of Berlin has no number here, because its item was not read; the row stands without one. `holder/penn-museum` and `holder/national-museum-of-natural-history` get a row only when an order switches them on (A-80).
6. **`schema/sources.json`:** the slice's 13 rows stay as they are. Add these 19, complete:

   ```json
   {"id":"source/met","kind":"museum-collection","label":"The Met Open Access","desc":"The open records and pictures of the Metropolitan Museum of Art, New York","lic":"cc0","url":"https://www.metmuseum.org/","publisher":"The Metropolitan Museum of Art","facts":[["language","English"]],"terms":"CC0 1.0"}
   {"id":"source/cleveland","kind":"museum-collection","label":"The Cleveland Museum of Art: Open Access","desc":"The open collection data of the Cleveland Museum of Art","lic":"cc0","url":"https://www.clevelandart.org/open-access","publisher":"The Cleveland Museum of Art","facts":[["language","English"]],"terms":"CC0 1.0"}
   {"id":"source/rijksmuseum","kind":"museum-collection","label":"Rijksmuseum: collection data","desc":"The records of the Rijksmuseum, Amsterdam; no picture is taken from it","lic":"cc0","url":"https://www.rijksmuseum.nl/en","publisher":"Rijksmuseum","facts":[["language","English"]],"terms":"CC0 1.0, for the data"}
   {"id":"source/berlin-muenzkabinett","kind":"museum-collection","label":"Münzkabinett Berlin: interactive catalogue","desc":"The catalogue of coins of the Staatliche Museen zu Berlin; facts only are taken, no description","lic":"cc-by-sa","url":"https://ikmk.smb.museum/","publisher":"Staatliche Museen zu Berlin","facts":[["language","English"]],"terms":"CC BY-SA 4.0, for the texts"}
   {"id":"source/princeton","kind":"museum-collection","label":"Princeton University Art Museum: collection records","desc":"The records of the art museum of Princeton University; read and cited until its terms are clear","lic":"read-only","url":"http://artmuseum.princeton.edu","publisher":"Princeton University Art Museum","facts":[["language","English"]],"terms":"not established"}
   {"id":"source/walters","kind":"museum-collection","label":"The Walters Art Museum: open data","desc":"The open collection data of the Walters Art Museum, Baltimore","lic":"cc0","url":"https://thewalters.org/","publisher":"The Walters Art Museum","facts":[["language","English"]],"terms":"CC0 1.0"}
   {"id":"source/aic","kind":"museum-collection","label":"Art Institute of Chicago: collection data","desc":"The open collection data of the Art Institute of Chicago","lic":"cc0","url":"https://www.artic.edu","publisher":"Art Institute of Chicago","facts":[["language","English"]],"terms":"CC0 1.0, for the data"}
   {"id":"source/mia","kind":"museum-collection","label":"Minneapolis Institute of Art: collection data","desc":"The open collection data of the Minneapolis Institute of Art","lic":"cc0","url":"http://www.artsmia.org/","publisher":"Minneapolis Institute of Art","facts":[["language","English"]],"terms":"CC0 1.0, for the data"}
   {"id":"source/nga","kind":"museum-collection","label":"National Gallery of Art: open data","desc":"The open data and pictures of the National Gallery of Art, Washington","lic":"cc0","url":"https://www.nga.gov/","publisher":"National Gallery of Art","facts":[["language","English"]],"terms":"CC0 1.0"}
   {"id":"source/smithsonian","kind":"museum-collection","label":"Smithsonian Open Access","desc":"The open records of the museums of the Smithsonian Institution; no picture is taken from it","lic":"cc0","url":"https://www.si.edu/openaccess","publisher":"Smithsonian Institution","facts":[["language","English"]],"terms":"CC0 1.0"}
   {"id":"source/wellcome","kind":"museum-collection","label":"Wellcome Collection: catalogue","desc":"The open catalogue of the Wellcome Collection, London; each picture has its own licence","lic":"cc0","url":"http://www.wellcomecollection.org","publisher":"Wellcome Collection","facts":[["language","English"]],"terms":"CC0 1.0, for the catalogue"}
   {"id":"source/pleiades","kind":"gazetteer","label":"Pleiades","desc":"A gazetteer of ancient places","lic":"cc-by","url":"https://pleiades.stoa.org/","publisher":"Pleiades","facts":[["language","English"]],"terms":"CC BY 3.0"}
   {"id":"source/wikimedia-commons","kind":"media-collection","label":"Wikimedia Commons","desc":"Single pictures; each has its own maker and licence, which stand beside it","lic":"read-only","url":"https://commons.wikimedia.org/","publisher":"Wikimedia Foundation","facts":[["language","English"]],"terms":"by file"}
   {"id":"source/itiner-e","kind":"dataset","label":"Itiner-e: the digital atlas of ancient roads","desc":"Roman roads as lines, with how sure each is","lic":"cc-by","url":"https://itiner-e.org/","publisher":"Brughmans, Pažout, de Soto and Bjerregaard Vahlstrup","facts":[["language","English"]],"terms":"CC BY 4.0"}
   {"id":"source/copernicus-dem","kind":"dataset","label":"Copernicus DEM","desc":"Heights of the land, used for the relief of the maps","lic":"copernicus","url":"https://dataspace.copernicus.eu/","publisher":"European Union and ESA","facts":[["language","English"]],"terms":"the licence of COP-DEM-GLO-30-F"}
   {"id":"source/esa-worldcover","kind":"dataset","label":"ESA WorldCover 2021","desc":"What covers the ground, used for the colours of the maps","lic":"cc-by","url":"https://esa-worldcover.org/","publisher":"ESA WorldCover consortium","facts":[["language","English"]],"terms":"CC BY 4.0"}
   {"id":"source/openstreetmap","kind":"dataset","label":"OpenStreetMap","desc":"Rivers and lakes of the maps","lic":"odbl","url":"https://www.openstreetmap.org/copyright","publisher":"OpenStreetMap contributors","facts":[["language","English"]],"terms":"ODbL 1.0"}
   {"id":"source/natural-earth","kind":"dataset","label":"Natural Earth","desc":"Coasts and rivers at a small scale","lic":"pd","url":"https://www.naturalearthdata.com/","publisher":"Natural Earth","facts":[["language","English"]],"terms":"public domain"}
   {"id":"source/geoboundaries","kind":"dataset","label":"geoBoundaries","desc":"Shapes of the units of government; the licence is that of each file","lic":"read-only","url":"https://www.geoboundaries.org/","publisher":"geoBoundaries","facts":[["language","English"]],"terms":"by file"}
   ```

   The licence words are those of the engine's contracts (`contracts/objects.md`, `contracts/places.md`, `contracts/maps.md` section 3.2, `contracts/routes.md`). `read-only` says that nothing is copied under the source as a whole: a picture of Wikimedia Commons and a file of geoBoundaries carry their own licence on their own line. Books and articles get their records from A-08.
7. **The two lists that the importers read, in the shape of the code.** `schema/states.json`: `about` and five empty lists, `line`, `dynasties`, `eras`, `others`, `out`; A-04 fills them. `schema/caution.json` leaves people **out** and flags nobody. Three patterns are needed, because a missing one matches everybody; each here matches nothing: `{"about":"This museum leaves no person and no event out by the words of a description. “(?!)” matches nothing.","keep":[],"person_desc":"(?!)","person_occupation":"(?!)","event_desc":"(?!)"}`.
8. **First rank and pictures.** Write `schema/first-rank.json` with `about`, `person` ["abd-al-rahman-ibn-rustam"], `event` ["founding-of-tahert"] and `monument` []: the engine gives importance 1 among persons, events and monuments to these slugs alone. Write `schema/picture-links.json` with `about`, `not` [], `lead` [], `add` [] and `none` [], all five as lists but for `about`; then these two rows in `none`: `{"id":"person/abd-al-rahman-ibn-rustam","why":"No picture is imported yet; order A-06 brings the pictures."}` and `{"id":"event/founding-of-tahert","why":"No picture is imported yet; order A-06 brings the pictures."}`.
9. **One sentence for names without a page.** Add `"page.unwritten": "Its page is not written yet."` to `site/strings/en.json`, and print it in the row of a record of the class `group` that has no `url`, wherever `site/templates/` draws such a row: on `/share/people/` and on `/ledger/group/`. A-30a to A-30c and A-53 only look at it. No people has a record yet: prove it once in a throwaway copy of the clone, in a build with one made-up `group`. **The made-up record is never committed,** and nothing of the copy comes into the pull request.
10. Run the step `base`: `node .engine/bin/museum.ts ingest --plan`, then `node .engine/bin/museum.ts ingest --on <today>`. Then `npm run check`, `npm run build`, `node .engine/bin/museum.ts addresses:lock`.
11. **Send one message to `ground-work`** (“Ask the ground work” of the README) with the list in “What Algeria's harvest is asked for” of the README, word for word. Nobody waits for the answer here: A-01a waits for it.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year is written without its source in `src`. A line of a period begins “The years in which” or “The years from”: the word “era” never stands behind a year, because the check `claims` reads it as a count.
- The title of a period is that of the concept, letter by letter. The two periods of the slice keep their ids: they are published.
- The text of each period belongs to A-10 to A-19d. Until then a period says “The museum has no record of this period yet.”

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a source that you open states another year than the `note` that names it: write both into the question, and leave the year of this order;
- `npm run engine` stops.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py base` | 14 periods in order, the last without an end; the overlaps 2/3, 5/6, 8/9 and 10/11 and no other; 23 active holders and at least 32 sources, and the `source` of each holder has its row; five empty lists in `schema/states.json`; three patterns that match nothing; 40 of 40 own files; 0 faults |
| `wc -l data/period/schema-00.jsonl data/area/schema-00.jsonl data/holder/schema-00.jsonl data/source/schema-00.jsonl` | 14, 7, 23 and at least 32 lines |
| `grep -c 'Its page is not written yet' site/strings/en.json`, and `grep -rc page.unwritten site/templates` piped to `grep -vc ':0$'` | 1, and 1 or more |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built` | all pass, the check `claims` among them |
| `grep -o 'href="/period/[a-z-]*/"' dist/share/period/index.html` piped to `sort -u` and `wc -l` | 14 |

## Hand back

“Hand back, in every order” of this folder's README. Also: the message to `ground-work`, as it was sent.
