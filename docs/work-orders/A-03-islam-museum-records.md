# A-03 · islam.museum's records of this land

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-02; E-02 |
| May run beside | A-08; both write `ingest/order.json` (“Files that several orders write”) |
| Model | Haiku |
| Size | estimated 100 to 1,100 records, from the four counts of the engine's `contracts/im.md` (472, 1,085, 709 and 98) |
| Second reader | no |

## Goal

Persons, places and books of Islamic history that islam.museum already tells have a short page here that leads home. Nobody is told twice.

## Read

- The engine's `contracts/im.md`, whole.
- “Run an import” of this folder's README; `docs/engineering/03-information-architecture.md`, section 2.18, the line on a person whom islam.museum holds.

## Inputs

- islam.museum at the commit `dd36d8908e15967c3c6641aad2968990a322bd81`: `node .engine/bin/museum.ts ingest --plan` reads it as the contract says.
- Record classes: `person`, `work`, `group`, `place`, `event`, each with `own: "im"`. The slice has no example; the shape stands in section 4 of the contract.
- `schema/geo/units-1.json` of A-01a: without it this importer stops.
- Files that this order writes: `ingest/im.json`; one step in `ingest/order.json`; the records.

## Steps

1. Branch `wo/A-03-islam-museum-records` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. Write `ingest/im.json`: `{"v":1,"commit":"dd36d8908e15967c3c6641aad2968990a322bd81","review":["published"],"lived_in":true,"expect":{"records": the number of the first plan,"within":0.15},"max_records":5000,"keep":[],"leave_out":[]}`.
3. Add the step `im` with the stage `im` after `places`. Plan and import, as “Run an import” says.
4. Read the list of the plan by name. **Four must not come in as records of islam.museum without a look:** Abd al-Rahman ibn Rustam and Ibn Khaldun, because this museum tells the first itself; Abu Madyan Q590185 and Abd al-Rahman al-Tha'alibi Q3483161, whose pages stand under a frame (A-54a). If the plan has one of the last two, it gets a row in `leave_out` with the reason “told in this museum under a frame; the step wikidata makes the record”; the link home stands on that page.
5. Run it again, then the checks and the build.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of islam.museum are not copied: the short record has a name, dates, one sentence and the way home.
- A Companion or a prophet who appears here has no picture; the flag comes with the record and stays.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the plan has more than 1,500 records or fewer than 50.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts ingest --on <today>` a second time, then `git status --short` | no new change |
| `grep -h '"by":"ingest/im"' data/*/*.jsonl` piped to `wc -l` | the number of the plan |
| `node .engine/bin/museum.ts check honorifics` and `check depiction` | both pass |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: records by class.
