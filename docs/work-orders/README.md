# Work orders of The Share, the museum of Algeria

These 63 orders turn the thin slice into the whole museum: 11 for its foundation (A), 47 for its content (B)
and 5 for the opening and after it (C). Whoever takes an order needs that order, this file, and the documents that the order names, and nothing else.

The rules of `docs/work-orders/README.md` of the engine apply to every order. `docs/engineering/05-editorial-frames.md` stands above every order:
its words are used to the letter. An order that begins writes its line in `STATE.md`; a question goes into `QUESTIONS.md`.

When the orders were written, on 26 December 2026, the ground work of Algeria was **NOT STARTED**: there was no file of data to look at. So a choice that
depends on the data is given as a rule: “if the manifest holds this, do that; if not, do the other”. Titles, dates and numbers of official papers in an order say
where to look; they stand on a page only after they were read in the paper.

## All orders, in the order of work

“Needs” names orders of this folder (A) and orders of the engine (E). The full wording stands in the head of each order.

### Foundation (A)

| ID | Title | Needs | May run beside | Model | Second reader | Size |
|---|---|---|---|---|---|---|
| A-01 | [The base lists](A-01-base-lists.md) | the thin slice (done); the engine at its first version, to which the lead has moved the pin of `museum.json` | nothing: every other order of this folder waits for it | Sonnet | no | 14 periods, 7 lands, 24 holders, 32 sources |
| A-01a | [The outline of the country and its provinces](A-01a-outline-and-provinces.md) | A-01; E-09; lines for the shapes of Algeria in the harvest (asked by A-01) | A-08; both write `ingest/order.json` only when they import, and this order imports the step `base` alone | Sonnet | yes | 69 provinces, one outline |
| A-02 | [Places: the gazetteer](A-02-places.md) | A-01a; E-01; the state GROWING, FINAL or HANDED OVER of the harvest (“Read the state first” of this folder's README); the lines of `index/` (asked by … | A-08; both write `ingest/order.json` (“Files that several orders write”) | Sonnet | no | estimated 1,400 to 10,000 records, from the four counts of the engine's `contracts/places.md`, … |
| A-03 | [islam.museum's records of this land](A-03-islam-museum-records.md) | A-02; E-02 | A-08; both write `ingest/order.json` (“Files that several orders write”) | Haiku | no | estimated 100 to 1,100 records, from the four counts of the engine's `contracts/im.md` (472, 1,085, … |
| A-04 | [States, rulers, persons, events and works](A-04-states-rulers-persons.md) | A-03; E-03; the lines of `index/` | A-08; both write `ingest/order.json` (“Files that several orders write”) | Sonnet | yes | estimated 5,000 to 25,000 records; the step stops above 80,000. Counted here: 15 states in the … |
| A-05 | [Objects abroad and at home](A-05-objects.md) | A-04; E-13; lines of at least one holder in the harvest | A-08; both write `ingest/order.json` (“Files that several orders write”) | Sonnet | yes | not measured: the harvest has no line for Algeria. The order runs for the holders that have lines … |
| A-06 | [Pictures](A-06-pictures.md) | A-05; E-14 | A-07 and A-08; all three write `ingest/order.json` (“Files that several orders write”) | Sonnet for the import; Opus for every look | yes | not measured: the number of pictures is what the manifest holds for the holders of A-05 and for … |
| A-07 | [Roads across the Sahara and along the coast](A-07-routes.md) | A-02; E-12 | A-03 to A-06 and A-08; all write `ingest/order.json` (“Files that several orders write”) | Sonnet | no | 10 roads by hand |
| A-08 | [The library and the inscriptions](A-08-library-and-inscriptions.md) | A-01; E-10; E-11 | A-01a to A-07; all write `ingest/order.json` (“Files that several orders write”) | Sonnet | yes | 48 old books |
| A-08a | [Open sources for the framed pages](A-08a-open-sources-for-the-framed-pages.md) | A-01 | every other order of group A; it changes no record | Opus | yes | 52 pages, 150 needed accounts |
| A-09 | [Flags, gaps, and who writes what](A-09-flags-and-gaps.md) | A-02, A-03, A-04, A-05, A-06, A-07, A-08 | nothing: nobody writes an account before it is merged | Opus | yes | every flagged record and 200 others; one table of accounts for the orders of texts |

### Content (B)

| ID | Title | Needs | May run beside | Model | Second reader | Size |
|---|---|---|---|---|---|---|
| A-10 | [The first people](A-10-first-people.md) | A-09 | group B, where no “Needs” stands between; it shares `ingest/own-manifest.jsonl` and `site/addresses.lock` … | Opus | no | one text; 6 names; its accounts |
| A-11 | [The painted and engraved Sahara](A-11-painted-and-engraved-sahara.md) | A-09 | group B, where no “Needs” stands between; it shares `ingest/own-manifest.jsonl` and `site/addresses.lock` … | Opus | no | one text; 4 names; its accounts |
| A-12 | [Punic ports and Numidian kings](A-12-punic-ports-and-numidian-kings.md) | A-09 | group B, where no “Needs” stands between; it shares `ingest/own-manifest.jsonl` and `site/addresses.lock` … | Opus | no | one text; 16 names; its accounts |
| A-13 | [Roman Africa](A-13-roman-africa.md) | A-09 | group B, where no “Needs” stands between; it shares `ingest/own-manifest.jsonl` and `site/addresses.lock` … | Opus | no | one text; 18 names; its accounts |
| A-14 | [Vandals, Byzantines and the kingdoms of the interior](A-14-vandals-byzantines-kingdoms.md) | A-09 | group B, where no “Needs” stands between; it shares `ingest/own-manifest.jsonl` and `site/addresses.lock` … | Opus | no | one text; 9 names; its accounts |
| A-15 | [The coming of Islam and the first Muslim century](A-15-coming-of-islam-and-first-muslim-century.md) | A-09 | group B, where no “Needs” stands between; it shares `ingest/own-manifest.jsonl` and `site/addresses.lock` … | Opus | no | one text; 10 names; its accounts |
| A-16 | [The Rustamids of Tahert and their neighbours](A-16-rustamids-of-tahert-and-their-neighbours.md) | A-09 | group B, where no “Needs” stands between; it shares `ingest/own-manifest.jsonl` and `site/addresses.lock` … | Opus | no | one text; 3 names; its accounts |
| A-17 | [Fatimids, Zirids and Hammadids](A-17-fatimids-zirids-and-hammadids.md) | A-09 | group B, where no “Needs” stands between; it shares `ingest/own-manifest.jsonl` and `site/addresses.lock` … | Opus | no | one text; 13 names; its accounts |
| A-18 | [Almoravids and Almohads](A-18-almoravids-and-almohads.md) | A-09 | group B, where no “Needs” stands between; it shares `ingest/own-manifest.jsonl` and `site/addresses.lock` … | Opus | no | one text; 4 names; its accounts |
| A-19 | [The Zayyanids of Tlemcen and their neighbours](A-19-zayyanids-of-tlemcen-and-their-neighbours.md) | A-09 | group B, where no “Needs” stands between; it shares `ingest/own-manifest.jsonl` and `site/addresses.lock` … | Opus | no | one text; 8 names; its accounts |
| A-19a | [The Regency of Algiers](A-19a-regency-of-algiers.md) | A-09 | group B, where no “Needs” stands between; it shares `ingest/own-manifest.jsonl` and `site/addresses.lock` … | Opus | no | one text; 17 names; its accounts |
| A-19b | [French rule](A-19b-french-rule.md) | A-09 | group B, where no “Needs” stands between; it shares `ingest/own-manifest.jsonl` and `site/addresses.lock` … | Opus | no | one text; 16 names; its accounts |
| A-19c | [The war of independence](A-19c-war-of-independence.md) | A-09 | group B, where no “Needs” stands between; it shares `ingest/own-manifest.jsonl` and `site/addresses.lock` … | Opus | no | one text; 13 names; its accounts |
| A-19d | [Independent Algeria](A-19d-independent-algeria.md) | A-09 | group B, where no “Needs” stands between; it shares `ingest/own-manifest.jsonl` and `site/addresses.lock` … | Opus | no | one text; 20 names; its accounts |
| A-20 | [The coast and the Tell](A-20-coast-and-tell.md) | A-09 | group B, where no “Needs” stands between; it shares `ingest/own-manifest.jsonl` and `site/addresses.lock` … | Opus | no | one text; 10 names; its accounts |
| A-21 | [Kabylia](A-21-kabylia.md) | A-09 | group B, where no “Needs” stands between; it shares `ingest/own-manifest.jsonl` and `site/addresses.lock` … | Opus | no | one text; 8 names; its accounts |
| A-22 | [The Aurès and the east](A-22-aures-and-east.md) | A-09 | group B, where no “Needs” stands between; it shares `ingest/own-manifest.jsonl` and `site/addresses.lock` … | Opus | no | one text; 14 names; its accounts |
| A-23 | [The west, with Oran and Tlemcen](A-23-west.md) | A-09 | group B, where no “Needs” stands between; it shares `ingest/own-manifest.jsonl` and `site/addresses.lock` … | Opus | no | one text; 9 names; its accounts |
| A-24 | [The High Plateaux](A-24-high-plateaux.md) | A-09 | group B, where no “Needs” stands between; it shares `ingest/own-manifest.jsonl` and `site/addresses.lock` … | Opus | no | one text; 9 names; its accounts |
| A-25 | [The Saharan Atlas and the northern oases](A-25-saharan-atlas-and-northern-oases.md) | A-09 | group B, where no “Needs” stands between; it shares `ingest/own-manifest.jsonl` and `site/addresses.lock` … | Opus | no | one text; 16 names; its accounts |
| A-26 | [The deep Sahara](A-26-deep-sahara.md) | A-09 | group B, where no “Needs” stands between; it shares `ingest/own-manifest.jsonl` and `site/addresses.lock` … | Opus | no | one text; 17 names; its accounts |
| A-30a | [Mozabites, Kabyles, Chaouis, Tuareg](A-30a-mozabites-kabyles-chaouis-tuareg.md) | A-09; A-04; A-08a | group B, where no “Needs” stands between, but not A-30b, A-30c and A-54b: these four run one after the other, … | Opus; both readers Opus or one Sonnet | yes | 4 pages |
| A-30b | [Chaamba, Black Algerians of the oases, Algerians in France, Sahrawi refugees](A-30b-chaamba-oases-france-sahrawi.md) | A-30a; A-08a | group B, where no “Needs” stands between, but not A-30a, A-30c and A-54b | Opus; both readers Opus or one Sonnet | yes | 4 pages |
| A-30c | [Jews of Algeria, Europeans of Algeria, harkis, and the leaving of 1962](A-30c-jews-europeans-harkis.md) | A-30b; A-19c; A-08a | group B, where no “Needs” stands between, but not A-30a, A-30b and A-54b | Opus; both readers Opus or one Sonnet | yes | 4 pages, 1 card |
| A-31 | [Scripts and languages](A-31-scripts-and-languages.md) | A-09; A-08 | group B, where no “Needs” stands between; it shares `ingest/order.json` and `site/addresses.lock` (“Files … | Opus; the second comparison of strings Sonnet | yes | 12 languages and 4 scripts, counted in the table of step 2 |
| A-40 | [The first story, and the choice of nineteen](A-40-stories.md) | A-09; A-07 for the roads | group B, where no “Needs” stands between; it shares `site/addresses.lock` (“Files that several orders write”) | Opus | no | 1 story and a list of 30 candidates; the floor of `museum.json` is 20 stories, so 19 are chosen |
| A-40a | [The stories 1 to 6](A-40a-stories-1-to-6.md) | A-40 | group B, where no “Needs” stands between, the other two orders of stories among them; it shares … | Opus | no | Six stories of 600 to 1,200 words, each with five to eight parts |
| A-40b | [The stories 7 to 12](A-40b-stories-7-to-12.md) | A-40 | group B, where no “Needs” stands between, the other two orders of stories among them; it shares … | Opus | no | Six stories of 600 to 1,200 words, each with five to eight parts |
| A-40c | [The stories 13 to 19](A-40c-stories-13-to-19.md) | A-40 | group B, where no “Needs” stands between, the other two orders of stories among them; it shares … | Opus | no | Seven stories of 600 to 1,200 words, each with five to eight parts |
| A-50a | [The French taking of the country; land, law and status](A-50a-the-taking-of-the-country.md) | A-09; A-19b; A-08a | group B, where no “Needs” stands between; with the framed orders it shares `schema/perspectives.json`, … | Opus; both readers Opus or one Sonnet | yes | 3 pages |
| A-50b | [May and June 1945; the nuclear tests in the Sahara](A-50b-1945-and-the-nuclear-tests.md) | A-50a; A-19b; A-08a | group B, where no “Needs” stands between; with the framed orders it shares `schema/perspectives.json`, … | Opus; both readers Opus or one Sonnet | yes | 2 pages, 1 card |
| A-50c | [The war of independence; torture and executions; the camps](A-50c-the-war-of-independence.md) | A-50b; A-19c; A-08a | group B, where no “Needs” stands between; with the framed orders it shares `schema/perspectives.json`, … | Opus; both readers Opus or one Sonnet | yes | 3 pages, 2 cards |
| A-50d | [Algiers, Philippeville, Melouza, Paris, Oran, and the armed settlers and officers](A-50d-acts-that-each-side-tells-differently.md) | A-50c; A-08a | group B, where no “Needs” stands between; with the framed orders it shares `schema/perspectives.json`, … | Opus; both readers Opus or one Sonnet | yes | 6 pages |
| A-50e | [October 1988, Kabylia, the M'zab, and the movement of 2019](A-50e-1988-kabylia-mzab-2019.md) | A-09; A-19d; A-30a; A-30b; A-08a | group B, where no “Needs” stands between; with the framed orders it shares `schema/perspectives.json`, … | Opus; both readers Opus or one Sonnet | yes | 6 pages |
| A-50f | [Corsairs and captives; the slave trade across the Sahara](A-50f-corsairs-and-the-slave-trade.md) | A-19a; A-26; A-30b; A-08a | group B, where no “Needs” stands between; with the framed orders it shares `schema/perspectives.json`, … | Opus; both readers Opus or one Sonnet | yes | 2 pages |
| A-51 | [The border with Morocco, and Western Sahara](A-51-border-and-western-sahara.md) | A-09; A-19d; A-08a | group B, where no “Needs” stands between; with the framed orders it shares `schema/perspectives.json`, … | Opus; both readers Opus or one Sonnet | yes | 4 pages |
| A-52 | [The vote of December 1991 and the years after it](A-52-the-years-1992-to-2002.md) | A-50e; A-08a | group B, where no “Needs” stands between; with the framed orders it shares `schema/perspectives.json`, … | Opus; both readers Opus or one Sonnet | yes | 3 pages, 1 card |
| A-53 | [Peoples that the frames do not name](A-53-peoples-without-a-label.md) | A-30a, A-30b, A-30c, A-54b, A-31, A-08a | group B, where no “Needs” stands between, but not A-30a, A-30b, A-30c and A-54b, whose list it writes too | Opus; both readers Opus or one Sonnet | yes | at most 6 pages |
| A-54a | [The queen of the Aurès, Augustine, two saints, and the kings as ancestors](A-54a-queen-augustine-saints-kings.md) | A-09; A-12, A-13, A-15, A-19; A-30a; A-08a | group B, where no “Needs” stands between; with the framed orders it shares `schema/perspectives.json`, … | Opus; both readers Opus or one Sonnet | yes | 5 pages, 2 cards |
| A-54b | [The Ibadis today, and the paintings of the Tassili](A-54b-ibadis-and-the-tassili.md) | A-30c; A-11; A-16; A-08a | group B, where no “Needs” stands between, but not A-30a, A-30b, A-30c and A-53, which write … | Opus; both readers Opus or one Sonnet | yes | 2 pages, 1 card |
| A-55 | [What was taken: skulls, a cannon, archives, objects](A-55-what-was-taken.md) | A-05; A-19b; A-19d; A-08a | group B, where no “Needs” stands between; with the framed orders it shares `schema/perspectives.json`, … | Opus; both readers Opus or one Sonnet | yes | 4 pages, 1 card |
| A-60 | [The moving map](A-60-maps.md) | A-02; A-07; E-09; E-15; the pull request `design-repairs` of this museum, which brings `site/map-styles.json`; lines for the terrain, the ground … | every order of groups A and B after A-07; it changes no record | Sonnet; the reader Opus | yes | frame `[-9, 18.5, 12.5, 37.8]` of `museum.json`, two archives (light and dark). By the engine's way … |
| A-61 | [Search in every script](A-61-search.md) | A-09; A-31 for the names of languages | group B, where no “Needs” stands between; no other order touches `schema/search.json` and … | Sonnet | no | 50 guides, 12 typed queries and 40 known people (`floors` of `museum.json`), and a list of 200 … |
| A-62 | [The graph, and the channels between two records](A-62-graph.md) | A-09 | group B, where no “Needs” stands between | Haiku | no | the number of records after A-09; limits 170,000 nodes and 340,000 relations (85% is 144,500 and … |
| A-63 | [The comb of the first page and the shares](A-63-combs-and-home.md) | A-10, A-11, A-12, A-13, A-14, A-15, A-16, A-17, A-18, A-19, A-19a, A-19b, A-19c, A-19d; A-20, A-21, A-22, A-23, A-24, A-25, A-26; A-30a, A-30b, … | A-40 to A-40c, A-50a to A-50f, A-51, A-52, A-54a, A-55, A-60, A-61, A-62 | Opus for the words; Sonnet for the templates | no | the 9 pages of `docs/engineering/03-information-architecture.md`, sections 2.1 to 2.9, the lists of … |
| A-64 | [The pages about the museum](A-64-about-the-museum.md) | A-06; A-08; A-09; A-60 for the credits of the maps | group B, where no “Needs” stands between; no other order writes `site/templates/about.ts` | Opus; the reader Opus | yes | 9 pages, counted from section 2.34 of the information architecture (`/about/` and eight below it) |
| A-65 | [The lines of the provinces](A-65-lines-of-the-provinces.md) | A-02; A-05; A-09 | group B, where no “Needs” stands between; no other order of this group writes `ingest/unit-lines.json`. As … | Opus; the reader Sonnet | yes | 966 entries |

### Opening and after (C)

| ID | Title | Needs | May run beside | Model | Second reader | Size |
|---|---|---|---|---|---|---|
| A-70 | [Every screen and every reader](A-70-every-screen-and-reader.md) | all of group B: A-10 to A-19d, A-20 to A-26, A-30a to A-30c, A-31, A-40 to A-40c, A-50a to A-55, A-60 to A-65 | nothing: it reads and repairs the whole site | Sonnet; Opus for what a screen reader hears | no | six screens by two themes by 38 pages: 456 looks (35 page types counted in section 2 of the … |
| A-71 | [Ready to open](A-71-ready-to-open.md) | A-70, which needs all of group B: A-10 to A-19d, A-20 to A-26, A-30a to A-30c, A-31, A-40 to A-40c, A-50a to A-55, A-60 to A-65 | nothing | Sonnet; the reader Opus | yes | 8 journeys, one list of launch checks, 21 shared subjects of the registry |
| A-72 | [The first days](A-72-the-first-days.md) | A-71; the founder's first deploy to production | A-81 | Sonnet | no | one deploy; a second one of at most 50 changed files |
| A-80 | [The harvest is FINAL: the import again](A-80-the-harvest-is-final.md) | A-09; A-65; the state FINAL in `HARVEST-STATUS.md`. Its last step, `check:launch`, needs the orders that fill the floors: A-10 to A-19d, A-20 to … | nothing; A-70 to A-72 wait for it when it starts first | Sonnet; Opus for the looks and the reader | yes | the difference between the count of that day and the counts in the pull requests of A-01a to A-08 |
| A-81 | [A second language: a proof on ten pages](A-81-second-language.md) | A-63; the answer to question 1 of the README | A-72; A-80 | Opus; the reader Opus, and a person who speaks the language … | yes | 10 pages and the strings of `site/strings/en.json` (counted on the day) |

## What can run at the same time

- **First A-01, alone:** it needs no harvest. **A-08** may follow at once, once E-10 and E-11 are merged, with the books that are read by their pages. **A-08a** needs only A-01, runs beside every other order of the group, and comes before every framed page.
- **A-01a waits for the shapes of the country,** and A-02 to A-06 run one after the other behind it, because each reads the records of the one before. A-07 follows A-02. All of them write `ingest/order.json`: whoever merges second runs the import again on the new `main`.
- **A-09 stands alone.** Nobody writes an account before it is merged.
- **After A-09 the orders of periods, lands, languages and frames run beside each other.** Each touches its own texts; “Files that several orders write” says who waits.
- **A-30a, A-30b, A-30c, A-54b and A-53 run one after the other,** because all five write `ingest/selected/communities.json`. A-50a, A-50b, A-50c, A-50d and A-50f share `ingest/selected/violence.json`: A-50a to A-50d go in their order, and A-50f merges `main` first.
- **Good first orders of group B:** A-16 and A-17 (the slice is their base), A-24 and A-25, A-30a (the example page of kind D), A-31.
- **A-65 as late as it can,** because every new record can turn a “none” into a line. A-63 after all periods and lands. A-64 after A-60.
- **A-70, A-71 and A-72 stand at the end, one after the other.** A-80 runs when the harvest is FINAL, but not while A-70 or A-71 is open.
- **The machine is shared:** one full build or one import at a time on it. Writing and reading can go on beside.

## Open for the founder

Two questions. The founder's decisions of 26 December 2026 are not asked again; the seven sentences of section 4 of the frames, the name of the party of 1989 to 1992
among them, are decided, and so is it that no map draws a border (decision E30). Until an answer is there, the stricter reading holds.

| No. | Question | Answers to choose from | Waits | Until the answer |
|---|---|---|---|---|
| 1 | Which language comes first after English? The concept names none. | (a) Arabic: our advice, because most visitors from the country read it. (b) Kabyle or Tamazight. (c) French. (d) None before the museum has been open for some months. | A-81 | English alone; every name in its own scripts. |
| 2 | May somebody write to institutions and communities for their own published words (a society of the M'zab, a Tuareg association, families' associations, the national museums in Algiers)? Any contact is the founder's. | (a) The founder writes. (b) Nobody writes; only what is public is read. | nothing; the pages of A-30a to A-30c and A-54b go on with what is public | Links only. Nobody writes to anybody. A page on a community without its own account waits. |

## What is missing today

Counted from the tables of the framed orders by `python3 -I docs/work-orders/proof.py documents`: **52 framed pages, 6 could be written with what is in hand, 46 wait.**
They need 150 accounts. 40 are in hand: their text can be opened today. For 30 no document is known at all, 16 of them official positions of a state. The rest is known by its title and has to come.

This is a warning and no decision. A-08a looks for open texts for all of them, and step 2 of each order looks again (“An account that has no source”). Even if every document that is known today came,
12 pages would still wait for one that nobody knows yet:

| Order | Page | No document is known for |
|---|---|---|
| A-30a | `group/chaouis` | The Chaouis' own account |
| A-30b | `group/chaamba` | The Chaamba's own account |
| A-30b | `group/black-algerians-of-the-oases` | The Black Algerians of the oases' own account |
| A-50a | `event/caves-of-the-dahra` | Official position of France; The people of the Dahra's own account |
| A-50d | `event/killings-at-philippeville-1955` | Official position of France; The Europeans of Algeria's own account |
| A-50e | `event/m-zab-2013-to-2015` | Official position of Algeria; The Chaamba's own account; The Mozabites' own account |
| A-50f | `topic/slave-trade-across-the-sahara` | The Black Algerians of the oases' own account |
| A-51 | `event/border-war-of-1963` | Official position of Algeria; Official position of Morocco |
| A-51 | `event/expulsions-of-1975` | Academic consensus; Official position of Algeria; Official position of Morocco |
| A-54a | `topic/kings-of-numidia-as-ancestors` | As Amazigh tradition tells it |
| A-54b | `group/ibadis` | The Ibadis' own account |
| A-54b | `topic/paintings-of-the-tassili` | The Tuareg's own account |

## The shared subjects

The registry of the engine (`registry/subjects.json`) lists 21 subjects that `check:launch` asks of this museum. The ids are exact: no order ever makes a record under another
id for the same subject. A subject with its home in another museum has a short record here with `own`, a `tie`, and no account.

| Exact id | Home | Made by | `own` |
|---|---|---|---|
| `route/central-sahara-roads` | algeria | A-07 | none |
| `state/french-algeria` | algeria | A-04 | none |
| `state/hammadids` | algeria | A-04 | none |
| `state/mauretania` | algeria | A-04 | none |
| `state/numidia` | algeria | A-04 | none |
| `state/regency-of-algiers` | algeria | A-04 | none |
| `state/rustamids` | algeria | the slice, done | none |
| `state/zayyanids` | algeria | A-04 | none |
| `state/zirids` | algeria | A-04 | none |
| `state/abbasid-caliphate` | iraq | A-04 | `own: "iraq"` |
| `state/almohads` | morocco | A-04 | `own: "morocco"` |
| `state/almoravids` | morocco | A-04 | `own: "morocco"` |
| `state/byzantine-empire` | turkey | A-04 | `own: "turkey"` |
| `state/fatimid-caliphate` | egypt | A-04 | `own: "egypt"` |
| `state/marinids` | morocco | A-04 | `own: "morocco"` |
| `state/ottoman-empire` | turkey | A-04 | `own: "turkey"` |
| `state/umayyad-caliphate` | syria | A-04 | `own: "syria"` |
| `topic/arabic-script` | im | A-04 | `own: "im"` |
| `state/roman-empire` | no museum | A-04 | none: told here as our own |
| `topic/libyco-berber` | no museum | A-31 | none: told here as our own |
| `topic/tifinagh` | no museum | A-31 | none: told here as our own |

The accounts of the states at home here belong to the order of their period.

## What Algeria's harvest is asked for

A-01 sends this list to `ground-work`, word for word. Nobody starts, plans or edits a harvest here.

1. Wikidata: every item with country Algeria (Q262) and every item that these orders name, in `entities` files, and the lists of `index/` (gazetteer, must-not-miss) with a manifest line for each file.
2. Shapes of Algeria and its provinces under an open licence (geoBoundaries with the licence of each file, Natural Earth); Law no. 26-06 of 4 April 2026 on the 69 provinces, Official Journal of Algeria no. 25 of 5 April 2026 (joradp.dz).
3. Pleiades and al-Thurayya; Copernicus DEM, ESA WorldCover and the OpenStreetMap extract for the frame -9 to 12.5 east, 18.5 to 37.8 north; the lines of Itiner-e in Algeria.
4. Museum records whose place is in Algeria: the Met, Cleveland, Walters, Chicago, Minneapolis, the National Gallery of Art, the Smithsonian, Wellcome, the Rijksmuseum (data only), the coin cabinet of Berlin (coins of Numidia, Mauretania, Tahert, the Hammadids, the Zayyanids, Algiers); the terms of Princeton in writing.
5. Wikimedia Commons, by sets: Tassili, Timgad, Djémila, Tipasa, Tlemcen, the Qal'a of the Banu Hammad, the M'zab, the Casbah, the jedars, Medracen.
6. Whole scans with title page and page index of the 48 old books in the table of A-08, first those that several orders name: Ibn Khaldun volumes 2 to 4, Yahya Ibn Khaldun 1904, Marçais 1903, Beylié 1909, Ballu 1894, Duveyrier 1864, Barth 1857, Hanoteau and Letourneux 1872, Masqueray 1886.
7. Free editions that were not found: Victor of Vita in translation; Gsell, Monuments antiques and Atlas archéologique; Haedo; Boulifa; Beaussier's dictionary; de Foucauld's Touareg poems; Ibn Battuta in French; Flamand, Les pierres écrites; the reports of the commissions of 1833 and 1834.
8. The Official Journal of Algeria: the constitutions of 1963, 1976, 1989, 1996, 2016 and 2020; the decrees of 1992 and the law of 1999; Law no. 02-03 of 10 April 2002; the Charter of 2005 (no. 55 of 2005) and Ordinance no. 06-01 (no. 11 of 2006); the treaty of 15 June 1972 with Morocco (no. 48 of 1973); Law no. 26-10 of 12 May 2026 on French rule (no. 37 of 2026). Beside it, from any open host: the preliminary report of the commission led by Mohand Issad on Kabylia, July 2001; President Bendjedid's address of 10 October 1988; the president's words of July 2020 on the return of the skulls; any statement of Algeria on Oran 1962, Melouza 1957, the war of 1963, the expulsions of 1975 and the M'zab of 2013 to 2015.
9. French laws and reports, which refused our programs (legifrance): the laws of 18 October 1999, 23 February 2005, 5 January 2010 and 23 February 2022; the report on 17 October 1961 of 1998; the report of Benjamin Stora of January 2021; the judgments of the High Military Tribunal of 13 April and 23 May 1962; the order of the French judges on Tibhirine; any statement of the French state on the taking of the country from 1830, the camps of the war and Philippeville. Morocco: the publication of the border treaty in its official bulletin of 1992, and its statements on 1963 and 1975.
10. Papers of the United Nations, for the founder's list, each checked on its first page: General Assembly resolutions 1573 (XV), 1724 (XVI), 3458 (XXX) and 34/37; the latest resolution of the Security Council and the last report of the Secretary-General on Western Sahara; the Moroccan initiative of 11 April 2007 (S/2007/206); CCPR/C/79/Add.95, CCPR/C/DZA/CO/3 and CCPR/C/DZA/CO/4; the last report of the Working Group on Enforced or Involuntary Disappearances with its part on Algeria.
11. Published sources of the communities themselves: Mozabites and Ibadis of today, Kabyles, Chaouis, Tuareg of the Hoggar, Chaamba, Black Algerians of the oases, Jews and Europeans of Algeria, harkis and their families, Algerians in France, Sahrawi refugees, families of the victims and of the disappeared, the people of Reggane and of the Dahra. By name: the pages of the Tourath Association of Ghardaïa on the Ibadis of Algeria; the platform of El Kseur of 11 June 2001; the testament of Christian de Chergé and the statement of the bishops of Algeria of 27 January 2018; the texts of the associations of harki families on their history; the calls of the associations of Algerians in France for 17 October.
12. Open studies (CC BY or CC BY-SA) on: Aïn Boucherit and Aïn Hanech; the dating of the Tassili paintings; the jedars; May 1945; the camps and torture; the counts of the dead of 1954 to 1962; 17 October 1961; the nuclear tests; the slave trade across the Sahara; captives on both shores; the archives. By name, where a free or a readable copy exists: the articles on the M'zab and the Mozabites in the Encyclopédie berbère, journals.openedition.org; the articles on Kabylia and the Kabyles in the Encyclopédie berbère; the articles on the Aurès and the Chaouis in the Encyclopédie berbère; Jeremy Keenan, The Tuareg: People of Ahaggar, 1977; the article on the Chaamba in the Encyclopédie berbère, if it has one; Judith Scheele, Smugglers and Saints of the Sahara, 2012; Abdelmalek Sayad, La double absence, 1999; Elena Fiddian-Qasmiyeh, The Ideal Refugees, 2014; Joshua Schreier, Arabs of the Jewish Faith, 2010, and Sarah Abrevaya Stein, Saharan Jews and the Fate of French Algeria, 2014; Jean-Jacques Jordi, 1962: l'arrivée des Pieds-Noirs, 1995; François-Xavier Hautreux, La guerre d'Algérie des harkis, 2013, and Charles-Robert Ageron, “Le drame des harkis”, Vingtième Siècle, 2000; Yann Scioldo-Zürcher, Devenir métropolitain, 2010, and Benjamin Stora, Les trois exils: Juifs d'Algérie, 2006; William Gallois, A History of Violence in the Early Algerian Colony, 2013; Benjamin Claude Brower, A Desert Named Peace, 2009, and Kamel Kateb, Européens, « indigènes » et juifs en Algérie, 2001; Didier Guignard, L'abus de pouvoir dans l'Algérie coloniale, 2010, and Laure Blévis on citizenship in colonial Algeria, Droit et société 48, 2001; Jean-Pierre Peyroulou, the article on Sétif and Guelma in the online encyclopedia of mass violence of Sciences Po, 2008; also, when it can be read, the author's book Guelma, 1945, 2009; Roxanne Panchasi, “No Hiroshima in Africa”, History of the Present, 2019; Sylvie Thénault, Histoire de la guerre d'indépendance algérienne, 2005; Raphaëlle Branche, La torture et l'armée pendant la guerre d'Algérie, 2001; Michel Cornaton, Les camps de regroupement de la guerre d'Algérie, 1967, and Fabien Sacriste, Les camps de regroupement en Algérie, 2022; Claire Mauss-Copeaux, Algérie, 20 août 1955, 2011; Gilbert Meynier, Histoire intérieure du FLN, 2002; Jim House and Neil MacMaster, Paris 1961, 2006; Jean-Jacques Jordi, Un silence d'État, 2011, and Guy Pervillé, Oran, 5 juillet 1962, 2014; James McDougall, A History of Algeria, 2017; Jane Goodman, Berber Culture on the World Stage, 2005; International Crisis Group, Algeria's South: Trouble's Bellwether, 2016 (a report of an organisation: say so); Thomas Serres, The Suspended Disaster, 2023; Daniel Hershenzon, The Captive Sea, 2018; Benjamin Claude Brower, “Rethinking Abolition in Algeria”, Cahiers d'études africaines 195, 2009; Alf Andrew Heggoy, “Colonial Origins of the Algerian-Moroccan Border Conflict of October 1963”, African Studies Review, 1970; Karen Farsoun and Jim Paul, “War in the Sahara: 1963”, MERIP Reports 45, 1976; Stephen Zunes and Jacob Mundy, Western Sahara, 2010; Luis Martinez, La guerre civile en Algérie, 1998, and James McDougall, A History of Algeria, 2017; Jacob Mundy, Imaginative Geographies of Algerian Violence, 2015; John Kiser, The Monks of Tibhirine, 2002; Abdelmajid Hannoum, Colonial Histories, Post-Colonial Memories: The Legend of the Kahina, 2001; Peter Brown, Augustine of Hippo, 1967; Vincent Cornell, The Way of Abu Madyan, 1996; the article on al-Tha'alibi in the Encyclopaedia of Islam; James McDougall, History and the Culture of Nationalism in Algeria, 2006; Mercier and others on the dating of the deposits beside the paintings of the Tassili, Quaternary Geochronology, 2012; Ali Farid Belkadi, Boubaghla, 2014, by the historian who found the remains in Paris; and the report no. 239 (2020-2021) of the French Senate, at senat.fr, for the core; Todd Shepard, “Of Sovereignty”: Disputed Archives, American Historical Review, 2015; Nabila Oulebsir, Les usages du patrimoine, 2004.
13. Typefaces with their licence files (all SIL OFL): Noto Sans Tifinagh (also for Libyco-Berber), Noto Sans Phoenician for Punic, Noto Serif Hebrew. The museum has files for Latin and Arabic letters only.
14. Free word lists and dictionaries of Kabyle, Chaoui, Mozabite, Tamahaq and Algerian Arabic; census tables by province from the national office of statistics.

## Passages that several orders share

An order points to a passage by its heading. The passage then belongs to the order, word for word.

### How a website is opened

The founder decided on 27 December 2026 that every website is opened in Chrome on their Mac, single pages and large collections alike.

- **In Chrome, with the browser tools.** No API of a website, no `curl`, no `wget`, no script that asks a website for pages, and no header of our own: Chrome sends its own.
- **`https://<host>/robots.txt` first,** in Chrome too, and written down with its day. **It no longer closes a site to a visit in Chrome:** the founder decided on 27 December 2026, in this project's own chat, that sites whose `robots.txt` turns AI readers or programs away may be visited in Chrome on their Mac, and files downloaded from them, under their authority. It still binds every script and program, without exception. Where an order says that a host is "closed to us" because of its `robots.txt` or names `schema/closed-sites.json`, this line goes before it. Go gently there: one page at a time, only the pages that a named account needs, never a whole collection.
- **No login, no paywall, no bot check, no CAPTCHA.** Where one appears, or the site refuses the page (403), the page is closed to us, and no other way in is tried: write it down and go on. The licence of a file still decides whether it is published or only cited.
- **An AI is never denied.** If a site or a person asks whether an AI is at work, the answer is yes.
- **Tabs of your own,** closed when you are done. One session at a time works in the browser: ask for it by the mailbox. Never sign out, never change an account.
- **A download goes through Chrome too,** books included: the founder agreed to it on 27 December 2026. Only a work that is free to download and that its licence or its age lets us keep; no pirate copy; nothing that the manifests, the catalogue or the queues of the ground work already hold. The file goes from the download folder to `MUSEUM_OWN_RAW`, with its line in the manifest.
- **A scan without a text layer is read with Apple Vision** on the Mac, with `country-museums/tools/ocr_book.py`, one book at a time. The ground work reads its books on the same Mac: ask it by the mailbox before you start.
- **A large collection is the ground work's.** Its own downloads go on by script (the founder, 27 December 2026: "Keep downloads running"). Ask it by the mailbox for what is missing, write the request into `QUESTIONS.md`, and go on with what the harvest already holds.

This passage stands above every other line of these orders that speaks of opening a page.

### The engine

```sh
npm run engine
```

It fetches the version that `museum.json` names. Then the commands of `package.json` and `node .engine/bin/museum.ts <command>` run. **If it stops, stop and tell.** The pin
(`engine.ref`, `engine.sha`) is moved by the lead for all museums together: no order changes it. `museum <command>` in an order means `node .engine/bin/museum.ts <command>`.

### Work folders

Every command that imports needs these. `<id>` is the order's id in small letters, for example `a-02`.

```sh
export MUSEUM_WORK=/Volumes/country-build/work/<id>/algeria
export MUSEUM_RAW=/Volumes/LaCie/algeria-museum-raw
export MUSEUM_OWN_RAW=/Volumes/country-build/work/algeria/own
export MUSEUM_PRIVATE=/Volumes/LaCie/country-museums/private
export PLAYWRIGHT_SKIP_BROWSER_GC=1
mkdir -p "$MUSEUM_WORK"
```

- `MUSEUM_RAW` is read only. Nothing is ever written, moved or deleted there. On 26 December 2026 the folder did not exist.
- `MUSEUM_OWN_RAW` holds the 40 files that `ingest/own-manifest.jsonl` names. A-01 checks them.
- `MUSEUM_PRIVATE` holds three lists, and is read by the engine's tools alone. Never open, print or copy a file of it.

### Count the harvest

The later line of a path wins. The command prints number, source, kind and licence class, and then the sum.

```sh
timeout 60 python3 -I -c '
import json,glob,os,collections,sys
last={}
for f in sorted(glob.glob(sys.argv[1]+"/manifests/harvest_manifest*.jsonl")):
    if os.path.basename(f).startswith("._"): continue
    for l in open(f,encoding="utf-8"):
        if l.strip():
            d=json.loads(l); last[d.get("local_path")]=d
c=collections.Counter((d.get("source"),d.get("kind"),d.get("license_class")) for d in last.values())
for k,n in sorted(c.items(),key=lambda x:str(x[0])): print(n,*k,sep="\t")
print(len(last),"paths")' /Volumes/LaCie/algeria-museum-raw
```

### Read the state first

```sh
grep -n -i algeria /Volumes/LaCie/country-museums/HARVEST-STATUS.md
```

- **NOT STARTED:** only A-01, A-08 and A-08a run.
- **GROWING:** an order of group A runs with the sources that have lines. It lists the others under “Not here yet” in the pull request and sends the request. When lines come later, the same order is run again for that source alone: count, set the settings, plan, import, prove.
- **FINAL or HANDED OVER:** the same, and A-80 runs the whole folder of group A once more.

Write the state, the day and the count of paths at the head of the pull request. A new source never needs a new order: the rule stands in the order that names it.

### The seven lands

The 69 provinces lie in the seven lands like this. It is a choice of the museum by where the chief town lies, and it says so. A province that the law names and this table does
not gets the land of the province from which it was cut, and a line in the pull request.

| Land | Provinces |
|---|---|
| The coast and the Tell | Algiers, Blida, Boumerdès, Tipaza, Médéa, Aïn Defla, Chlef |
| Kabylia | Tizi Ouzou, Béjaïa, Bouïra |
| The Aurès and the east | Batna, Khenchela, Oum El Bouaghi, Tébessa, Bir El Ater, Barika, Constantine, Mila, Sétif, Jijel, Skikda, Annaba, El Tarf, Guelma, Souk Ahras |
| The west, with Oran and Tlemcen | Oran, Mostaganem, Relizane, Mascara, Sidi Bel Abbès, Aïn Témouchent, Tlemcen |
| The High Plateaux | Tiaret, Ksar Chellala, Tissemsilt, Djelfa, Aïn Oussera, Ksar El Boukhari, M'Sila, Boussaâda, Bordj Bou Arréridj, Saïda, El Bayadh, Naâma, El Aricha |
| The Saharan Atlas and the northern oases | Laghouat, Aflou, Messaad, El Abiodh Sidi Cheikh, Biskra, El Kantara, Ouled Djellal, El Oued, El M'Ghair, Touggourt, Ouargla, Ghardaïa, El Meniaa, Béchar, Béni Abbès |
| The deep Sahara | Adrar, Timimoun, Bordj Badji Mokhtar, In Salah, In Guezzam, Tamanrasset, Illizi, Djanet, Tindouf |

The names are those of the article “Provinces of Algeria” of the English Wikipedia (revision 1391916681). The lands are equals, and stand in this order everywhere.

### A book that is queued

An order names a book by its number at archive.org, from the table of A-08.

1. Look first whether the harvest has it: `grep -l <number> "$MUSEUM_RAW"/manifests/*.jsonl`.
2. If not, **read the single pages that the text needs** at `https://archive.org/details/<number>`, and cite them by their printed page. The page that was opened gets its line in
   `ingest/own-manifest.jsonl` and its file in `MUSEUM_OWN_RAW`. Never fetch a whole book.
3. A **whole** book, for a table, an index or many pages, is asked of `ground-work`.
4. **No order waits for one book.** A sentence that only that book carries is left out, and the pull request names it.

### A page outside the harvest

- The host's `robots.txt` is read first, in one command, and its answer looked at. The page is fetched in a **later** command, never in the same one. The program names itself with a general name and gives no personal detail.
- A host that disallows our programs by name, or every program but named search engines, is cited by link only, and no statement is taken from it.
- **Closed to us:** `un.org`, `documents.un.org`, `undocs.org`, `whc.unesco.org`, `persee.fr`, `hal.science`, `shs.hal.science`, and the hosts of `schema/closed-sites.json`. `legifrance.gouv.fr` and `gallica.bnf.fr` refused our programs on 26 December 2026.
- **Papers of the United Nations:** the founder saves them by hand from a list that the ground work keeps. An order asks for a paper by its number and never waits for it: the page tells what it can without the paper, and its closing part names the gap. A finding may stand on a page through another open source that prints it; the page then names both.
- On wikipedia.org and wikidata.org single pages are read, never the search or the API.

### Ask the ground work

One message for one order, with everything that it lacks, by the script of the mailbox:

```sh
python3 /Volumes/LaCie/country-museums/messages/mail.py send <your session's name> ground-work "Algeria, <id>: <what>" < request.md
```

Your session's name is the one that the session which leads this folder gave you; without one, hand the request to that session in the pull request.
The message names the exact file, set, item or paper, why the museum needs it, and the order that waits. Never start, stop or edit a job of the ground work.

### Run an import

1. `node .engine/bin/museum.ts private:check --on <today>`. If a list is missing, stop: an import without the lists does not run.
2. An id that an importer makes is read in the first plan and never guessed. Write the settings file of the order, and add its step to `ingest/order.json` at the place that the order names. The stages stand in this order: base, places, im, wikidata, objects, media, routes, library.
3. `node .engine/bin/museum.ts ingest --plan --blocked-report "$MUSEUM_WORK/blocked.json"`. Compare the plan with the numbers of the order. A plan writes no record.
4. The same command without `--plan`, with `--on <today, as 2027-01-05>`.
5. Read every new file in `ingest/reports/`. No report in the repository holds a caught name; `blocked.json` stays in the work folder and is never copied, quoted or committed.
6. Run the same import again. It must change no file (`git status --short` prints the same list).
7. Two readers look at new flags. Then `node .engine/bin/museum.ts flags:lock`, and commit `schema/flags.lock.json`.
8. `private:check --on <today>` once more, then `npm run check`; commit `ingest/reports/private-lists.json`. The report gives **one number** for all private lists together, and never an id or a name.
9. A row of `schema/former.json` is written **after** the import, because the import writes its own rows.

### The mark of the private lists

`ingest/reports/private-lists.json` holds one hash over the text files of `data/`, `content/`, `schema/`, `ingest/` and `site/`. **Every change in one of them makes the check `private-lists` fail until the mark is new.** So, in every order, before
`npm run check`:

```sh
node .engine/bin/museum.ts private:check --on <today, as 2027-01-05>
```

Commit the mark. After `main` was merged in, run it again. If it finds something it prints a number and no name: the number goes to the session that leads this folder, and nothing more is written anywhere.

### Who was left out

**Nobody can read from this repository who was left out.** No table, question, report, proof, commit message or pull request names a person without a record beside a reason, a number or a label, and none describes such a person. Persons without a record are one count, without a reason:
“persons without a record: 2”. States, places, monuments, objects and works may be named with what is missing.

### A repair of a record

A record under `data/` is never changed by hand. A wrong land, period, name or date is repaired where its importer reads it:

| The record comes from | The row stands in |
|---|---|
| `ingest/places` | `keep`, `leave_out` or `contested` of `ingest/places.json` |
| `ingest/wikidata` | `keep`, `leave_out` or `contested` of `ingest/wikidata.json` |
| an importer of objects | `places`, `home` or `elsewhere` of `ingest/objects.json` |
| a list by hand (`ingest/selected-…`) | that list in `ingest/selected/` |
| any of them, for one label, name, date or relation that a book or a page proves | `schema/record-fixes.json`, with its evidence (the keys stand in the engine's `tools/ingest/lib/fixes.ts`) |

`prov.by` of the record names its importer. Then run the import, and commit the settings and the changed records together. More than ten repairs of one kind are one fault of a setting:
write it as one row for `museum` into `docs/work-orders/QUESTIONS.md` instead.

### Files that several orders write

The engine's README has a part with this name; it binds. In this museum these files are shared:

| File | Orders | Rule |
|---|---|---|
| `ingest/order.json`, `ingest/stamps.json`, `ingest/state.json`, `schema/flags.lock.json` | A-01a to A-09, A-30a to A-31, A-50a to A-55, A-65, A-80, and an order that repairs a record | the later one merges `main`, keeps every step, and runs the import and `flags:lock` again; generated files are never merged by hand |
| `ingest/reports/private-lists.json` | every order that changes `data/`, `content/`, `schema/`, `ingest/` or `site/` | never merged by hand: merge `main`, then `private:check --on <today>` again |
| `ingest/frames.json` | A-52, A-54a, and any later order with a frame on a record of an importer | add rows |
| `ingest/own-manifest.jsonl` | every order that opens a page outside the harvest | add your lines at the end; change no other line |
| `schema/own-voice.json` | A-04 writes it; A-19c, A-19d, A-30a to A-31, A-50a to A-55, and any order that needs a settled name | add rows, sorted by name; when two orders changed it, merge row by row and keep both |
| `site/promises.json` | A-06, A-07, A-30a, A-31, A-60, A-62, and the first order that makes a page of a new family | change only your own key; `families` in the order of the file; after the build `node .engine/tools/deploy/smoke.mjs --files-only` names nothing that is missing |
| `docs/engineering/05-editorial-frames.md` | A-30b, A-50a, A-50b, A-50e, A-50f, A-52, A-53, A-54b | add the line of a new label to section 1; change nothing else |
| `site/templates/tools.ts`, `site/museum.ts` | A-60, A-62, A-63 | A-60 takes the old map out; A-62 changes `examples` alone; the later one merges `main` first |
| `schema/record-fixes.json` | A-02, A-04, A-52, A-54a, and an order that repairs a record | add rows, change no other row |
| `schema/former.json` | A-05, A-80 | add rows after the import; no row is ever taken out |
| `ingest/selected/communities.json`, `data/group/` | A-30a, A-30b, A-30c, A-54b, A-53 | one after the other, in this order |
| `ingest/selected/violence.json` | A-50a, A-50b, A-50c, A-50d, A-50f | one after the other |
| `ingest/maps.json` | A-01a, A-02, A-60 | each its own keys |
| `schema/admin.json`, `schema/areas.json` | A-01a, A-02 | one after the other |
| `ingest/places.json`, `ingest/wikidata.json` | A-02, A-04, A-09, A-31, then any repair | add rows, change no other row |
| `schema/sources.json`, `data/source/`, `ingest/stamps.json`, `ingest/state.json` | A-01, A-08, and every content order that cites a new source | add complete rows to the first; after `main` is merged in, `node .engine/bin/museum.ts ingest base` runs again and settles the others |
| `site/templates/record.ts` | A-60 (the link from a place to the map); A-30c, A-50b, A-50c, A-52, A-54a, A-54b, A-55 (rows of `CARDS`), A-65 | add rows; A-65 changes the page of a place alone |
| `schema/first-rank.json`, `schema/picture-links.json` | A-01, A-04, A-06 | one after the other |
| `schema/perspectives.json`, `content/reviews/pages.json` | A-30a to A-30c, A-50a to A-55 | add rows, change no other row |
| `site/addresses.lock` | every order that makes a page | never merged by hand: merge `main`, build, `addresses:lock` |
| `site/strings/en.json` | A-01, A-60, A-63, A-64, A-70 | add lines |
| `site/check-pages.json` | the first order that makes a page of the family `group`, `route` or `connections` (A-30a, A-07, A-62), A-60 (the map), A-70 | add rows |
| `docs/work-orders/STATE.md`, `docs/work-orders/QUESTIONS.md` | every order | its own line or row |

### The proofs that no command of the engine gives

`docs/work-orders/proof.py` stands beside this file, and `waiting.mjs`, which lists the pictures that wait for a look. Both read and change nothing. `proof.py` ends with 1 when something is
missing or outside its limits. Run them from the root of the museum:

```sh
python3 -I docs/work-orders/proof.py            # prints the list of its commands
python3 -I docs/work-orders/proof.py words 120-300 content/en/place/tahert.md
node docs/work-orders/waiting.mjs met            # the pictures of one source
```

- **Every length in these orders is counted by `proof.py words`:** without the head, the headings, the lines that begin with `::`, and the citations. `wc -w` counts all of these and is not used.
- **A source** in `proof.py cited` is one record of `data/source/`: ten articles of one encyclopedia are one source.
- **A table that “Done when” names** stands in `docs/work-orders/proof/`, in the file that the row names. Its last column holds the answer, and an empty last cell is an open row. Such a table names records by id. It holds no name of a private list and no name that the check `safety` catches.

### The look at a picture

- One rule decides for each picture: the engine's `tools/safety/pictures/rule.ts`. It passes a picture, refuses it or lets it wait. A picture that waits is not shown.
- It gets a look by a reader **who did not import it**, and by two readers where the rule asks for two.
- The look is written into `content/reviews/media.json`: the picture's id, `reader`, `date`, the answer (one of the rule's closed list), `saw` (the hash of the file that was looked at), and in at least 30 letters and five words what the picture shows; then `second`.
- After the looks: import again, `node .engine/tools/media/derive.ts`, `node .engine/tools/media/pack.ts`, `flags:lock`.
- Refused in this museum, always: a figure of a prophet or a Companion in the art of any tradition; a photograph of the dead, the wounded or the detained; the skulls; studio pictures of the colonial years that show a person as a “type”; weapons and explosions as decoration.

### Settled names that hold a refused word

The engine refuses sixteen words in the museum's own voice (its `schema/own-voice.json`: liberation, occupation, conquest, revolution, invasion and others), also in the label of a record. (a) An official name of a state, a party, an army, a treaty, a holiday or an institution that holds such a word goes into this museum's `schema/own-voice.json`, `{"names": [{"name": "<letter for letter>", "why": "<whose official name it is>"}]}`; A-04 writes the file, and a later order adds its row. (b) The label of an event that merely needs the word gets plain words by a row in `labels` of `schema/record-fixes.json`: who did what, where, when. (c) A name that a side gives to an event is no settled name: it stands inside that side's labelled account. (d) Such a word is not repeated in `left_to_others` of a page on which a settled name holds it.

### Records by hand

A record that no importer makes is written into a list `ingest/selected/<list>.json` and made by the step `{ "name": "<list>", "run": "selected", "stage": "<stage>", "list": "<list>" }`.
The shape is in the engine's `contracts/selected.md`; the slice's own list is `ingest/selected/first.json`. **It is complete:** `id`, `kind`, `label`, `desc`, `tie` with its source in `x.s.tie`,
`start` and `end` where the order gives years, `rel`, `src`; a source also `lic`, `publisher`, `url`. Every row of `src` names a manifest line or a place in a source that the museum has.
A person, an object, a monument, an event, a work, a group, a topic or a route that has no tie, no period, no area and no edge to a place gets no page, whatever text is written for it, and no
check says so (the engine's `site/lib/floor.ts`). So every order looks that `dist/<class>/<slug>/index.html` is there. No identifier is typed from memory: it is read from the file that stands beside it.
A hand record whose Wikidata number the museum already has is not written: the edges lead to the record that is there.

### A new source

`source/wikipedia-en` and `source/wikipedia-fr` are one row each for all articles, and are there: the title and the revision stand in the citation, with the address `/wiki/…`. Whoever cites something else adds a row to `schema/sources.json`, with an id
made from publisher and short title (`source/un-ga-1573`, `source/duveyrier-touareg-1864`), complete: `id`, `kind`, `label`, `desc`, `lic`, `url`, `publisher`, `facts`, `terms`. The licence is the true one of that source, and the words in `terms` read as the class in `lic`;
the check `schema` compares them. Then `node .engine/bin/museum.ts ingest base` makes the record that `cite/verify.py` reads, and `private:check` renews the mark.

### A text and its citations

- A text stands in `content/en/<class>/<slug>.md` with the head `by: <model>`, `written: <day>` and, after a correction, `revised: <model>, <day>`: for example `by: Claude Opus 5.6`.
- Every statement has `{cite:<source> <place>}`: a printed page, an item number, or an article with its revision. `uv run python .engine/tools/cite/verify.py <the text>` writes `<slug>.cites.json` beside it. A sentence without a source is not written.
- **Which source comes first:** a study with an open licence that was read; then a scanned book, by its printed page; then the holder's record; then Wikidata; then Wikipedia, at its `/wiki/` address with the revision that was read. Two of them where a date or a number differs, each named.
- **A chronicle is told to its own outcome.** Two chronicles are said to disagree only where their pages do. “They agree on the outline” is said only as narrow as it is true. A chronicle has its date and its distance from the event.
- A book of an officer or a scholar of the colonial years gives facts, measures and dates. Its judgments of peoples are not repeated.
- The museum's own voice uses none of the words of the engine's `docs/engineering/08-editorial-method.md`, section 5, and no adjective of feeling. Short sentences. A child of ten can follow the first paragraph.
- Dates: BCE and CE; from 622 CE the engine sets the Hijri year. No text of a period begins with “The era”.
- No quotation over 25 words from a work that is not free; at most 40 words from an Arabic book of 1931 or later. No page is translated by machine and printed as a quotation.

### How the accounts are shared out

`docs/work-orders/accounts.md` is made by A-09. It has one row for each record of importance 1 and for the half of the records of importance 2 with the most language editions of Wikipedia
(`floors.cornerstone_accounts` 1 and `floors.major_accounts` 0.5 of `museum.json`), with the one order that writes its account:

| Record | Order |
|---|---|
| a subject of `docs/engineering/05-editorial-frames.md`, section 2 | the frame's order, A-50a to A-55 |
| `group` of the kinds people, community and religious-community | A-30a to A-30c, A-54b; A-53 for a people that these do not name |
| `topic` of the kinds language and script | A-31 |
| `area`, `place`, `route` | the order of its land, A-20 to A-26 |
| every other record | the order of its period, A-10 to A-19d |

A record of two periods goes to the one of its beginning, a record of two lands to the first in the fixed order. A record with `own` has no account here. The table has seven columns, and nothing else in its last one:

| Record | Label | Class | Age | Land | Importance | Order |
|---|---|---|---|---|---|---|
| `place/tahert` | Tahert | place | 7 | The High Plateaux | 1 | A-24 |

An **account** is a text of 120 to 300 words with at least three citations from at least two sources. `proof.py accounts <order>` holds each to this, and to its page in `dist/`.

### A period

Every order A-10 to A-19d makes these, for one period. The page is described in `docs/engineering/03-information-architecture.md`, section 2.11. The pattern is `content/en/period/rustamids-of-tahert-and-their-neighbours.md`.

1. **The years.** Read the row in `schema/periods.json`, as A-01 wrote it. If the records of the first import contradict a limit, write a question; the row is changed only with a source.
2. **The text,** 600 to 900 words by `proof.py words`, at least 10 citations from at least 4 sources (the floors are 300 words and 5 citations). In this order: what changed at the beginning; how people lived; who ruled, and where; what was made and what remains; what is not known; what came next. It names at least one place in each land that has records of the period, in the fixed order of the lands, and says which lands have no record yet.
3. **The accounts** of this order in `docs/work-orders/accounts.md`, all of them.
4. **The names that the page must hold.** Each has a page. A place, thing, monument, state, event or work without a record gets a row in `docs/work-orders/QUESTIONS.md`; persons without a record are one number there (“Who was left out”). Nobody adds one from memory. An importer may give an id that differs from the name here: its Q number decides.
5. **The lead picture,** at most one: a picture that passed its look, of a place or an object, never under a frame. The periods “French rule” and “The war of independence” have none. Without one the page is complete.

### A land

Every order A-20 to A-26 makes these, for one land, at `/region/<slug>/`. The pages are described in `docs/engineering/03-information-architecture.md`, sections 2.10, 2.12 and 2.13.

1. **The text,** 500 to 800 words, at least 8 citations from at least 3 sources: its mountains, waters and coast; its towns; its peoples and languages; its periods in order; its crafts and its work today.
2. **The provinces and places,** the peoples and the languages of the land, each language from a cited source with its year. A census of French rule sorted people by categories of the rule: it says so.
3. **“Written as”:** the name in each script of the land, each with its source.
4. **The accounts** of this order in `docs/work-orders/accounts.md`, all of them.
5. **The page of each period in the land,** `/region/<slug>/<period>/`: data only, and only where the land has a record of the period. Read each one.
6. **The lead picture:** no dunes at sunset; a picture that passed its look, or none.

### A framed page

The orders A-30a to A-30c and A-50a to A-55 make quiet pages (`docs/engineering/03-information-architecture.md`, section 2.25). The finished pattern is `content/en/state/rustamids.md`, its frame in `schema/perspectives.json`, its card
`content/tensions/were-the-ibadis-kharijites.json` and its lines in `content/reviews/pages.json`.

1. **Look first, then write the record and the frame.** The first table of the order names the document of each account; the two next give the record and the frame. If the page has to wait after the search, “A page that waits” holds, and nothing else of this list. A record by hand writes `x.frame` itself; a record of an importer gets it from `ingest/frames.json`, `{ "<id>": "<frame>" }`. While the page waits for its readers it has no page: the record has the flag `below-floor`. The flag `contested` is never removed, neither here nor in `schema/flags.lock.json`. `order` stands only for the kinds A and E. The check asks for each label of the frame on the page, in the order of the row, so `labels` holds only the accounts that the page has.
2. **The agreed core:** dated facts and counted figures, each figure with who counted it and when, and the range where counts differ. Laws, findings and statements of a holder stand here, attributed. Its last paragraph says how the subject is remembered.
3. “The order of these accounts is fixed and says nothing about their weight.”
4. **The accounts,** each under `:: view <label>`, 100 to 200 words each. That the longest is at most one and a half times the shortest is an aim: an account may be shorter when its sources say no more, and the page then says so. `proof.py` warns and does not fail. Each has its own `{cite:…}`, from a source **of its holder**: a published statement of that state with its date, or a publication of that community.
5. **A missing account** follows “An account that has no source”, below. It is never filled from another's words. After `:: end` stands one sentence for each wished account that the page lacks, by its label, and what else is not known.
6. **The words that people use:** each word that the row leaves to others, with who uses it and a source.
7. **A source is read to its outcome.** A judgment is cited with its appeal, a claim with its answer, a count with its correction. The writer notes the last page that was read.
8. “The museum has read”, never “the page has read”. Wikipedia is cited at its `/wiki/` address with the revision, and is a way to the studies more than a source of its own.
9. **The way out:** one line to a calmer page, the one that the order names.
10. **Two fresh readers** with no part in the text, when it can be two different models: `Claude Opus 5.6, reader A` and `Claude Sonnet 5.6, reader B`. Each reads the text that `node .engine/tools/check/second-reader.ts <id>` prints, opens its sources, and answers the five questions of the engine's `docs/engineering/08-editorial-method.md`, section 9. When both give the same answers, the line goes into `content/reviews/pages.json`. A change of one word makes the line stale: read again.
11. **The build makes the page only when the line stands** and holds for the present words. Before that `dist/` has no page, and that is right. After the line: `npm run build`, then `addresses:lock`.
12. A page of the kinds A, B or C is quiet: no colour, no movement, no picture as decoration, the text card.
13. **The five tests.** The first framed pages of four museums were stopped at their first reading, each time by one of these. The reader answers all five for each page, one row each in `docs/work-orders/proof/<id>-five.md`.
    - **Test 1:** a scholar is told to the end of the argument, the main reason first and then the others. Example: Aillet does not only say that the name “Kharijites” is old; the end of the argument is that the lists of sects ask the wrong question.
    - **Test 2:** a law, a treaty or a date is tied to the event only by a source that ties them. Example: a law on land of the 1870s is a punishment for 1871 only when a source says so.
    - **Test 3:** every holder and every party that the cited sources name stands on the page or in its list of gaps. Example: papers of 1962 lie at Aix-en-Provence and also with the French army.
    - **Test 4:** a card, and a sentence, gives the weight that its source gives. Example: a count of the dead that one author gives is not half of the truth beside a count that the studies share.
    - **Test 5:** a scholar or a speaker who is known only through another book is given as such. Example: a chronicler whose words the museum has only through Ibn Khaldun.
14. **From the readers of other framed pages:** what a historian reports of a chronicle stands under the academic label. One historian is no consensus: with one, the label is `Academic debate`, or the sentence names the historian in the core. The person who gave an order, the deed itself, and those who survived are named when a source names them. A day that only a statement of Wikidata without a reference gives is no fact.

### An account that has no source

**What counts as a community's own account:** a text whose author or publisher belongs to it, named and dated in the first sentence; also when a scholar prints it, with that scholar named. An officer, an official or a traveller of the colonial years, or a novelist from outside, is
never its voice. Each order says yes or no for every source that it lists.

- **Needed are three kinds of account:** the academic view; the official position of the state whose act or claim the page tells; the own account of each people that suffered it. A finding of a court, a commission or a body of the United Nations is needed when it is the only source of the core. **Every other label is wished.** The table of step 2 of an order says which is which, and names the document.
- **Look for real, before anything is written:** in the community's own associations, churches, foundations, newspapers and archives; at the ministry's site and in the official journal of the state; in open books and theses; each host after its `robots.txt`. The pull request says where you looked. An official position is a dated paper of that state that was opened and read.
- **One needed account of a page may say openly that nothing was found.** It stands under its label with one sentence and **without a source**: “The museum has found no published text of <the holder> on this; it looked in <where>.” Both readers answer `gap-stated`. The engine's check `frames` takes such a sentence from point AE of its next pull request on; until that is merged, a page with a gap has its text ready and is not merged.
- **An academic account never rests on a book in copyright alone.** The first document is one that anyone can open; the book stands after it as “also, when it can be read”.
- **Two needed accounts without a source, or fewer than two accounts with one, or the missing own account on the page of a community itself (kind D): the page waits.**
- **A wished account without a source** is no gap and never makes a page wait: its label is left out of `labels`, and one sentence after `:: end` says whose account the museum has not read, with the label letter for letter.

### A page that waits

It leaves nothing half done. Its record stands, with the flags `below-floor` and `contested`. **Nothing else is committed:** no `x.frame`, no `x.tensions`, no entry in `frames`, no row in `ingest/frames.json`, no text, no card and no row in `CARDS`. So the check `frames` stays green, and the record has no page and no link. One row in `docs/work-orders/QUESTIONS.md` names the record with its class (`topic/…`), the account and the document that is wanted, and where you looked. The commands of `proof.py` then pass over it. The other pages of the order are merged without it, and whoever finds the document later takes the page up by the same order.

### The readings of a tension card

A card is `content/tensions/<slug>.json`. `agreed` and `open` are plain texts; each reading has `label`, `says` and `sources`. The finished one, whole (`were-the-ibadis-kharijites`):

```json
{ "by": "Claude Opus 5.6", "written": "2026-12-27",
  "question": "Were the Ibadis Kharijites?",
  "agreed": "The Ibadis came together at Basra towards the end of the 7th century. They held that the community should choose its imam, whatever his family or tribe. Later writers outside the community set them under the name of Kharijites, after the people who left the army of the caliph Ali in 657.",
  "open": "Whether the name says who they were, or only what their opponents called them. The groups that came before the Ibadis left no writings of their own, so their story is told by others.",
  "readings": [
    {"label": "As Sunni tradition tells it", "says": "The museum gives this reading from Ibn Khaldun alone, who was chief judge of the Maliki school in Cairo. He counts them so, and writes that the teaching of the Kharijites spread among the Berbers, and that Abd al-Rahman ibn Rustam had taken up its principles.", "sources": ["source/ibn-khaldun-de-slane-1852"]},
    {"label": "Academic debate", "says": "C. Agabi, in the Encyclopédie berbère, calls the Ibadis of today the last of the Kharijites, and their moderate wing. Cyrille Aillet writes that they are generally held to be so, although they reject it, and that they took over from that movement the idea of an imam whom the community chooses. The division, he says, comes straight from old treatises that sorted Muslims into sects, and to put the question at all is to accept their list, knowingly or not. He would ask instead what the movements under that name were.", "sources": ["source/agabi-ibadites-2000", "source/aillet-ibadism-2012"]},
    {"label": "As Ibadi tradition tells it", "says": "The Ibadis are not Kharijites. Muhammad Atfiyyash of the M'zab, whose words the museum knows in the French of Émile Masqueray, wrote that the name fits them only in the widest sense, of people who left the lands of tyrants, and that the deeds held against them were done by soldiers in their service or by another group. Aillet reports that the Ibadi authors of today follow him, and like to present their community as the fifth school of law of Sunni Islam.", "sources": ["source/abu-zakariyya-masqueray-1879", "source/aillet-ibadism-2012"]} ] }
```

The readings stand **in the order of the accounts on the framed page of the same subject**, each under a label of the closed list. The page shows the card by a row in `CARDS` of `site/templates/record.ts`: the id of the record, then the slugs of its cards. A record by hand has them in `x.tensions` too.
The checks that read a card are `frames` and `second-reader`.
What section 5 of the frames calls “the Arabic chronicles”, “each count” or “each dating method” is no label: a count stands under the label of who counted, a dating under `Academic debate`, an inscription in `agreed`.

### Armed groups

Section 3 and sentence 7 of section 4 of the frames decide. An armed group of the modern period that did not become a government, an army or a legal party is told by what was done, where, when and to whom. Its name stands nowhere: not in a text, a file name, an address,
a citation, a commit message, a table or a pull request, also not to say that it is left out. Write “a blocked organisation” and, when the check must be pointed to, the number of the entry that it prints.

### Stop and ask, in every order

Stop the order, write one row into `docs/work-orders/QUESTIONS.md`, and take the next order that does not depend on it, when:

- a subject of the frames fits no kind of `docs/engineering/05-editorial-frames.md`, or a page needs a label that section 1 lacks and the order does not give;
- a class of record, a kind or a predicate is needed that the schema does not have;
- a check fails and seems wrong: write the file, the line and the check's own words, and for the check `safety` the number of the entry, never the name;
- the licence of a source is unclear: “CC BY-IGO” without a version, “public domain” without a reason, or an uploader's mark on a book that is not old;
- a floor of `museum.json` cannot be met with what the harvest holds. No builder lowers a floor.

A finding about the engine or another museum goes into the pull request and into `docs/work-orders/QUESTIONS.md`. Nobody opens an issue in another repository.

### The proof of a content order

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts private:check --on <today>` | “0 Wikidata numbers of this museum stand in a private list”; `ingest/reports/private-lists.json` is committed |
| `npm run check` | passes |
| `npm run build`, then `npm run check:built` | both pass |
| `npm run check:browser` | passes |
| `python3 -I /private/tmp/claude-501/s/999995619400/scratchpad/strip-held.py --check <the files of docs/work-orders and docs/engineering that you changed>`, before every commit | 0 places. It prints counts only |
| `node .engine/bin/museum.ts check:launch --list` | names no page, card or account of this order |
| `node .engine/bin/museum.ts check safety` | no hit |
| `uv run python .engine/tools/cite/verify.py --check` | exit code 0 |

### Hand back, in every order

The pull request in `amado2k5/algeria-museum` from the branch `wo/<id>-<short-name>`: the state of the harvest and the day; the numbers of “Done when”, each copied from a command; what the second reader found and what was
repaired; what is “Not in the import” (persons as a number alone); the request that was sent to `ground-work`. In the same pull request, the order's line in `docs/work-orders/STATE.md`: state, pull request, and the numbers in one line.
