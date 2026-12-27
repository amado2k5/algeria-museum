# A-31 · Scripts and languages

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-09; A-08 |
| May run beside | every order of group B with no “Needs” between it and this one, in either direction; it shares `ingest/order.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; the second comparison of strings Sonnet |
| Size | 12 languages and 4 scripts, counted in the table of step 2 |
| Second reader | yes: every string in a script against its source, letter by letter |

## Goal

A visitor who speaks Kabyle, Chaoui, Mozabite or Tamahaq finds the page of their language: where it is spoken, how it is written, and real words in its own script. Libyco-Berber and Tifinagh are told here for all sister museums.

## Read

- `docs/engineering/01-concept.md`, section 6; `docs/engineering/03-information-architecture.md`, sections 2.8 and 2.22; `docs/engineering/04-design-system.md`, section 2.1.
- “The shared subjects”, “Records by hand” and “A text and its citations” of this folder's README; `docs/work-orders/books-by-order.md`.

## Inputs

- Record class: `topic`, kinds `language` and `script`. The slice has none: see the engine's `docs/engineering/02-architecture.md`, section 5, and `fixture/data/topic/`.
- `topic/arabic-script` is at home in islam.museum and made by A-04: only a link here.
- **Files that this order writes:** `ingest/selected/languages.json` and its step (stage `library`); `content/en/topic/<slug>.md`; `scripts` of `museum.json`; `docs/work-orders/proof/A-31-strings.md`; `site/promises.json` and `site/check-pages.json` (the family `topic`); `ingest/own-manifest.jsonl`.

## Steps

1. Branch `wo/A-31-scripts-and-languages` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. Write the records. Where A-04 made one with the same number, its id stands, but for `topic/libyco-berber` and `topic/tifinagh`: the registry asks for these exact ids, so an imported one gets a row in `leave_out` of `ingest/wikidata.json`.

   | `id` | `kind` | `label` | Wikidata | Words and letters from |
   |---|---|---|---|---|
   | `topic/arabic` | language | Arabic | none read: read it in the harvest by the label | a dictionary or study of the harvest; else the words wait |
   | `topic/algerian-arabic` | language | Algerian Arabic | Q56499 | a dictionary or study of the harvest; else the words wait |
   | `topic/kabyle` | language | Kabyle | Q35853 | Olivier 1878; Basset 1887; Hanoteau's grammar |
   | `topic/chaoui` | language | Chaoui | Q33274 | G. Mercier 1896 |
   | `topic/mozabite` | language | Mozabite | Q36149 | Basset 1892 |
   | `topic/tamahaq` | language | Tamahaq | Q56703 | Hanoteau 1860 |
   | `topic/punic` | language | Punic | Q535958 | Gsell, volume 4 |
   | `topic/latin-in-north-africa` | language | Latin in North Africa | none read: read it in the harvest by the label | the inscriptions; Apuleius |
   | `topic/greek-in-north-africa` | language | Greek in North Africa | none read: read it in the harvest by the label | the inscriptions |
   | `topic/judeo-arabic-of-algeria` | language | Judeo-Arabic of Algeria | Q16646476 | a dictionary or study of the harvest; else the words wait |
   | `topic/ottoman-turkish` | language | Ottoman Turkish | Q36730 | the Corpus of 1901 |
   | `topic/french-in-algeria` | language | French in Algeria | none read: read it in the harvest by the label | a dictionary or study of the harvest; else the words wait |
   | `topic/libyco-berber` | script | Libyco-Berber script | Q1823174 | Faidherbe 1870 |
   | `topic/tifinagh` | script | Tifinagh | Q208503 | Hanoteau 1860 |
   | `topic/punic-script` | script | Punic script | none read: read it in the harvest by the label | the catalogues of stelae in the harvest |
   | `topic/latin-script` | script | Latin script | none read: read it in the harvest by the label | the inscriptions of Timgad and Lambaesis |

   `desc` is one sentence: “The <language or script> of <who, where>”, read in a source. **`tie`** with its source in `x.s.tie`: for a language “It is spoken in <place of Algeria>.” or “Inscriptions of this land are in it.”; for a script “An inscription in this script stands at <place>.” Without `tie` or an edge to a place a topic gets no page.
3. **The text of each language,** 250 to 500 words, five citations: where it is spoken, with a number, its counter and its year; how it is written, and that Kabyle has been written in Latin, Arabic and Tifinagh letters; its first known texts; five to ten words for things of this museum (house, water, bread, book, mosque, well, date palm), each from a dictionary with its page, in Latin letters and, where its typeface is there, in its own script.
4. **The text of each script,** 200 to 400 words: when and where it is attested in this land, its direction, five letters with their sound, one real line with its reading and its translation. **Libyco-Berber:** what can be read, by which stones in two scripts, and what cannot; whether Tifinagh comes from it is told as the studies say it.
5. “Numidian” Q35761, Judeo-Berber Q35854, Gurara Q27926110, Tugurt Q3507211, Ouargli Q56586, Shenwa Q33276 and Hassaniya Q56231 get a line on the page of their neighbour and no page of their own, unless the harvest holds a free word list.
6. **Typefaces: only files that are there.** `site/fonts/src/` has `eb-garamond` (Latin; section 2.1 of the design system gives it Greek too: look whether the file has the letters), `inter` (Latin), `mada` (Arabic) and `scheherazade-new` (Arabic). There is no file for Tifinagh, Libyco-Berber, Punic or Hebrew. **If the harvest or the engine has brought `noto-sans-tifinagh`, `noto-sans-phoenician` or `noto-serif-hebrew` with its licence file, add it, run `node .engine/bin/museum.ts fonts:subset`, and look at the budget of `museum.json`. If not, the page gives the signs in words and in Latin letters, with a picture of the stone as evidence where one passed its look,** and the pull request names the face that is missing. Kabyle in Tifinagh letters then waits too.
7. Compare every string in a script with its source, letter by letter, and a second time by another agent: `docs/work-orders/proof/A-31-strings.md`: page, string, reading, source with page, first comparison, second comparison.
8. **The new family,** if no order before this one brought it: `families` of `site/promises.json` gets `"topic": "/topic/"`, and `families` of `site/check-pages.json` `"topic": "/topic/tifinagh/"`.
9. Build; look at every page at 390 and 1440 pixels: no letter is cut, no box stands for a letter.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No word, letter or translation comes from memory. A word without a dictionary's page is left out.
- “Dialect” is never a judgment in the museum's voice: who calls Darja a language and who a dialect is attributed. What the constitution says of Tamazight belongs to A-50e: one dated line.
- The name of a language is the one that its speakers use, with the names of others under “Written as”.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a typeface lacks a letter that a source prints;
- a free data set names no source for its words.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py shared topic` | `topic/libyco-berber`, `topic/tifinagh` and `topic/arabic-script` stand under their exact ids |
| `for s in arabic algerian-arabic kabyle chaoui mozabite tamahaq punic latin-in-north-africa greek-in-north-africa judeo-arabic-of-algeria ottoman-turkish french-in-algeria libyco-berber tifinagh punic-script latin-script; do if ! test -f dist/topic/$s/index.html; then echo $s; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py words 200-500 content/en/topic/{arabic,algerian-arabic,kabyle,chaoui,mozabite,tamahaq,punic,latin-in-north-africa,greek-in-north-africa,judeo-arabic-of-algeria,ottoman-turkish,french-in-algeria,libyco-berber,tifinagh,punic-script,latin-script}.md` | each 200 to 500 words; a language 250 or more, a script 400 or less; or fewer texts with a row for each |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-31-strings.md 80` | 80 rows or more, 0 open |
| `node .engine/tools/deploy/smoke.mjs --files-only`, after the build | names no file that is missing |
| `node .engine/bin/museum.ts check:built fonts`, after the build | passes |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the table of languages and scripts with words, sources and face; what waits for a free text.
