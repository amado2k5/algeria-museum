# A-08 · The library and the inscriptions

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-01; E-10; E-11 |
| May run beside | A-01a to A-07; all write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet |
| Size | 48 old books, counted in the table of step 3; the open articles and data sets of the harvest come beside them |
| Second reader | yes: the licence and the title page of every book |

## Goal

Every book, article and inscription that a page cites has its own page: title, author, year, licence, and what rests on it. A visitor can go to the printed page.

## Read

- The engine's `contracts/library.md` and `contracts/inscriptions.md`, with their settings.
- `docs/engineering/03-information-architecture.md`, sections 2.8, 2.9 and 2.23.
- “A book that is queued” and “Records by hand” of this folder's README.

## Inputs

- Manifest sources, by rule: `archive-org`, `zenodo` and the hosts of open articles when they have lines. **A book without a line gets its record by hand from its own title page; the importer joins it later by its number.**
- Record classes: `source`, `work`. Example: `source/ibn-khaldun-de-slane-1852` in `schema/sources.json`.
- Files that this order writes: `ingest/library.json`; `ingest/inscriptions.json`; `schema/sources.json`; `docs/work-orders/books-by-order.md`; `docs/work-orders/proof/A-08-reader.md`; two steps in `ingest/order.json`.

## Steps

1. Branch `wo/A-08-library-and-inscriptions` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. `ingest/library.json`: `{"v":1,"off":[],"datasets":[],"works":{}}`. `ingest/inscriptions.json`: `{"v":1,"off":[],"sites":{},"holders":{},"keep":[]}`; a collection of another country goes into `off`. The data of the Epigraphic Database Heidelberg stand under CC BY-SA and in files of their own.
3. **The 48 books,** each with a complete row in `schema/sources.json`: `id`; `kind` “book”; `label` as here; `desc` one sentence, “<Author>'s book of <year>, read in the scan at archive.org”; `lic`; `url` `https://archive.org/details/<number>`; `publisher` and year from the title page; `facts` with the language. Open the title page of each first, and correct a label that it contradicts.

   | `id` | Work | Number at archive.org | Orders |
   |---|---|---|---|
   | `source/sallust-rolfe-1921` | Sallust, The War with Jugurtha, in Latin and English | `cu31924026546790` | A-12 |
   | `source/gsell-histoire-ancienne` | Gsell, Histoire ancienne de l'Afrique du Nord | `Tunisie-HistoireAncienneDeLAfriqueDuNord` | A-12 |
   | `source/faidherbe-inscriptions-numidiques-1870` | Faidherbe, Collection complète des inscriptions numidiques, 1870 | `bub_gb_e2pgRI0fGVoC` | A-12, A-31 |
   | `source/tacitus-annals-1906` | Tacitus, Annals, books I to VI, 1906 | `annalsoftacitusb00tacirich` | A-13 |
   | `source/apuleius-apologia-butler` | Apuleius, Apologia and Florida, translated by Butler | `theapologiaandfl26294gut` | A-13 |
   | `source/augustine-confessions-pilkington-1900` | Augustine, Confessions, translated by Pilkington, 1900 | `confessionsofsta00augu` | A-54a |
   | `source/ballu-timgad-1897` | Ballu, Les ruines de Timgad, 1897 | `ruinesdetimgad00balliala` | A-13, A-22 |
   | `source/ballu-tebessa-lambese-timgad-1894` | Ballu, Tébessa, Lambèse, Timgad, 1894 | `tebessalambeseti00balliala` | A-13, A-22 |
   | `source/cagnat-1909` | Cagnat, Carthage, Timgad, Tébessa, 1909 | `carthagetimgadt00cagnuoft` | A-13 |
   | `source/procopius-dewing` | Procopius, History of the Wars, books III and IV | `historyofthewars16765gut` | A-14 |
   | `source/ibn-khaldun-de-slane-1854` | Ibn Khaldun, Histoire des Berbères, volume 2, 1854 | `bub_gb_3dYOAAAAQAAJ` | A-17, A-18, A-54a |
   | `source/ibn-khaldun-de-slane-1856` | Ibn Khaldun, Histoire des Berbères, a later volume, 1856 | `bub_gb_ANcOAAAAQAAJ` | A-19 |
   | `source/beylie-kalaa-1909` | Beylié, La Kalaa des Beni-Hammad, 1909 | `lakalaadesbeniha00beyl` | A-17 |
   | `source/yahya-ibn-khaldun-bel-1904` | Yahya Ibn Khaldun, Histoire des Beni Abd el-Wad, 1904 | `histoiredesbeni00goog` | A-19 |
   | `source/marcais-tlemcen-1903` | W. and G. Marçais, Les monuments arabes de Tlemcen, 1903 | `lesmonumentsarab00maruoft` | A-19, A-23 |
   | `source/leo-africanus-1` | Leo Africanus, The History and Description of Africa, volume 1 | `historyanddescr03porygoog` | A-19 |
   | `source/leo-africanus-2` | Leo Africanus, The History and Description of Africa, volume 2 | `historydescripti93leoa` | A-07, A-19 |
   | `source/colin-corpus-1901` | Colin, Corpus des inscriptions arabes et turques de l'Algérie, Alger, 1901 | `corpusdesinscrip01coliuoft` | A-19a |
   | `source/mercier-corpus-1901` | Mercier, Corpus des inscriptions arabes et turques de l'Algérie, Constantine, 1901 | `corpusdesinscrip02coliuoft` | A-19a |
   | `source/dan-histoire-de-barbarie-1649` | Dan, Histoire de Barbarie et de ses corsaires, 1649 | `histoiredebarbar00danp` | A-50f |
   | `source/shaw-travels-1738` | Shaw, Travels, 1738 | `travelsorobserva00shaw` | A-19a |
   | `source/shaler-sketches-1826` | Shaler, Sketches of Algiers, 1826 | `sketchesofalgier00shalrich` | A-19a |
   | `source/grammont-1887` | Grammont, Histoire d'Alger sous la domination turque, 1887 | `histoiredalgerso00gramuoft` | A-19a |
   | `source/hamdan-khodja-memoire-1833` | Hamdan Khodja, Mémoire to the Commission of Africa, 1833 | `MemoireRemisParSidiHamdanBenOthmanKhodjaALaCommissionDafriqueEn1833` | A-50a |
   | `source/pellissier-annales-1836-1` | Pellissier de Reynaud, Annales algériennes, 1836, volume 1 | `annalesalgrienn00unkngoog` | A-50a |
   | `source/pellissier-annales-1836-2` | Pellissier de Reynaud, Annales algériennes, 1836, volume 2 | `annalesalgrienn01unkngoog` | A-50a |
   | `source/pellissier-annales-1854` | Pellissier de Reynaud, Annales algériennes, 1854 | `bub_gb_PwQOAQAAMAAJ` | A-50a |
   | `source/tableau-1845` | Tableau de la situation des établissements français, 1845 | `bub_gb_7eBBAAAAcAAJ` | A-50a |
   | `source/tableau-1855` | Tableau de la situation des établissements français, 1855 | `bub_gb_RfCdHYSAP-kC` | A-50a |
   | `source/christian-1846` | Christian, L'Afrique française, 1846 | `lafriquefranaise00chri` | A-50a |
   | `source/churchill-abdel-kader-1867` | Churchill, The Life of Abdel Kader, 1867 | `lifeofabdelkader00churuoft` | A-19b |
   | `source/hanoteau-letourneux-1872` | Hanoteau and Letourneux, La Kabylie et les coutumes kabyles, volume 1 | `bub_gb_8jgbAAAAYAAJ` | A-21, A-30a |
   | `source/hanoteau-poesies-1867` | Hanoteau, Poésies populaires de la Kabylie du Jurjura, 1867 | `posiespopulaire00hanogoog` | A-30a, A-50a |
   | `source/masqueray-cites-1886` | Masqueray, Formation des cités, 1886 | `formationdescit00masquoft` | A-30a |
   | `source/duveyrier-touareg-1864` | Duveyrier, Les Touareg du Nord, 1864 | `lestouaregdunor00duvegoog` | A-26, A-30a |
   | `source/barth-travels-1857` | Barth, Travels and Discoveries, volume 1, 1857 | `Travelsdiscoverv118Bart` | A-07, A-26 |
   | `source/daumas-sahara-1845` | Daumas, Le Sahara algérien, 1845 | `lesaharaalgrie00daumuoft` | A-25, A-30b |
   | `source/largeau-1877` | Largeau, Le Sahara: premier voyage d'exploration, 1877 | `lesaharapremierv00larg` | A-25 |
   | `source/martin-oasis-1908` | Martin, Les oasis sahariennes, 1908 | `lesoasissaharien00mart` | A-07, A-26, A-30b |
   | `source/tillion-oasis-1903` | Tillion, La conquête des oasis sahariennes, 1903 | `laconqutedesoa00till` | A-50a |
   | `source/rinn-marabouts-1884` | Rinn, Marabouts et khouan, 1884 | `maraboutsetkhoua00rinn` | A-54a |
   | `source/basset-manuel-kabyle-1887` | Basset, Manuel de langue kabyle, 1887 | `manueldelanguek00bassgoog` | A-31 |
   | `source/olivier-dictionnaire-kabyle-1878` | Olivier, Dictionnaire français-kabyle, 1878 | `dictionnairefran00oliv` | A-31 |
   | `source/hanoteau-grammaire-kabyle` | Hanoteau, Essai de grammaire kabyle | `essaidegrammaire00hanouoft` | A-31 |
   | `source/hanoteau-tamachek-1860` | Hanoteau, Essai de grammaire de la langue tamachek', 1860 | `essaidegrammair00unkngoog` | A-31 |
   | `source/basset-zenatia-1892` | Basset, Étude sur la Zenatia du Mzab, de Ouargla et de l'Oued-Rir', 1892 | `tudesurlazen00bassuoft` | A-31, A-53 |
   | `source/mercier-chaouia-1896` | G. Mercier, Le Chaouia de l'Aurès, 1896 | `GustaveMercierLeChaouiaDeLAuresEtudeGrammaticale1896` | A-31 |
   | `source/slouschz-1908` | Slouschz, Hébraeo-Phéniciens et Judéo-Berbères, 1908 | `hbrophnicienset00slougoog` | A-30c |

   **The licence is decided by this rule:** `pd` when the book was printed before 1931 and its author and translator died in 1955 or earlier, with the year of death read in Wikidata or in the catalogue of a national library; `read-only` in every other case, and no plate or page is copied from it. The second reader checks each.
4. **Cited, never copied:** Chabot, Recueil des inscriptions libyques, 1940 (`RILRecueilDesInscriptionsLibyques`); de Foucauld, Dictionnaire touareg-français, 1951 (`DictionnaireTouareg-francaisDialecteDeLAhaggar`): both are an uploader's scan of a book that may not be free. `lic` “read-only”. Bourouiba 1982 is modern: no scan of it is opened.
5. Write `docs/work-orders/books-by-order.md`: a part `## A-…` for each order from A-10 to A-55 with the sources that serve it, by `source/…` id. The content orders read this list first.
6. Add the steps `library` and `inscriptions` at the end of `ingest/order.json`. Plan, import, second reader, check, build, `addresses:lock`.
7. What is missing goes into one request to `ground-work`: whole scans of the books that five orders or more name, and the works of “What Algeria's harvest is asked for” that have not come.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- An Arabic book printed in 1931 or later is cited, with at most 40 words. A transcription by a third party is a citation only. “CC BY-IGO” without a version is a link only.
- The host persee.fr and the hosts of `schema/closed-sites.json` are closed: a study there is named by title and link, and no sentence rests on it.
- The text of the Qur'an is never typed.
- A source whose title or address the check `safety` catches has no record and is not cited.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a book has no title page in its scan and another edition would fit;
- two editions of one text give different words for a passage that a page wants.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py sources A-08` | the 48 rows of the table have a record with `lic`, `publisher` and `url`; 0 missing |
| `grep -c '^## A-' docs/work-orders/books-by-order.md` | 41: one part for each order from A-10 to A-55; a part without a source names the request |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-08-reader.md 48` | 0 open: book, year, author's year of death and where it was read, licence, and last the answer |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: sources by licence class; the request to `ground-work`.
