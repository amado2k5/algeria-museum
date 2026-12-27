# A-30a · Mozabites, Kabyles, Chaouis, Tuareg

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-09; A-04; A-08a |
| May run beside | every order of group B with no “Needs” between it and this one, in either direction, but not A-30b, A-30c and A-54b: these four run one after the other, because all write `ingest/selected/communities.json` |
| Model | Opus; both readers Opus or one Sonnet |
| Size | 4 pages of 400 to 700 words, counted from the row “Each people of the land” of the frames; how many wait is said in step 2 |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

Four peoples of this land have their page under the name that they use for themselves, with their own account first and the academic view beside it at the same size.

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

- **Sources, in the order in which they are opened:** Mozabites: the chronicle of Abu Zakariyya and the note of Muhammad Atfiyyash in it (in the slice), then the pages of the Tourath Association of Ghardaïa, a text of today; Masqueray 1886 for the towns. Kabyles: the poems in Hanoteau 1867 are Kabyle voices in an officer's edition; Mouloud Feraoun is a Kabyle writer on the villages. Chaouis: no source of their own was found. Tuareg: Duveyrier 1864 and Barth 1857 are travellers; the poems that de Foucauld printed are Tuareg voices. The documents by label stand in step 2.
- **Example, finished and read twice:** `content/en/state/rustamids.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/were-the-ibadis-kharijites.json`, its lines in `content/reviews/pages.json`. It is a page of kind F; its lengths are no measure.
- **Files that this order writes:** `content/en/group/mozabites.md`, `content/en/group/kabyles.md`, `content/en/group/chaouis.md`, `content/en/group/tuareg.md`, each with its `.cites.json`; `ingest/selected/communities.json`; `schema/perspectives.json`; `site/promises.json` and `site/check-pages.json` (the family `group`); `content/reviews/pages.json`; `docs/work-orders/proof/A-30a-five.md`; `ingest/own-manifest.jsonl`; the records in `data/group/` by the import.

## Steps

1. Branch `wo/A-30a-mozabites-kabyles-chaouis-tuareg` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. **First, look. The document of each account:**

   | Page | Label | Needed or wished | The document | On 26 December 2026 |
   |---|---|---|---|---|
   | `group/mozabites` | The Mozabites' own account | needed | Mustapha ben Salah Bajou, “منهج التعامل مع الآخر في التجربة الإباضية بالجزائر” (how the Ibadis of Algeria deal with others), published by the Tourath Association of Ghardaïa, https://tourath.org/, without a date on the page: how Mozabites traded and lived with their neighbours. Read it whole, in Arabic | in hand |
   | `group/mozabites` | Academic consensus | needed | The articles on the M'zab and the Mozabites in the Encyclopédie berbère, journals.openedition.org | not in hand |
   | `group/kabyles` | The Kabyles' own account | needed | Mouloud Feraoun, Jours de Kabylie, 1954: a Kabyle writer on the villages of Kabylia; and the poems of named Kabyles in Hanoteau 1867 | not in hand |
   | `group/kabyles` | Academic consensus | needed | The articles on Kabylia and the Kabyles in the Encyclopédie berbère | not in hand |
   | `group/chaouis` | The Chaouis' own account | needed | Look for it, as the paragraph below says | none known |
   | `group/chaouis` | Academic consensus | needed | The articles on the Aurès and the Chaouis in the Encyclopédie berbère | not in hand |
   | `group/tuareg` | The Tuareg's own account | needed | The poems of named Tuareg of the Hoggar in de Foucauld, Poésies touarègues, 1925 and 1930: name the poet, and de Foucauld as the one who prints and translates | not in hand |
   | `group/tuareg` | Academic consensus | needed | A study that anyone can open: A-08a looks for it. Also, when it can be read: Jeremy Keenan, The Tuareg: People of Ahaggar, 1977 | not in hand |

   For each needed account that says “none known”, look for real before a line is written: the community's own associations, churches, foundations, newspapers and archives; the ministry's site and the official journal of the state; open books and theses; each host after its `robots.txt`. “In hand” means that its text can be opened today: a saved file of the slice, or an address that was opened on 26 December 2026; some were read through a tool that sums a page up, so read each whole. “Not in hand” means that it has to come. **Look into `docs/work-orders/accounts-found.md` (A-08a) for each of these first.** When both tables have a document for one account, the open one that speaks most directly on the subject comes first, and both may be cited. The studies were named from general knowledge: read the title page before you cite one, and let no academic account rest on a book in copyright alone. Write into the pull request where you looked and what you found. Then “An account that has no source” of the README decides for each page.

   **With what is in hand today these would wait,** as a warning and no decision, because A-08a and your own search may fill the gap: `group/mozabites` (fewer than two accounts in hand; not in hand: Academic consensus); `group/kabyles` (its own account is not in hand); `group/chaouis` (its own account is not in hand); `group/tuareg` (its own account is not in hand).
3. **The records, complete,** in `ingest/selected/communities.json`, with the step `{ "name": "communities", "run": "selected", "stage": "library", "list": "communities" }` at the end of `ingest/order.json`. A-04 left the importer's own records of these subjects out, so nothing comes twice.

   | `id` | `kind` | `label` | `desc` | Years | Wikidata | `tie`, and the edge |
   |---|---|---|---|---|---|---|
   | `group/mozabites` | people | Mozabites | People of the M'zab, a valley of seven towns in the northern Sahara. | none | Q1932580 | “The Mozabites live in the M'zab.” `["lived_in","place/ghardaia"]` |
   | `group/kabyles` | people | Kabyles | People of the mountains of Kabylia, east of Algiers. | none | Q648255 | “The Kabyles live in Kabylia.” `["in_area","area/kabylia"]` |
   | `group/chaouis` | people | Chaouis | People of the massif of the Aurès in the east of the country. | none | Q402515 | “The Chaouis live in the Aurès.” `["in_area","area/aures-and-east"]` |
   | `group/tuareg` | people | Tuareg | People of the central Sahara; in Algeria they live in the Hoggar and the Tassili n'Ajjer. | none | Q58843 | “The Tuareg of Algeria live in the Hoggar and the Tassili n'Ajjer.” `["in_area","area/deep-sahara"]` |

   Each has `"flags":["contested","below-floor"]`, `"imp":2`, `x.frame` and `x.tensions` as the next step gives them (**the record of a page that waits has neither:** “A page that waits” of the README), and `src` with every source of the page. `below-floor` says that the page waits: it goes out of the list when both readers' lines stand. `contested` stays for good. The tie and each year are read in a source, which stands in `x.s.tie` and `x.s`: where the source says it otherwise, write what the source says. The ids in the edges and in `way_out` are proposals wherever the slice has no such record: find each by its name or number in `data/` and write the id that the importer gave. A Q number stands in `ext` as `{"wikidata":{"id":"Q…","line":"<path of the item>"}}`; “none” means that no number is written.
4. **The frames,** one entry each in `frames` of `schema/perspectives.json`, and `x.frame` of the record. A card reaches its page by one row in `CARDS` of `site/templates/record.ts`, record id to the slugs of its cards; a record by hand has them in `x.tensions` too. The labels stand in this order, letter by letter. A label that the table of step 2 calls wished stands in the frame only when its account has a source; a page that waits has no entry, no row in `CARDS` and no card:

   | Record | `frame` | `kind` | `labels`, in order | `left_to_others` | `way_out` | Cards |
   |---|---|---|---|---|---|---|
   | `group/mozabites` | `mozabites` | D | The Mozabites' own account; Academic consensus | tribe | `place/ghardaia` | none |
   | `group/kabyles` | `kabyles` | D | The Kabyles' own account; Academic consensus | tribe; dialect | `area/kabylia` | none |
   | `group/chaouis` | `chaouis` | D | The Chaouis' own account; Academic consensus | tribe; dialect | `area/aures-and-east` | none |
   | `group/tuareg` | `tuareg` | D | The Tuareg's own account; Academic consensus | tribe; blue men | `place/tamanrasset` | none |

   New in `labels` of `schema/perspectives.json`, added in this pull request: `The Mozabites' own account`; `The Kabyles' own account`; `The Chaouis' own account`; `The Tuareg's own account`. `Academic consensus` becomes `Academic debate`, or the other way, when the studies that were read say so.
5. **Whose voice each source is.** Yes: its author or its publisher belongs to the community or is the state, and the first sentence of the account names both and the day. No: it may stand in the agreed core or in the academic account only.

   | Source | The holder's own voice |
   |---|---|
   | the pages of the Tourath Association of Ghardaïa | yes: an association of the M'zab; name the author and the association. A page of it by an author of another land: no |
   | Muhammad Atfiyyash of the M'zab, as Masqueray 1879 prints him | yes: a scholar of the M'zab; name Masqueray as the one who prints |
   | the chronicle of Abu Zakariyya | no for the Mozabites as a people; yes for the Ibadis (A-54b) |
   | poems in Hanoteau 1867 | yes, when the poet is named there as a Kabyle; name Hanoteau, an officer, as the one who prints and translates; his notes: no |
   | Hanoteau and Letourneux 1872; Masqueray 1886 | no: officers and officials of French rule |
   | Duveyrier 1864; Barth 1857 | no: travellers. A Tuareg letter or poem that they print in full, with its author's name: yes |
   | Encyclopédie berbère; a study | no: the academic account |
   | Mouloud Feraoun; Mouloud Mammeri | yes: Kabyle writers, each with title and year |
   | poems of named Tuareg in de Foucauld 1925 and 1930 | yes, with the poet named; de Foucauld, a priest and once an officer, is the one who prints: his notes: no |

   A source that this table does not have is judged by “An account that has no source” of the README before a sentence rests on it.
6. **The text of each page:** the agreed facts (where people live, numbers with who counted and when, languages, since when they are attested); “The order of these accounts is fixed and says nothing about their weight.”; the community's own account from its own source; the academic account beside it; after `:: end` the names that others gave, with who used them, and the way out.
7. Look for a source of the community itself in this order: the harvest; a society, council or union of the community that has a public page whose `robots.txt` lets us read it; a printed book by a member with a free text. An officer's book of the 19th century is no account of the community. When there is none, the page waits (“A page that waits” of the README), and the other pages of this order are merged without it. `/share/people/` then says “Its page is not written yet.”
8. **The Mozabites' page is the example page of kind D** (section 7 of the frames). Write it first, and let both readers finish it before the next page begins. **The new family:** with it `families` of `site/promises.json` gets `"group": "/group/"`, and `families` of `site/check-pages.json` `"group": "/group/mozabites/"`. If that page waits, the first page of a community that stands does it.
9. Two fresh readers for each page and each card, one after the other, as “A framed page” says. Repair, read again, write the lines. **A page that waits** gets its row in `docs/work-orders/QUESTIONS.md`, with the id of the record written with its class, and nothing else (“A page that waits” of the README). For each other page take `below-floor` out of the list, import, build, and run `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The title is the name that the community uses for itself, with the source that shows it. No sentence says what a community “really” is or comes from. The verbs are “says”, “tells”, “keeps”.
- No total of a community is printed without its counter and its year. The censuses of French rule sorted people by categories of the rule: say so.
- A living member is not named as an example, unless they have a record of their own.
- The Mozabites are a people and most of them are Ibadis: the school has its own page (A-54b). Kabylia in 1980 and 2001 and the M'zab of 2013 to 2015 are one dated line each, with the link once A-50e is read.
- “Berber” stands with who uses it; the peoples of this order are Amazigh by the word of the frames.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- two bodies speak for one community and contradict each other: publish only when the page says which others there are.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py views page=400-700 account=100-200 content/en/group/mozabites.md content/en/group/kabyles.md content/en/group/chaouis.md content/en/group/tuareg.md` | 400 to 700 words on the whole page; two accounts or more, each 100 to 200 words with a citation of its holder, or at most one stated gap, which needs no citation. That the longest is more than 1.5 times the shortest is a warning: the page then says that the sources say no more |
| `python3 -I docs/work-orders/proof.py framed A-30a` | each record of the table has `x.frame`, the flag `contested`, and its frame with every needed label; a wished label that is missing is named after `:: end`. A record that waits has its row in `docs/work-orders/QUESTIONS.md`, and no `x.frame`, no `x.tensions`, no entry in `frames` and no text |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-30a-five.md 5 content/en/group/mozabites.md content/en/group/kabyles.md content/en/group/chaouis.md content/en/group/tuareg.md` | 5 rows for each page, 0 open: one row for each of the five tests: page, test, the sentence that was looked at, and last the reader's answer. Test 1: Masqueray's comparison of the towns of the M'zab with the villages of Kabylia and the Aurès is told to its conclusion, and not by its description alone. |
| `for p in group/mozabites group/kabyles group/chaouis group/tuareg; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands: run this after the lines |
| `node .engine/bin/museum.ts check frames`, `check own-voice` and `check second-reader` | all pass, and none names a page of this order |
| `node .engine/tools/deploy/smoke.mjs --files-only`, after the build | names no file that is missing |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table by page: accounts with their sources, accounts that are missing and why, the answers of the readers.
