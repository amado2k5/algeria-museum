# A-40 · The first story, and the choice of nineteen

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-09; A-07 for the roads |
| May run beside | every order of group B with no “Needs” between it and this one, in either direction; it shares `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | 1 story and a list of 30 candidates; the floor of `museum.json` is 20 stories, so 19 are chosen |
| Second reader | no: no story touches a subject of the frames |

## Goal

The first story, “From Tahert to Sedrata”, becomes a full walk. The next nineteen are chosen by count from what the museum really holds, so that every period and every land has its stories.

## Read

- `docs/engineering/03-information-architecture.md`, section 2.24; `docs/engineering/02-journeys.md`, section 2.3; `docs/engineering/01-concept.md`, section 11.
- `docs/engineering/05-editorial-frames.md`, section 2: the subjects that are never in the list.
- “A text and its citations” of this folder's README.

## Inputs

- **Pattern:** `content/en/story/from-tahert-to-sedrata.md` (496 words today): a part has `:: place`, `:: period` and `:: see`.
- `docs/work-orders/accounts.md`, and the table of records by period and land in `docs/work-orders/missing.md`.
- Files that this order writes: the story with its `.cites.json`; `docs/work-orders/stories.json`: `{"stories":[{"title","line","kind","stops":[record ids],"sources":[source ids],"taken": 1 to 19 or null}]}`; `docs/work-orders/stories-for-the-founder.md`; `docs/work-orders/proof/A-40-choose.py`.

## Steps

1. Branch `wo/A-40-stories` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. Widen the story to six to eight parts, each a real place with a record: Tahert, its mosque, its market, the road by Laghouat and Ghardaïa, Ouargla, Sedrata, the panels in the museums. 900 to 1,400 words, one citation or more for each part. Between two stops stands the distance that `proof.py road` prints from the positions of the records (a straight line: say “about”).
3. **Find 30 candidates by count,** five of each kind. For each kind list the heads, the highest count first; of two with the same count the first by the alphabet. Leave out every head and every stop that has the flag `contested`, a frame, or a subject of section 2 of the frames. A head needs five stops with a record; of a head with more than eight stops take the eight with the most sources in `src`.

   | Kind | Head | Its stops | The count that ranks it | Title |
   |---|---|---|---|---|
   | a walk | a `place` | the records of the class `monument` with `located_in` to it | those monuments | A walk through <place> |
   | a road | a `route` | its `stops` that have an `id` | those stops | Along <the road> |
   | a craft | a kind of `object` | the places and monuments of its `found_at`, `minted_at` and `made_in` | the objects of that kind | <The kind, plural>, from place to place |
   | a life | a `person` of importance 1 or 2 who died before 1954 | the places, monuments, events, objects and works that the record is tied to | those records | <Person>: a life in places |
   | a line of water | a `place` of the kinds river, wadi or lake | the towns, sites and monuments that its article in the English or the French Wikipedia names as lying on it, from the source to the mouth | those records | Down the <river>, or: Around the <lake> |
   | a book | a `source` of the kind `book` | the places, monuments, objects and persons whose `src` or whose account names the book | those records | What <author> saw, or: What <book> tells |

   If a kind has fewer than five heads, the next heads of the other kinds fill its places in turn, in the order of this table.
4. **Look at the whole.** Each of the fourteen periods is touched once or more, each of the seven lands twice or more, and no more than ten candidates lie in one land. A candidate lies in a land when more than half of its stops do. While a period or a land is short, take the next head down the lists that touches it, in place of the lowest candidate whose loss makes nothing short. While a land has more than ten, its lowest candidate gives way to the next head that lies elsewhere.
5. **Choose nineteen by this rule,** with `docs/work-orders/proof/A-40-choose.py`, which reads `stories.json` and writes `taken`. The first story counts as chosen from the start. (a) What is missing: each period that no chosen story touches counts 1; each land counts 2, less the chosen stories that touch it, never below 0. (b) Take the candidate that fills the most of what is missing. (c) If two fill the same, take the one with more full stops: a stop is full when its record has two sources or more in `src`. (d) If they are still equal, take the first by the alphabet of the titles. (e) Skip a candidate that would make more than six of the twenty lie in one land.
6. Write `docs/work-orders/stories-for-the-founder.md`: the nineteen in the order in which the rule took them, with stops and sources; then the eleven that were not taken. Nobody waits for an answer.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No stop is a page under a frame: no conquest, no war of 1954 to 1962, no vote of 1991, no queen of the Aurès, no paintings of the Tassili, no slave trade. A road across the Sahara has one sentence on the people who were marched along it, and the link.
- A candidate without five stops that have a record is no candidate.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- fewer than 30 candidates can be found, or the rule ends with a period or a land still missing: hand over what there is, with what is thin.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py parts content/en/story/from-tahert-to-sedrata.md` | 900 to 1,400 words; six to eight parts, each a place with a record and a citation |
| `python3 -I docs/work-orders/proof.py stories` | no fault: 30 candidates, 19 of them numbered; every period once or more and every land twice or more, among the candidates and among the chosen with the first story; at most 10 of the candidates and 6 of the twenty in one land |
| `python3 -I docs/work-orders/proof/A-40-choose.py`, run twice, then `git diff --stat docs/work-orders/stories.json` | empty: the same nineteen in the same order |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the nineteen by title and line, for the founder's information.
