# A-30c · Jews of Algeria, Europeans of Algeria, harkis, and the leaving of 1962

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-30b; A-19c |
| May run beside | every order of group B with no “Needs” between it and this one, in either direction, but not A-30a, A-30b and A-54b |
| Model | Opus; both readers Opus or one Sonnet |
| Size | 2 pages of 400 to 700 words, 2 pages with an agreed core of 300 to 600 words and four or five accounts, 1 card |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

Three communities who for the most part no longer live in Algeria are told: the Jews of Algeria and the Europeans of Algeria with their own account first, and the harkis and the leaving of 1962 by the rows that the frames have for them.

## Read

- “A framed page”, “Records by hand”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 9.
- `docs/engineering/03-information-architecture.md`, section 2.25; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frame of this order:**

1. **The row “The harkis”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A and D.
   - The agreed core is taken from: French laws and official reports; counts of the dead after the ceasefire, which differ widely.
   - Perspectives, in this order: Academic consensus or debate; Official positions of Algeria and France, dated; account of the families.
   - The museum's own words: "Algerians who served with the French army", then "harkis", the word they are known by.
   - Left to those who use them: "traitor"; "collaborator"; "loyal Muslims".

2. **The row “The Europeans of Algeria and the Jews of Algeria; their leaving in 1962”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A and D.
   - The agreed core is taken from: Census and official records.
   - Perspectives, in this order: On the leaving (A): Academic consensus; Official positions of Algeria and France; the communities' accounts. On the page about each community (D): its own account; Academic consensus.
   - The museum's own words: "the Europeans of Algeria"; "pieds-noirs", the word they are known by; left, lost.
   - Left to those who use them: "colonists" for all of them; "repatriated" as a settled fact; "exodus".

3. **The row “Each people and faith of the land”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: D.
   - The agreed core is taken from: each community's own published sources.
   - Perspectives, in this order: The community's own account first; Academic consensus beside it.
   - The museum's own words: the name the community uses for itself.
   - Left to those who use them: names given by others; "tribe" as a rank; colour words used as rank.

- **Sources, in the order in which they are opened:** Jews: Slouschz 1908 for the past, with his theories as his; Benjamin Stora, a historian who was born to a Jewish family of Constantine: his books give an academic account, and his own words about his family an own one, each under its label. Europeans: the published statements of their associations. Harkis: the French laws of 2005 and 2022 and the statements of the French presidency (elysee.fr is open but for its search; legifrance is closed to our programs: ask the ground work by the number of the law); the statements of the families' associations; statements of Algeria. A study on a closed host is named by title and link, and no sentence rests on it.
- **Example, finished and read twice:** `content/en/state/rustamids.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/were-the-ibadis-kharijites.json`, its lines in `content/reviews/pages.json`. It is a page of kind F; its lengths are no measure.
- **Files that this order writes:** `content/en/group/jews-of-algeria.md`, `content/en/group/europeans-of-algeria.md`, `content/en/group/harkis.md`, `content/en/event/leaving-of-1962.md`, each with its `.cites.json`; `content/tensions/how-many-harkis-were-killed-after-the-ceasefire.json`; `ingest/selected/communities.json`; `schema/perspectives.json`; `site/templates/record.ts` (`CARDS`); `content/reviews/pages.json`; `docs/work-orders/proof/A-30c-five.md`; `ingest/own-manifest.jsonl`; the records in `data/event/`, `data/group/` by the import.

## Steps

1. Branch `wo/A-30c-jews-europeans-harkis` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. **The records, complete,** in `ingest/selected/communities.json`, with the step `{ "name": "communities", "run": "selected", "stage": "library", "list": "communities" }` at the end of `ingest/order.json`. A-04 left the importer's own records of these subjects out, so nothing comes twice.

   | `id` | `kind` | `label` | `desc` | Years | Wikidata | `tie`, and the edge |
   |---|---|---|---|---|---|---|
   | `group/jews-of-algeria` | religious-community | Jews of Algeria | Communities of Jews who lived in this land from Roman times to 1962. | to 1962 | Q2076740 | “Jews lived in Algiers, Constantine, Oran, Tlemcen and the M'zab.” `["lived_in","place/tlemcen"]` |
   | `group/europeans-of-algeria` | community | Europeans of Algeria | People of French, Spanish, Italian, Maltese and other descent who lived in Algeria under French rule. | from 1830 to 1962 | Q466237 | “They lived in Algeria until 1962.” `["lived_in","place/oran"]` |
   | `group/harkis` | community | Harkis | Algerians who served with the French army in the war of independence, and their families. | from 1954 | Q942985 | “They were Algerians who served with the French army in Algeria.” `["in_period","period/war-of-independence"]` |
   | `event/leaving-of-1962` | event | The leaving of the Europeans and the Jews of Algeria in 1962 | Most Europeans of Algeria and most Jews of Algeria left the country in 1962, the greater part of them for France. | from 1962 to 1962 | none | “They left from Algiers, Oran, Bône and other places of Algeria.” `["in_period","period/independent-algeria"]` |

   Each has `"flags":["contested","below-floor"]`, `"imp":2`, `x.frame` and `x.tensions` as the next step gives them, and `src` with every source of the page. `below-floor` says that the page waits: it goes out of the list when both readers' lines stand. `contested` stays for good. The tie and each year are read in a source, which stands in `x.s.tie` and `x.s`: where the source says it otherwise, write what the source says. The ids in the edges and in `way_out` are proposals wherever the slice has no such record: find each by its name or number in `data/` and write the id that the importer gave. A Q number stands in `ext` as `{"wikidata":{"id":"Q…","line":"<path of the item>"}}`; “none” means that no number is written.
   - `event/leaving-of-1962`: No identifier was read.
3. **The frames,** one entry each in `frames` of `schema/perspectives.json`, and `x.frame` of the record. A card reaches its page by one row in `CARDS` of `site/templates/record.ts`, record id to the slugs of its cards; a record by hand has them in `x.tensions` too. The labels stand in this order, letter by letter:

   | Record | `frame` | `kind` | `labels`, in order | `left_to_others` | `way_out` | Cards |
   |---|---|---|---|---|---|---|
   | `group/jews-of-algeria` | `jews-of-algeria` | D | The Jews of Algeria's own account; Academic consensus | exodus; repatriated | `place/tlemcen` | none |
   | `group/europeans-of-algeria` | `europeans-of-algeria` | D | The Europeans of Algeria's own account; Academic consensus | colonists; repatriated; exodus | `place/oran` | none |
   | `group/harkis` | `harkis` | A, `order` modern | Academic debate; Official position of Algeria; Official position of France; The families of the harkis' own account | traitor; collaborator; loyal Muslims | `period/independent-algeria` | `how-many-harkis-were-killed-after-the-ceasefire` |
   | `event/leaving-of-1962` | `leaving-of-1962` | A, `order` modern | Academic consensus; Official position of Algeria; Official position of France; The Europeans of Algeria's own account; The Jews of Algeria's own account | colonists; repatriated; exodus | `period/independent-algeria` | none |

   New in `labels` of `schema/perspectives.json`, added in this pull request: `The Jews of Algeria's own account`; `The Europeans of Algeria's own account`; `The families of the harkis' own account`. An account that has no source follows “An account that has no source” of the README; a finding of the United Nations whose paper nobody could read is left out of `labels` and named in the closing part. `Academic consensus` becomes `Academic debate`, or the other way, when the studies that were read say so.
4. **Whose voice each source is.** Yes: its author or its publisher belongs to the community or is the state, and the first sentence of the account names both and the day. No: it may stand in the agreed core or in the academic account only.

   | Source | The holder's own voice |
   |---|---|
   | Slouschz 1908 | no: a scholar from outside Algeria |
   | Benjamin Stora on the history of the Jews of Algeria | no: the academic account |
   | Benjamin Stora on his own family | yes: born to a Jewish family of Constantine; say so |
   | a statement of an association of Europeans of Algeria | yes, with its name and day |
   | a statement of an association of harkis or their children | yes, with its name and day |
   | the French laws of 2005 and 2022; statements of the French presidency | yes for `Official position of France`; no for any community |
   | a statement of the Algerian presidency or a ministry, or the Official Journal | yes for `Official position of Algeria` |

   A source that this table does not have is judged by “An account that has no source” of the README before a sentence rests on it.
5. **The text of each page:** the agreed facts (where people live, numbers with who counted and when, languages, since when they are attested); “The order of these accounts is fixed and says nothing about their weight.”; the community's own account from its own source; the academic account beside it; after `:: end` the names that others gave, with who used them, and the way out.
6. Look for a source of the community itself in this order: the harvest; a society, council or union of the community that has a public page whose `robots.txt` lets us read it; a printed book by a member with a free text. An officer's book of the 19th century is no account of the community. When there is none, the page waits, as “An account that has no source” of the README says, and the other pages of this order are merged without it. `/share/people/` then says “Its page is not written yet.”
7. **Leaving in 1962** has a page of its own, of kind A, as the row of the frames says: the academic account, Algeria, France, then the Europeans and the Jews. It tells when, how many by which count, from where to where, and what each says of why. The two pages of the communities have one dated line on it and the link. The decree of 1870 that made most Jews of Algeria French citizens is told with who asked for it, who did not get it, and its end and return in 1940 and 1943.
8. **The card “How many harkis were killed after the ceasefire”,** `content/tensions/how-many-harkis-were-killed-after-the-ceasefire.json`: `question`, `agreed`, `open`, `readings` with one reading for each count, under the label of who counted, with the year of the count and how it was made. A count known only through another book is given as such.
9. Two fresh readers for each page and each card, one after the other, as “A framed page” says. Repair, read again, write the lines. Then take `below-floor` out of the list, import, build, and run `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The title is the name that the community uses for itself, with the source that shows it. No sentence says what a community “really” is or comes from. The verbs are “says”, “tells”, “keeps”.
- No total of a community is printed without its counter and its year. The censuses of French rule sorted people by categories of the rule: say so.
- A living member is not named as an example, unless they have a record of their own.
- The official positions of Algeria and France on the leaving stand on the page `event/leaving-of-1962` alone, and not on the pages of the two communities.
- The harkis' page is of kind A: the academic account first, then Algeria, France, the families. “Traitor”, “collaborator” and “loyal” stand only with the one who says them.
- Persons who served and may be living are not named.
- Jews of the M'zab, of the Sahara and of the coast had different histories in law: the page says so with a source.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the French law of 2022 gives a number that no text of it explains;
- a statement of Algeria on the harkis cannot be found in an official paper: the gap stands on the page.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py views page=400-700 account=100-200 content/en/group/jews-of-algeria.md content/en/group/europeans-of-algeria.md` | 400 to 700 words on the whole page; two accounts or more, each 100 to 200 words with a citation of its holder, or at most one stated gap. That the longest is more than 1.5 times the shortest is a warning: the page then says that the sources say no more |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/group/harkis.md content/en/event/leaving-of-1962.md` | 300 to 600 words in the agreed core; two accounts or more, each 100 to 200 words with a citation of its holder, or at most one stated gap. That the longest is more than 1.5 times the shortest is a warning: the page then says that the sources say no more |
| `python3 -I docs/work-orders/proof.py framed A-30c` | each record of the table has `x.frame`, the flag `contested`, and its frame with every label of the table; only a finding of the United Nations whose paper nobody could read may be missing, and is named after `:: end`. A record that waits has its row in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-30c-five.md 20` | 0 open: one row for each page and each of the five tests: page, test, the sentence that was looked at, and last the reader's answer. Test 4: the card gives each count the weight that its source gives it; a high and a low number are not two equal camps when the studies say otherwise. |
| `ls content/tensions/how-many-harkis-were-killed-after-the-ceasefire.json` | 1; each has its two readers' line, or a row in `docs/work-orders/QUESTIONS.md` |
| `for p in group/jews-of-algeria group/europeans-of-algeria group/harkis event/leaving-of-1962; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands: run this after the lines |
| `node .engine/bin/museum.ts check frames`, `check own-voice` and `check second-reader` | all pass, and none names a page of this order |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table by page: accounts with their sources, accounts that are missing and why, the answers of the readers.
