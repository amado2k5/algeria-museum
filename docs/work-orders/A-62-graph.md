# A-62 · The graph, and the channels between two records

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-09 |
| May run beside | every order of group B with no “Needs” between it and this one, in either direction |
| Model | Haiku |
| Size | the number of records after A-09; limits 170,000 nodes and 340,000 relations (85% is 144,500 and 289,000) |
| Second reader | no |

## Goal

The connections of the museum fit into the graph database with room to spare, and `/channel/` finds a path between the things that a visitor picks.

## Read

- The engine's `docs/engineering/05-graph.md`; `docs/engineering/03-information-architecture.md`, section 2.33.
- `schema/graph.json`; `floors` in `museum.json`; `examples` in `site/templates/tools.ts`.

## Inputs

- `data/`; `node .engine/bin/museum.ts graph:plan`. `min_nodes` in `museum.json` is the number of the slice (26): A-71 sets the floors.
- **Example:** the three examples that `/channel/` prints; `site/templates/tools.ts` computes them from the store.
- Files that this order writes: `schema/graph.json`, `site/templates/tools.ts` when the rule of `examples` changes, `docs/work-orders/proof/A-62-pairs.md`, `site/promises.json` when `place/tahert` is no longer in the projection, its line in `docs/work-orders/STATE.md`. Not to be touched: the database. This order writes no node.

## Steps

1. Branch `wo/A-62-graph` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. `node .engine/bin/museum.ts graph:plan --summary "$MUSEUM_WORK/graph.md"`. Write down nodes, relations and the largest classes.
3. If a number is above 85%: leave out of the projection first the villages without a relation of their own beyond `in_area`, then the works without a page, through `schema/graph.json`. Plan again.
4. Write the planned numbers into `docs/work-orders/STATE.md` with the proposal for `floors.min_nodes`: 80% of the planned nodes, rounded down to a thousand.
5. Choose twelve pairs that a visitor would think far apart, of different periods and lands, with a path of three to six steps and no page under a frame at an end or on the way. Read each path aloud: every step is a true sentence with a source. One row each in `docs/work-orders/proof/A-62-pairs.md`. Look that the three examples of `/channel/` are of this quality; if one is not, change the rule of `examples` and not its result.
6. `graph.record` of `site/promises.json` names a record that the projection holds: today `place/tahert`. If your cut took it out, name another of importance 1.
7. Check, build, look at `/channel/` with and without scripts.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The projection leaves records out of the graph, never out of the museum.
- Who conquered whom is not used as a step of a chosen pair.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the plan is above the limit after both cuts of step 3.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts graph:plan` | at most 144,500 nodes and 289,000 relations |
| `grep 'A-62' docs/work-orders/STATE.md` | the planned nodes and relations, and the proposal for `floors.min_nodes` |
| `node .engine/tools/deploy/smoke.mjs --files-only`, after the build | names no file that is missing |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-62-pairs.md 12` | 12 rows, 0 open |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: the numbers of the plan before and after; the classes that were cut.
