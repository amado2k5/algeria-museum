# A-64 · The pages about the museum

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-06; A-08; A-09; A-60 for the credits of the maps |
| May run beside | every order of group B with no “Needs” between it and this one, in either direction; no other order writes `site/templates/about.ts` |
| Model | Opus; the reader Opus |
| Size | 9 pages, counted from section 2.34 of the information architecture (`/about/` and eight below it) |
| Second reader | yes: every claim against a count or a file, every credit against its licence |

## Goal

A visitor can see who made this museum, from what, under which licences, what it does not have, and how to report a fault. Every sentence is true on the day it is read.

## Read

- `docs/engineering/03-information-architecture.md`, sections 2.34 and 6; `docs/engineering/05-editorial-frames.md`, section 4, sentence 7.
- The credits: the engine's `contracts/maps.md`, section 3.2, `contracts/library.md`, `contracts/commons.md`.

## Inputs

- `site/templates/about.ts` and `site/strings/en.json`: the texts of these pages stand there and nowhere else. `site/promises.json`; `schema/gaps.json`; `docs/work-orders/missing.md`.
- **Example:** the nine pages of the slice, true for the slice.
- `data/source/`, `data/media/`, `schema/sources.json`, `site/fonts/`. No record is changed. Files that this order writes: the two named first, and `docs/work-orders/proof/A-64-reader.md`.

## Steps

1. Branch `wo/A-64-about-the-museum` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. **`/about/colophon/`** keeps its sentence: “AI agents built this museum under the direction of the founder of islam.museum.” It says how a text is written, who reads it a second time (an AI model with no part in the writing), and what a quiet page is.
3. **The sentence on armed groups** is sentence 7 of section 4 of the frames, to the letter. `site/templates/about.ts` has printed it since pull request 15: nobody changes a word of it. No other wording stands anywhere on the site.
4. **Sources and licences:** one line for each source with its terms as its page prints them; the credits of pictures, maps, typefaces and data sets, word for word; what is read and cited only, and why.
5. **What is missing:** from `docs/work-orders/missing.md` and the frames: the accounts that have no source, the typefaces that nobody has, the papers of the United Nations that nobody could open, the thin lands and periods, the languages without words. Plain sentences, counted.
6. **What a comb counts,** and why most channels lead abroad: said with the counts, without a complaint and without praise.
7. **Privacy:** what the site stores and sends, read from the built files and the headers. **Data:** the files by class, their licence, and the parts under another licence.
8. The second reader checks each sentence that claims something against a file, a count or a licence page, one row each in `docs/work-orders/proof/A-64-reader.md`. Repair and build.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No praise of the museum. The page says that lists of people who are left out exist and are private: no number by list and no name.
- How to report a fault: the address of islam.museum's own page for it; no address of a private person.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a licence asks for a credit that the page's form cannot carry.

## Done when

| Command | Result |
|---|---|
| `for p in about about/method about/sources about/licences about/data about/cite about/accessibility about/privacy about/colophon; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-64-reader.md 40` | 0 open: page, sentence, the file, count or page, and last the answer |
| `python3 -I docs/work-orders/proof.py sentence` | the sentence of the frames stands on `/about/method/` or the page that section 2.34 names, once, and no shorter form stands anywhere in `dist/` |
| `npm run check:built` | every `data-claim` equals its count |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the claims that were wrong and what they say now.
