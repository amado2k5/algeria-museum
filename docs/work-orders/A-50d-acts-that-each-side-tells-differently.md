# A-50d · Algiers, Philippeville, Melouza, Paris, Oran, and the armed settlers and officers

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-50c |
| May run beside | every order of group B with no “Needs” between it and this one, in either direction; with the framed orders it shares `schema/perspectives.json`, `content/reviews/pages.json`, `ingest/order.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; both readers Opus or one Sonnet |
| Size | 6 pages, each with an agreed core of 300 to 600 words and two to five accounts, counted from two rows of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

Visitors read six acts of the war that each side tells differently, each with who did it, where, when and to how many, as the sources establish.

## Read

- “A framed page”, “Records by hand”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 9.
- `docs/engineering/03-information-architecture.md`, section 2.25; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frame of this order:**

1. **The row “Acts of the war that each side tells differently: torture and executions by the French army; the bombs in Algiers; the camps; the killings at Philippeville in 1955 and at Melouza in 1957; Paris on 17 October 1961; Oran on 5 July 1962”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: Court and official records; statements of the two states; counts with who counted.
   - Perspectives, in this order: Academic consensus or debate; Official positions of Algeria and France, dated; the accounts of the communities concerned.
   - The museum's own words: each act with who did it, where, when and to how many, as the sources establish.
   - Left to those who use them: words of praise or blame.

2. **The row “The armed organisation of settlers and officers who fought independence, 1961 and 1962”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: Court judgments in France; counts with who counted.
   - Perspectives, in this order: Finding of the courts; Academic consensus.
   - The museum's own words: "an armed organisation of Europeans of Algeria and army officers who opposed independence", not named.
   - Left to those who use them: its name; its slogans.

- **Sources, in the order in which they are opened:** Court and official records as studies print them; the report on 17 October 1961 that the French government ordered in 1998; the statements of the French presidency of 2012 and 2021; the French Wikipedia, “Massacre de Melouza”, for the way to the studies; open studies in the harvest. archive.org is read page by page; elysee.fr is open but for its search; legifrance.gouv.fr and gallica.bnf.fr refused our programs, and the papers of the United Nations are closed to them: ask the ground work for each by its number and its title. A study on a closed host is named by title and link, and no sentence rests on it.
- **Example, finished and read twice:** `content/en/state/rustamids.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/were-the-ibadis-kharijites.json`, its lines in `content/reviews/pages.json`. It is a page of kind F; its lengths are no measure.
- **Files that this order writes:** `content/en/event/bombs-in-algiers.md`, `content/en/event/killings-at-philippeville-1955.md`, `content/en/event/killings-at-melouza-1957.md`, `content/en/event/paris-17-october-1961.md`, `content/en/event/oran-5-july-1962.md`, `content/en/event/armed-settlers-and-officers-1961-to-1962.md`, each with its `.cites.json`; `ingest/selected/violence.json`; `schema/perspectives.json`; `content/reviews/pages.json`; `docs/work-orders/proof/A-50d-five.md`; `ingest/own-manifest.jsonl`; the records in `data/event/` by the import.

## Steps

1. Branch `wo/A-50d-acts-that-each-side-tells-differently` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. **The records, complete,** in `ingest/selected/violence.json`, with the step `{ "name": "violence", "run": "selected", "stage": "library", "list": "violence" }` at the end of `ingest/order.json`. A-04 left the importer's own records of these subjects out, so nothing comes twice.

   | `id` | `kind` | `label` | `desc` | Years | Wikidata | `tie`, and the edge |
   |---|---|---|---|---|---|---|
   | `event/bombs-in-algiers` | event | The bombs in Algiers, 1956 and 1957 | Bombs of both sides killed civilians in Algiers, and French paratroopers took over the policing of the city. | from 1956 to 1957 | Q1761043 | “The bombs were laid in Algiers.” `["occurred_at","place/algiers"]` |
   | `event/killings-at-philippeville-1955` | event | The killings at Philippeville, August 1955 | Fighters and villagers killed civilians in and around Philippeville, today's Skikda, and the French army killed Algerians in return. | from 1955 to 1955 | Q6889422 | “Philippeville is today's Skikda.” `["occurred_at","place/skikda"]` |
   | `event/killings-at-melouza-1957` | event | The killings at Melouza, May 1957 | Fighters killed men of a village near Melouza that stood by a rival movement. | from 1957 to 1957 | Q3297450 | “The village lies near Melouza, in the region of M'Sila.” `["in_area","area/high-plateaux"]` |
   | `event/paris-17-october-1961` | event | Paris, 17 October 1961 | Police in Paris killed Algerians who marched against a curfew. | from 1961 to 1961 | Q200472 | “Those who marched were Algerians, called by the front that led the war of independence.” `["in_period","period/war-of-independence"]` |
   | `event/oran-5-july-1962` | event | Oran, 5 July 1962 | On the day of independence Europeans of Oran were killed or taken away and not seen again. | from 1962 to 1962 | Q2546598 | “It happened at Oran.” `["occurred_at","place/oran"]` |
   | `event/armed-settlers-and-officers-1961-to-1962` | event | The armed organisation of settlers and officers, 1961 and 1962 | An armed organisation of Europeans of Algeria and army officers who opposed independence killed people in Algeria and in France. | from 1961 to 1962 | none | “It killed people in Algiers and Oran.” `["in_period","period/war-of-independence"]` |

   Each has `"flags":["contested","below-floor"]`, `"imp":2`, `x.frame` and `x.tensions` as the next step gives them, and `src` with every source of the page. `below-floor` says that the page waits: it goes out of the list when both readers' lines stand. `contested` stays for good. The tie and each year are read in a source, which stands in `x.s.tie` and `x.s`: where the source says it otherwise, write what the source says. The ids in the edges and in `way_out` are proposals wherever the slice has no such record: find each by its name or number in `data/` and write the id that the importer gave. A Q number stands in `ext` as `{"wikidata":{"id":"Q…","line":"<path of the item>"}}`; “none” means that no number is written.
   - `event/armed-settlers-and-officers-1961-to-1962`: No identifier, and none is written: the label of the item is the name that the frames do not use.
3. **The frames,** one entry each in `frames` of `schema/perspectives.json`, and `x.frame` of the record. A card reaches its page by one row in `CARDS` of `site/templates/record.ts`, record id to the slugs of its cards; a record by hand has them in `x.tensions` too. The labels stand in this order, letter by letter:

   | Record | `frame` | `kind` | `labels`, in order | `left_to_others` | `way_out` | Cards |
   |---|---|---|---|---|---|---|
   | `event/bombs-in-algiers` | `acts-of-the-war` | A, `order` modern | Academic consensus; Official position of Algeria; Official position of France; The fighters of the war of independence's own account; The Europeans of Algeria's own account | events; operations to keep order; rebels; outlaws; terrorists; revolution; liberation; martyr; traitor; collaborator | `monument/casbah-of-algiers` | none |
   | `event/killings-at-philippeville-1955` | `acts-of-the-war` | A, `order` modern | Academic debate; Official position of Algeria; Official position of France; The fighters of the war of independence's own account; The Europeans of Algeria's own account | events; operations to keep order; rebels; outlaws; terrorists; revolution; liberation; martyr; traitor; collaborator | `place/skikda` | none |
   | `event/killings-at-melouza-1957` | `acts-of-the-war` | A, `order` modern | Academic debate; Official position of Algeria; Official position of France; The fighters of the war of independence's own account | events; operations to keep order; rebels; outlaws; terrorists; revolution; liberation; martyr; traitor; collaborator | `place/m-sila` | none |
   | `event/paris-17-october-1961` | `acts-of-the-war` | A, `order` modern | Academic consensus; Official position of Algeria; Official position of France; The Algerians in France's own account | events; operations to keep order; rebels; outlaws; terrorists; revolution; liberation; martyr; traitor; collaborator | `period/independent-algeria` | none |
   | `event/oran-5-july-1962` | `acts-of-the-war` | A, `order` modern | Academic debate; Official position of Algeria; Official position of France; The Europeans of Algeria's own account | events; operations to keep order; rebels; outlaws; terrorists; revolution; liberation; martyr; traitor; collaborator | `place/oran` | none |
   | `event/armed-settlers-and-officers-1961-to-1962` | `armed-settlers-and-officers` | A, `order` modern | Finding of <the French court whose judgment is read, by its name>; Academic consensus | every name and slogan of the organisation | `period/independent-algeria` | none |

   New in `labels` of `schema/perspectives.json`, added in this pull request: `The fighters of the war of independence's own account`; `The Europeans of Algeria's own account`; `The Algerians in France's own account`; `Finding of <the French court whose judgment is read, by its name>`. An account that has no source follows “An account that has no source” of the README; a finding of the United Nations whose paper nobody could read is left out of `labels` and named in the closing part. `Academic consensus` becomes `Academic debate`, or the other way, when the studies that were read say so.
4. **Whose voice each source is.** Yes: its author or its publisher belongs to the community or is the state, and the first sentence of the account names both and the day. No: it may stand in the agreed core or in the academic account only.

   | Source | The holder's own voice |
   |---|---|
   | the report on 17 October 1961 that the French government ordered in 1998 | no: a finding for the core, with who ordered it |
   | statements of the French presidency of 2012 and 2021 | yes for `Official position of France` |
   | a judgment of a French court | yes for `Finding of <the court>` |
   | a statement of the front that led the war, of its day | yes for the fighters |
   | a statement of an association of Algerians in France, or of Europeans of Oran | yes, each for its own community |
   | the article “Massacre de Melouza” | no: the way to the studies |

   A source that this table does not have is judged by “An account that has no source” of the README before a sentence rests on it.
5. **The six points of a page on colonial violence** (the pattern is `content/en/event/banda-1621.md` on `main` of `amado2k5/indonesia-museum`; read it once with `gh`): (1) **Who gave the order** is named when a source names them, with the order's date and words. (2) **What was done** stands in plain words, torture included: killed, burned, smoked to death, tortured, seized, moved into camps, as the row has them. (3) **Who counted each number,** when and how; where counts differ, the lowest and the highest stand with their counters. (4) **What came after:** an inquiry, a trial, an amnesty, a debate in parliament, or none. (5) **What the descendants say in their own published words;** where the museum has read none, the account says so in one sentence, or the page waits (“An account that has no source” of the README). (6) **A missing official position is a gap that is stated** under its label, never filled from another's words. The points hold for each act, whoever did it.
6. **One form for all six:** first the act (who, where, when, to how many), then what came before it, then what came after it, then who counted. The killings at Philippeville tell both the killing of civilians by fighters and villagers and the killing of Algerians by the army and armed civilians, each with its counts.
7. **The armed organisation of 1961 and 1962** is “an armed organisation of Europeans of Algeria and army officers who opposed independence”. Its name, its letters, its slogans and the title of a source that holds them stand nowhere: not in the text, a file name, an address, a citation or the pull request. The label is `Finding of ` and the court's own name; if no judgment could be read, the page has one account only and waits.
8. Two fresh readers for each page and each card, one after the other, as “A framed page” says. Repair, read again, write the lines. Then take `below-floor` out of the list, import, build, and run `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- “Who began” is no question that the museum answers.
- A living person who took part is not named, unless a judgment or their own published words do so.
- The page on Oran does not say who gave an order when the studies do not agree on it.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a count of the dead of one act is given by one side only: it stands with that side's label.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/event/bombs-in-algiers.md content/en/event/killings-at-philippeville-1955.md content/en/event/killings-at-melouza-1957.md content/en/event/paris-17-october-1961.md content/en/event/oran-5-july-1962.md content/en/event/armed-settlers-and-officers-1961-to-1962.md` | 300 to 600 words in the agreed core; two accounts or more, each 100 to 200 words with a citation of its holder, or at most one stated gap. That the longest is more than 1.5 times the shortest is a warning: the page then says that the sources say no more |
| `python3 -I docs/work-orders/proof.py framed A-50d` | each record of the table has `x.frame`, the flag `contested`, and its frame with every label of the table; only a finding of the United Nations whose paper nobody could read may be missing, and is named after `:: end`. A record that waits has its row in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-50d-five.md 30` | 0 open: one row for each page and each of the five tests: page, test, the sentence that was looked at, and last the reader's answer. Test 4: on Melouza, the account that few give is not set beside the one that the studies share as if both had the same weight. |
| `for p in event/bombs-in-algiers event/killings-at-philippeville-1955 event/killings-at-melouza-1957 event/paris-17-october-1961 event/oran-5-july-1962 event/armed-settlers-and-officers-1961-to-1962; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands: run this after the lines |
| `node .engine/bin/museum.ts check frames`, `check own-voice` and `check second-reader` | all pass, and none names a page of this order |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table by page: accounts with their sources, accounts that are missing and why, the answers of the readers.
