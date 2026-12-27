# A-51 · The border with Morocco, and Western Sahara

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-09; A-19d |
| May run beside | every order of group B with no “Needs” between it and this one, in either direction; with the framed orders it shares `schema/perspectives.json`, `content/reviews/pages.json`, `ingest/order.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; both readers Opus or one Sonnet |
| Size | 4 pages, each with an agreed core of 300 to 600 words and three to six accounts, counted from the row of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

Visitors read the treaty of 1972, the war of 1963, the expulsions of 1975 and, briefly, what the United Nations, the two states and the Sahrawi refugees say about the camps and about Western Sahara.

## Read

- “A framed page”, “Records by hand”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 9.
- `docs/engineering/03-information-architecture.md`, section 2.25; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frame of this order:**

1. **The row “The border war with Morocco in 1963; the expulsions of 1975; the camps at Tindouf and Western Sahara”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: B.
   - The agreed core is taken from: The border treaty of 1972; UN resolutions; the UN mission's reports; UN refugee agency counts.
   - Perspectives, in this order: Findings of UN bodies; Academic consensus; Official positions of Algeria and Morocco, in alphabetical order; Sahrawi account.
   - The museum's own words: "Western Sahara, which the United Nations lists as a territory without self-government"; "Sahrawi refugees in the camps near Tindouf"; told briefly, because the territory lies outside the museum's borders; the Sahrawi front is named, because the United Nations and a treaty of 1979 name it as a party.
   - Left to those who use them: "Moroccan Sahara"; "occupied territories"; "separatists"; "the last colony"; each stands under the label of who uses it.

- **Sources, in the order in which they are opened:** The treaty of 15 June 1972 in the Official Journal or in the treaty collection of the UN; the article “Algeria–Morocco border” (revision 1346048353) and “Expulsion of Moroccans from Algeria” (1367298772) for the way to the sources; UN papers, which the ground work is asked for: General Assembly resolutions 3458 (XXX) and 34/37, the latest resolution of the Security Council on the mission in Western Sahara, and the last report of the Secretary-General on it; counts of the UN refugee agency. The papers' numbers are checked on their first page before one is cited. A study on a closed host is named by title and link, and no sentence rests on it.
- **Example, finished and read twice:** `content/en/state/rustamids.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/were-the-ibadis-kharijites.json`, its lines in `content/reviews/pages.json`. It is a page of kind F; its lengths are no measure.
- **Files that this order writes:** `content/en/event/border-treaty-of-1972.md`, `content/en/event/border-war-of-1963.md`, `content/en/event/expulsions-of-1975.md`, `content/en/topic/camps-near-tindouf-and-western-sahara.md`, each with its `.cites.json`; `ingest/selected/border.json`; `schema/perspectives.json`; `content/reviews/pages.json`; `docs/work-orders/proof/A-51-five.md`; `ingest/own-manifest.jsonl`; the records in `data/event/`, `data/topic/` by the import.

## Steps

1. Branch `wo/A-51-border-and-western-sahara` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. **The records, complete,** in `ingest/selected/border.json`, with the step `{ "name": "border", "run": "selected", "stage": "library", "list": "border" }` at the end of `ingest/order.json`. A-04 left the importer's own records of these subjects out, so nothing comes twice.

   | `id` | `kind` | `label` | `desc` | Years | Wikidata | `tie`, and the edge |
   |---|---|---|---|---|---|---|
   | `event/border-treaty-of-1972` | treaty | The border treaty of 1972 with Morocco | Algeria and Morocco agreed on the whole length of their border. | from 1972 to 1972 | none | “The treaty is on the border of Algeria.” `["in_period","period/independent-algeria"]` |
   | `event/border-war-of-1963` | event | The border war of 1963 with Morocco | Troops of Algeria and Morocco fought in the region of Tindouf and Figuig. | from 1963 to 1963 | Q1891008 | “The fighting was near Tindouf and Béchar.” `["in_period","period/independent-algeria"]` |
   | `event/expulsions-of-1975` | event | The expulsions of 1975 | Algeria expelled Moroccans who lived in the country. | from 1975 to 1975 | Q3062308 | “They were expelled from Algeria.” `["in_period","period/independent-algeria"]` |
   | `topic/camps-near-tindouf-and-western-sahara` | political | The camps near Tindouf, and Western Sahara | What the United Nations, the two states and the refugees say about the camps and about Western Sahara, told briefly. | from 1975 | Q3359974 | “The camps lie near Tindouf in Algeria.” `["in_area","area/deep-sahara"]` |

   Each has `"flags":["contested","below-floor"]`, `"imp":2`, `x.frame` and `x.tensions` as the next step gives them, and `src` with every source of the page. `below-floor` says that the page waits: it goes out of the list when both readers' lines stand. `contested` stays for good. The tie and each year are read in a source, which stands in `x.s.tie` and `x.s`: where the source says it otherwise, write what the source says. The ids in the edges and in `way_out` are proposals wherever the slice has no such record: find each by its name or number in `data/` and write the id that the importer gave. A Q number stands in `ext` as `{"wikidata":{"id":"Q…","line":"<path of the item>"}}`; “none” means that no number is written.
   - `event/border-treaty-of-1972`: No identifier was read. The article “Algeria–Morocco border” of the English Wikipedia (revision 1346048353) gives 15 June 1972 and says that Algeria ratified it in 1973 and Morocco in 1992.
3. **The frames,** one entry each in `frames` of `schema/perspectives.json`, and `x.frame` of the record. A card reaches its page by one row in `CARDS` of `site/templates/record.ts`, record id to the slugs of its cards; a record by hand has them in `x.tensions` too. The labels stand in this order, letter by letter:

   | Record | `frame` | `kind` | `labels`, in order | `left_to_others` | `way_out` | Cards |
   |---|---|---|---|---|---|---|
   | `event/border-treaty-of-1972` | `border-with-morocco` | B, `order` modern | Academic consensus; Official position of Algeria; Official position of Morocco | Moroccan Sahara; occupied territories; separatists; the last colony | `place/tlemcen` | none |
   | `event/border-war-of-1963` | `border-with-morocco` | B, `order` modern | Academic consensus; Official position of Algeria; Official position of Morocco | Moroccan Sahara; occupied territories; separatists; the last colony | `place/taghit` | none |
   | `event/expulsions-of-1975` | `border-with-morocco` | B, `order` modern | Academic consensus; Official position of Algeria; Official position of Morocco | Moroccan Sahara; occupied territories; separatists; the last colony | `place/oran` | none |
   | `topic/camps-near-tindouf-and-western-sahara` | `western-sahara` | B, `order` modern | Finding of the UN General Assembly; Finding of the UN Security Council; Academic consensus; Official position of Algeria; Official position of Morocco; The Sahrawis' own account | Moroccan Sahara; occupied territories; separatists; the last colony | `place/taghit` | none |

   New in `labels` of `schema/perspectives.json`, added in this pull request: `The Sahrawis' own account`. An account that has no source follows “An account that has no source” of the README; a finding of the United Nations whose paper nobody could read is left out of `labels` and named in the closing part. `Academic consensus` becomes `Academic debate`, or the other way, when the studies that were read say so.
4. **Whose voice each source is.** Yes: its author or its publisher belongs to the community or is the state, and the first sentence of the account names both and the day. No: it may stand in the agreed core or in the academic account only.

   | Source | The holder's own voice |
   |---|---|
   | the treaty of 15 June 1972 | no: a text of both states, for the core |
   | a statement of Algeria's foreign ministry; of Morocco's | yes, each for its own state |
   | a resolution of the General Assembly or the Security Council | yes for that body's finding |
   | the counts of the UN refugee agency | no: a count for the core |
   | a statement of the Sahrawi front or of a union of refugees | yes for `The Sahrawis' own account`; say which body speaks |

   A source that this table does not have is judged by “An account that has no source” of the README before a sentence rests on it.
5. **The page on the border treaty is the example page of kind B** (section 7 of the frames): write it first, and let both readers finish it.
6. **Without the UN papers** the pages tell the treaty, its ratifications (Algeria 1973, Morocco 1992, by the article) and the positions of the two states, and the closing part names each missing finding with its label. A finding may stand through another open source that prints it: the page then names both. No page waits for a paper.
7. **Western Sahara is told in one page and briefly:** “Western Sahara, which the United Nations lists as a territory without self-government”. The front is named, because the UN and a treaty of 1979 name it as a party.
8. Look that the words of this page and those of A-60's note on the map are the same.
9. Two fresh readers for each page and each card, one after the other, as “A framed page” says. Repair, read again, write the lines. Then take `below-floor` out of the list, import, build, and run `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No line of the border is drawn or described as right. The two states stand in the order of the alphabet, with accounts of like length.
- “Moroccan Sahara”, “occupied territories”, “separatists” and “the last colony” stand only under the label of who uses them.
- The expulsions of 1975 are told with the numbers of both states and of others; what Morocco did in the same months to Algerians there stands only as a source tells it.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a state changed its published position after the last page that was read.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/event/border-treaty-of-1972.md content/en/event/border-war-of-1963.md content/en/event/expulsions-of-1975.md content/en/topic/camps-near-tindouf-and-western-sahara.md` | 300 to 600 words in the agreed core; two accounts or more, each 100 to 200 words with a citation of its holder, or at most one stated gap. That the longest is more than 1.5 times the shortest is a warning: the page then says that the sources say no more |
| `python3 -I docs/work-orders/proof.py framed A-51` | each record of the table has `x.frame`, the flag `contested`, and its frame with every label of the table; only a finding of the United Nations whose paper nobody could read may be missing, and is named after `:: end`. A record that waits has its row in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-51-five.md 20` | 0 open: one row for each page and each of the five tests: page, test, the sentence that was looked at, and last the reader's answer. Test 3: both states, the front and each body of the UN that a cited source names stand on the page or in its list of gaps. |
| `for p in event/border-treaty-of-1972 event/border-war-of-1963 event/expulsions-of-1975 topic/camps-near-tindouf-and-western-sahara; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands: run this after the lines |
| `node .engine/bin/museum.ts check frames`, `check own-voice` and `check second-reader` | all pass, and none names a page of this order |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table by page: accounts with their sources, accounts that are missing and why, the answers of the readers.
