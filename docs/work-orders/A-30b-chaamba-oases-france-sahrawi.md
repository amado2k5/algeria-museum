# A-30b · Chaamba, Black Algerians of the oases, Algerians in France, Sahrawi refugees

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-30a; A-08a |
| May run beside | every order of group B with no “Needs” between it and this one, in either direction, but not A-30a, A-30c and A-54b |
| Model | Opus; both readers Opus or one Sonnet |
| Size | 4 pages of 400 to 700 words, counted from section 1 of the frames; how many wait is said in step 2 |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

Four communities whom others often speak for have their page: the Chaamba, the Black Algerians of the oases, the Algerians in France, and the Sahrawi refugees near Tindouf.

## Read

- “A framed page”, “Records by hand”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole, as it stands on `main` after the pull request `design-repairs`; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 9.
- `docs/engineering/03-information-architecture.md`, section 2.19; `docs/engineering/02-journeys.md`, section 2.7.

## Inputs

- **The frame of this order:**

1. **The row “Each people and faith of the land”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: D.
   - The agreed core is taken from: each community's own published sources.
   - Perspectives, in this order: The community's own account first; Academic consensus beside it.
   - The museum's own words: the name the community uses for itself.
   - Left to those who use them: names given by others; "tribe" as a rank; colour words used as rank.

- **Sources, in the order in which they are opened:** Chaamba: Daumas 1845 and Largeau 1877 for dates; a source of their own is missing. Black Algerians of the oases: Martin 1908 for the gardens; a source of their own is missing. Algerians in France: a call of their associations; the French institute of statistics for counts. Sahrawi refugees: the words of the secretary general of their women's union; the counts of the UN refugee agency, asked of the ground work by title.
- **Example, finished and read twice:** `content/en/state/rustamids.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/were-the-ibadis-kharijites.json`, its lines in `content/reviews/pages.json`. It is a page of kind F; its lengths are no measure.
- **Files that this order writes:** `content/en/group/chaamba.md`, `content/en/group/black-algerians-of-the-oases.md`, `content/en/group/algerians-in-france.md`, `content/en/group/sahrawi-refugees-near-tindouf.md`, each with its `.cites.json`; `ingest/selected/communities.json`; `schema/perspectives.json`; `docs/engineering/05-editorial-frames.md` (the lines of section 1 for new labels); `content/reviews/pages.json`; `docs/work-orders/proof/A-30b-five.md`; `ingest/own-manifest.jsonl`; the records in `data/group/` by the import.

## Steps

1. Branch `wo/A-30b-chaamba-oases-france-sahrawi` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. **First, look. The document of each account:**

   | Page | Label | Needed or wished | The document | On 26 December 2026 |
   |---|---|---|---|---|
   | `group/chaamba` | The Chaamba's own account | needed | Look for it, as the paragraph below says | none known |
   | `group/chaamba` | Academic consensus | needed | The article on the Chaamba in the Encyclopédie berbère, if it has one | not in hand |
   | `group/black-algerians-of-the-oases` | The Black Algerians of the oases' own account | needed | Look for it, as the paragraph below says | none known |
   | `group/black-algerians-of-the-oases` | Academic consensus | needed | A study that anyone can open: A-08a looks for it. Also, when it can be read: Judith Scheele, Smugglers and Saints of the Sahara, 2012 | not in hand |
   | `group/algerians-in-france` | The Algerians in France's own account | needed | The call of associations for 17 October 1961, 17 October 2020, printed by the Ligue des droits de l'homme, https://www.ldh-france.org/wp-content/uploads/2020/10/CP-17-octobre-1961-17-octobre-2020-59ème-anniversaire-vérité-et-justice.pdf: look which signatories are associations of Algerians in France | not in hand |
   | `group/algerians-in-france` | Academic consensus | needed | A study that anyone can open: A-08a looks for it. Also, when it can be read: Abdelmalek Sayad, La double absence, 1999 | not in hand |
   | `group/sahrawi-refugees-near-tindouf` | The Sahrawis' own account | needed | The words of Chaba Seini, secretary general of the National Union of Sahrawi Women, in Avvenire, “Tra le profughe del saharawi”, https://www.avvenire.it/mondo/tra-le-profughe-del-saharawi-siamo-noi-donne-il-perno-di-una-comunita-solidale_115105 | not in hand |
   | `group/sahrawi-refugees-near-tindouf` | Academic consensus | needed | A study that anyone can open: A-08a looks for it. Also, when it can be read: Elena Fiddian-Qasmiyeh, The Ideal Refugees, 2014 | not in hand |

   For each needed account that says “none known”, look for real before a line is written: the community's own associations, churches, foundations, newspapers and archives; the ministry's site and the official journal of the state; open books and theses; each host after its `robots.txt`. “In hand” means that its text can be opened today: a saved file of the slice, or an address that was opened on 26 December 2026; some were read through a tool that sums a page up, so read each whole. “Not in hand” means that it has to come. **Look into `docs/work-orders/accounts-found.md` (A-08a) for each of these first.** When both tables have a document for one account, the open one that speaks most directly on the subject comes first, and both may be cited. The studies were named from general knowledge: read the title page before you cite one, and let no academic account rest on a book in copyright alone. Write into the pull request where you looked and what you found. Then “An account that has no source” of the README decides for each page.

   **With what is in hand today these would wait,** as a warning and no decision, because A-08a and your own search may fill the gap: `group/chaamba` (its own account is not in hand); `group/black-algerians-of-the-oases` (its own account is not in hand); `group/algerians-in-france` (its own account is not in hand); `group/sahrawi-refugees-near-tindouf` (its own account is not in hand).
3. **The records, complete,** in `ingest/selected/communities.json`, with the step `{ "name": "communities", "run": "selected", "stage": "library", "list": "communities" }` at the end of `ingest/order.json`. A-04 left the importer's own records of these subjects out, so nothing comes twice.

   | `id` | `kind` | `label` | `desc` | Years | Wikidata | `tie`, and the edge |
   |---|---|---|---|---|---|---|
   | `group/chaamba` | people | Chaamba | Arabic-speaking people of the northern Sahara, around Ouargla, Metlili and El Goléa. | none | Q2007538 | “The Chaamba live in the northern Sahara of Algeria.” `["in_area","area/saharan-atlas-and-northern-oases"]` |
   | `group/black-algerians-of-the-oases` | community | Black Algerians of the oases | People of the Touat, the Gourara, the Tidikelt and other oases, many of whose forebears dug and tended the gardens. | none | none | “They live in the oases of the Touat and the Gourara.” `["in_area","area/deep-sahara"]` |
   | `group/algerians-in-france` | community | Algerians in France | People from Algeria, and their children, who live in France. | none | Q110858728 | “They or their parents came from Algeria.” |
   | `group/sahrawi-refugees-near-tindouf` | community | Sahrawi refugees in the camps near Tindouf | People from Western Sahara who live in camps near Tindouf, in the south-west of Algeria. | from 1975 | Q577055 | “They live in camps near Tindouf.” `["in_area","area/deep-sahara"]` |

   Each has `"flags":["contested","below-floor"]`, `"imp":2`, `x.frame` and `x.tensions` as the next step gives them (**the record of a page that waits has neither:** “A page that waits” of the README), and `src` with every source of the page. `below-floor` says that the page waits: it goes out of the list when both readers' lines stand. `contested` stays for good. The tie and each year are read in a source, which stands in `x.s.tie` and `x.s`: where the source says it otherwise, write what the source says. The ids in the edges and in `way_out` are proposals wherever the slice has no such record: find each by its name or number in `data/` and write the id that the importer gave. A Q number stands in `ext` as `{"wikidata":{"id":"Q…","line":"<path of the item>"}}`; “none” means that no number is written.
   - `group/black-algerians-of-the-oases`: No identifier: the item Q1584897 bears a name that others gave. The name stands on the page under “The words that people use”.
   - `group/sahrawi-refugees-near-tindouf`: The page tells of the people in the camps, not of the status of Western Sahara: that is A-51.
4. **The frames,** one entry each in `frames` of `schema/perspectives.json`, and `x.frame` of the record. A card reaches its page by one row in `CARDS` of `site/templates/record.ts`, record id to the slugs of its cards; a record by hand has them in `x.tensions` too. The labels stand in this order, letter by letter. A label that the table of step 2 calls wished stands in the frame only when its account has a source; a page that waits has no entry, no row in `CARDS` and no card:

   | Record | `frame` | `kind` | `labels`, in order | `left_to_others` | `way_out` | Cards |
   |---|---|---|---|---|---|---|
   | `group/chaamba` | `chaamba` | D | The Chaamba's own account; Academic consensus | tribe | `place/ouargla` | none |
   | `group/black-algerians-of-the-oases` | `black-algerians-of-the-oases` | D | The Black Algerians of the oases' own account; Academic consensus | Haratin; tribe | `place/timimoun` | none |
   | `group/algerians-in-france` | `algerians-in-france` | D | The Algerians in France's own account; Academic consensus | immigrant as a rank | `place/algiers` | none |
   | `group/sahrawi-refugees-near-tindouf` | `sahrawi-refugees-near-tindouf` | D | The Sahrawis' own account; Academic consensus | Moroccan Sahara; occupied territories; separatists; the last colony | `place/tindouf` | none |

   New in `labels` of `schema/perspectives.json`, added in this pull request: `The Chaamba's own account`; `The Black Algerians of the oases' own account`; `The Algerians in France's own account`; `The Sahrawis' own account`. `Academic consensus` becomes `Academic debate`, or the other way, when the studies that were read say so.
5. **Whose voice each source is.** Yes: its author or its publisher belongs to the community or is the state, and the first sentence of the account names both and the day. No: it may stand in the agreed core or in the academic account only.

   | Source | The holder's own voice |
   |---|---|
   | Daumas 1845; Largeau 1877; Martin 1908 | no: officers and travellers |
   | a statement of an association of Algerians in France | yes, with its name and day |
   | the French institute of statistics; the UN refugee agency | no: counts for the agreed core |
   | a statement of a Sahrawi union or council in the camps | yes, with its name and day |
   | a paper of a state about any of the four | no |

   A source that this table does not have is judged by “An account that has no source” of the README before a sentence rests on it.
6. **The text of each page:** the agreed facts (where people live, numbers with who counted and when, languages, since when they are attested); “The order of these accounts is fixed and says nothing about their weight.”; the community's own account from its own source; the academic account beside it; after `:: end` the names that others gave, with who used them, and the way out.
7. Look for a source of the community itself in this order: the harvest; a society, council or union of the community that has a public page whose `robots.txt` lets us read it; a printed book by a member with a free text. An officer's book of the 19th century is no account of the community. When there is none, the page waits (“A page that waits” of the README), and the other pages of this order are merged without it. `/share/people/` then says “Its page is not written yet.”
8. **The Black Algerians of the oases** are named so because the frames name them so. That many of their forebears were enslaved, or were free people who were ranked low, stands in the agreed core only as a study says it; the page leads to A-50f once that is read.
9. Two fresh readers for each page and each card, one after the other, as “A framed page” says. Repair, read again, write the lines. **A page that waits** gets its row in `docs/work-orders/QUESTIONS.md`, with the id of the record written with its class, and nothing else (“A page that waits” of the README). For each other page take `below-floor` out of the list, import, build, and run `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The title is the name that the community uses for itself, with the source that shows it. No sentence says what a community “really” is or comes from. The verbs are “says”, “tells”, “keeps”.
- No total of a community is printed without its counter and its year. The censuses of French rule sorted people by categories of the rule: say so.
- A living member is not named as an example, unless they have a record of their own.
- “Haratin” is a name that others gave: it stands once, after `:: end`, with who used it and what people say of it.
- The page on the refugees does not say what the status of Western Sahara is. It gives no count of the camps without its counter and its year; where the counts of the state, the agency and others differ, all stand.
- No word of colour is a rank.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the only source on a community is a paper of a state about it: the page waits.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py views page=400-700 account=100-200 content/en/group/chaamba.md content/en/group/black-algerians-of-the-oases.md content/en/group/algerians-in-france.md content/en/group/sahrawi-refugees-near-tindouf.md` | 400 to 700 words on the whole page; two accounts or more, each 100 to 200 words with a citation of its holder, or at most one stated gap, which needs no citation. That the longest is more than 1.5 times the shortest is a warning: the page then says that the sources say no more |
| `python3 -I docs/work-orders/proof.py framed A-30b` | each record of the table has `x.frame`, the flag `contested`, and its frame with every needed label; a wished label that is missing is named after `:: end`. A record that waits has its row in `docs/work-orders/QUESTIONS.md`, and no `x.frame`, no `x.tensions`, no entry in `frames` and no text |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-30b-five.md 5 content/en/group/chaamba.md content/en/group/black-algerians-of-the-oases.md content/en/group/algerians-in-france.md content/en/group/sahrawi-refugees-near-tindouf.md` | 5 rows for each page, 0 open: one row for each of the five tests: page, test, the sentence that was looked at, and last the reader's answer. Test 3: each body that counted the people of the camps, and that a cited source names, stands on the page or in its list of gaps. |
| `for p in group/chaamba group/black-algerians-of-the-oases group/algerians-in-france group/sahrawi-refugees-near-tindouf; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands: run this after the lines |
| `node .engine/bin/museum.ts check frames`, `check own-voice` and `check second-reader` | all pass, and none names a page of this order |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table by page: accounts with their sources, accounts that are missing and why, the answers of the readers.
