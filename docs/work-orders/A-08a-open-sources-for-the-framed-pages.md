# A-08a · Open sources for the framed pages

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-01 |
| May run beside | every other order of group A; it changes no record |
| Model | Opus |
| Size | 52 pages with 150 needed accounts, of which 40 are in hand; at most 20 minutes a page, so at most 17 hours |
| Second reader | yes, a fresh reader (Sonnet): every fifth row of the first table is opened and compared |

## Goal

The pages on the hardest years of this country rest on texts that anybody can open. Before they are written it is known which voices were found, and where nobody was found.

## Read

- “An account that has no source”, “A page outside the harvest”, “A new source” and “Ask the ground work” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole: whose account each page asks for, and the words that are not used in a request or a search that is written down.
- Step 2 of each order A-30a to A-30c and A-50a to A-55: the table of the documents.

## Inputs

- `python3 -I docs/work-orders/proof.py documents` prints each needed account that is not in hand, by page. The tables name what is known; a study in them that is in copyright stands after the open one that you find.
- **Example** of a row of the first table: `` | `group/ibadis` | Academic consensus | needed | Aillet, the article on the Ibadis in the Revue des mondes musulmans et de la Méditerranée, 2012 | journals.openedition.org/remmm/7752 | open to read; no copy | a historian: the academic view | The lists of sects ask the wrong question of the Ibadis. | 2027-01-05 | ``.
- Files that this order writes: `docs/work-orders/accounts-found.md`; `docs/work-orders/proof/A-08a-reader.md`; `ingest/own-manifest.jsonl`, for a page that may be copied; its line in `docs/work-orders/STATE.md`. No record, no frame and no text is written.

## Steps

1. Branch `wo/A-08a-open-sources-for-the-framed-pages` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. `python3 -I docs/work-orders/proof.py documents`: write the number of pages that wait into the pull request, as “before”.
3. **For each page and each needed account that is not in hand, look for at most 20 minutes a page,** in this order: the harvest and `MUSEUM_OWN_RAW`; the open indexes and presses (DOAJ, OAPEN, DOAB, OpenEdition, the repositories and theses of universities, the open issues of a journal); the community's own associations, churches, mosques, foundations, archives and newspapers; ministries and official journals; Wikisource and the Internet Archive for texts out of copyright. Begin with the pages that `documents` prints with the fewest missing accounts.
   **Begin with the leads:** `/Volumes/country-build/work/design/leads/algeria-chatgpt.md`, `/Volumes/country-build/work/design/leads/pakistan-algeria-gemini.md`. ChatGPT and Gemini named them on 27 December 2026; nobody has opened them. A lead is no source: titles, authors and addresses can be wrong, and a row marked `closed` is a link at most. Each one passes the same test as every other text.

   **Then the rows that already count as in hand,** in every framed order of this folder, files of the harvest included: open each one, and write into `## Found` with page or paragraph what it says on the subject. A document that does not speak of its subject, that nobody can read, or that speaks for somebody else counts as missing from then on, and is looked for like the others. An official position never rests on a text that is silent on the matter. One study alone is no consensus.

4. **Each host's `robots.txt` first, in a command of its own.** No login, no bot check, no mirror of a book in copyright. The hosts that “A page outside the harvest” calls closed stay closed; Persée and HAL are among them, and a study there is asked of `ground-work` by its title.
5. A page that is read is saved to `MUSEUM_OWN_RAW` with its line in `ingest/own-manifest.jsonl` only when its licence allows a copy. Else note the address, the day and the place in the text.
6. Write `docs/work-orders/accounts-found.md`. Under `## Found` one table with nine columns: page (as the orders write it, in code marks), label (letter for letter), needed or wished, document (author, title, year), address, licence, whose own account it is and why, what it says on the subject in one plain sentence, day. Under `## Not found` one table with four: page, label, the places where you looked, day. A text of a community counts only by “What counts as a community's own account” of the README.
7. The fresh reader opens every fifth row of the first table, one row each in `docs/work-orders/proof/A-08a-reader.md`: page, label, what the document says, and last the answer. Repair. Run the command again and write the number as “after”.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- An armed group of the modern period is no holder of an account. No document whose title or address names one is listed; the README, “Armed groups”, decides.
- A text of a private person who may be living is listed only when that person published it.
- Nobody writes to an institution or a community: question 2 of the README is the founder's.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a document can only be opened with a login or a payment: list it under “Not found” with its title;
- two texts speak for one community and contradict each other: list both.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py documents` | the pages that wait before and after; every needed account that is not in hand has a row in one of the two tables of `docs/work-orders/accounts-found.md` |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-08a-reader.md 1` | one row for each fifth row of the first table, 0 open |
| `node .engine/bin/museum.ts check safety` | no hit |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: pages that wait, before and after; the hosts that were closed; the request to `ground-work` for what only it can fetch.
