# The Share: decisions

The decisions of the museum of Algeria, each with what was decided, why, and how to reverse it. The shared engine's
decisions (E1 and following) are in `docs/decisions.md` of `amado2k5/museum-engine`. Phase B adds its own decisions
below these, with the next number.

The decisions below are of 26 December 2026, unless one names another day.

## D1 · The idea: The Share

**Decided.** Water shared by a comb: a page is cut into channels whose widths are shares. The colour lies under the
word, as water lies in its channel. The header says Lands, Periods, Peoples, Things, Holders. The move words are
Follow the channel.

**Why.** In the oases the water of a foggara is divided by a stone comb into shares. The museum divides what it
holds in the same way, and a visitor follows one channel. A people is not measured: in the comb of the peoples all
channels are equal. Egypt's museum is entered through a timeline and a room, and Morocco's through its own; a third
museum of the same build would be one site in another colour.

**To reverse.** The idea cannot be changed without a new concept, journeys and architecture. Change `01-concept.md`
first.

## D2 · One page for each thing

**Decided.** The classes that stand at this museum's own addresses: `area` at `/region/<slug>/`. The class address
answers with a permanent redirect. Periods stand at the class address `/period/<slug>/`. Every other class keeps
`/<class>/<slug>/`.

**Why.** Engine decision E16. Two pages for one age or one land would drift apart, and links from sister museums use
the class address.

**To reverse.** Remove the class from `standsFor` in `site/museum.ts` and from `site/design.json`; the engine then
writes the redirects the other way.

## D3 · Words and addresses that are this museum's own

**Decided.** Lists by name stand under `/ledger/`, the page that ties two records is `/channel/`, and the field in
the header says "Find in the museum". The caption that says where a thing is kept: "Holder: <holder>, <city>". After
the comparison the lists moved from `/names/` to `/ledger/` and the page that ties two records from `/between/` to
`/channel/`, because sisters chose the first words too. The field says "Find in the museum", and it searches
everything. After the review the ages became "Periods" at the class address `/period/<slug>/`, because Pakistan has
"Ages" and `/age/`.

**Why.** The eight museums were compared pair by pair (`09-eight-designs-compared.md` in the engine). A word that
two museums share makes them one site.

**To reverse.** Change the word in `03-information-architecture.md` and in `site/design.json`, and add a row to the
redirect table for an address that was published.

## D4 · Typefaces

**Decided.** Reading: EB Garamond. Interface: Inter. Arabic script: Mada. The reading face sets every name.

**Why.** EB Garamond is the book face of the French tradition, here under Algerian text; Inter's figures line up in
columns for the shares. Mada holds the letters of Algerian names. The choice rests on measured coverage
(`docs/engineering/notes/font-lab.md` in the engine), and no sister uses these faces in these roles.

**To reverse.** Change the face in `site/design.json`, run the lab's script for it, and let `check fonts` read the
built pages.

## D5 · Colour

**Decided.** Light ground `#FEFEFE`, dark ground `#1D2019`; links `#1F1B16` and `#F3EEE2`. After the comparison the
dark ground became an olive night (`#1D2019`), away from Sudan's and Indonesia's blues. A link is text with a band
under it; the focus ring is blue so that it is not taken for a band.

**Why.** Each colour is measured on the surface it stands on and meets WCAG 2.2 AA; the table is in
`04-design-system.md`. The colours are those of materials of this land, named in the concept.

**To reverse.** Change the value in `site/design.json`; the contrast check and the comparison with the sisters must
pass again.

## D6 · Motion

**Decided.** The museum has one movement: the chosen channel widens to the full width while the others narrow (280
ms). Nothing else moves, and with reduced motion nothing moves.

**Why.** A movement here says how the museum is travelled. More movement would be decoration, and would cost
visitors on slow devices.

**To reverse.** Remove the movement from `site/design.json`; every page already works without it.

## D7 · The quiet page

**Decided.** No ochre, no indigo, no comb: links have a 1 px line under them in the text colour. No picture as
decoration. The accounts stand in blocks of equal type, divided by a hairline. What the sources agree on comes
first, then the accounts in the order of the frames.

**Why.** Painful history is not a place for the museum's ornament. The order with the agreed facts first is the
editorial method's (section 4).

**To reverse.** Not to be reversed without the founder.

## D8 · Names of armed parties

**Decided.** The front that led the war of independence and its army are named. "Armed Islamist groups" of the 1990s
are not named; the party that was legal from 1989 to 1992 is named, the Islamic Salvation Front, by the founder's
decision of 26 December 2026. Two movements on Algeria's list of 2021 are not named.

**Why.** islam.museum's hard block, and the naming test of the editorial method (section 6). The founder decided the
open names on 26 December 2026; `05-editorial-frames.md` records each one.

**To reverse.** A decision of the founder; then one line in `05-editorial-frames.md`.

## D9 · Plain words in titles

**Decided.** Two of the periods are titled "The coming of Islam and the first Muslim century" and "French rule". The
frames say "the French army took Algiers in 1830 and fought for the rest of the country until 1871". A page on the
1990s is titled "The killings at Raïs, Bentalha and Relizane in 1997 and 1998".

**Why.** The editorial method (section 5) leaves words that carry a judgment to those who use them, also in the
title of an age or of a page.

**To reverse.** Not to be reversed; a title may change to another plain wording.

## D10 · Pictures of human remains

**Decided.** This museum shows no picture of human remains. They are told in words.

**Why.** The remains this museum must speak of are those of people whose communities are present today.

**To reverse.** Not to be reversed without the founder.

## D11 · What the review of 26 December 2026 changed

**Decided.** The comb of the peoples has channels of one width, in the order of the alphabet, without counts. The
rule of two fine lines went, because it is Pakistan's; the band of 3 px and a hairline took its place. Libyco-Berber
is text wherever Unicode has the letters.

**Why.** Two readers with no stake read the eight designs, and the lead ruled on each finding. The changes that
touch what two museums shared are in `09-eight-designs-compared.md` in the engine.

**To reverse.** Each point is reversed like the decision it belongs to. A change that parted two museums needs the
comparison to pass again.

## D12 · Grounds that are this museum's own

**Decided.** The plaster is `#FEFEFE` and the sand of the light theme `#EED7B6`, and the second ground of the dark
theme is the indigo of the band, very dark, `#262540`. They were `#FDFCFA`, `#EDE2CC` (almost the same as a ground
of Egypt's museum) and `#1F2230`.

**Why.** The check of the designs against each other (`fingerprint`) now measures grounds and second grounds of the
eight museums and of Egypt and Morocco with one measure (CIEDE2000), and no two of the same role may stand nearer
than 3.5. The values that stood nearer were moved, each inside its own material. Every colour on them still meets
AA.

**To reverse.** Change `ground2` in `site/design.json`, run the contrast check, and run the fingerprint check in the
engine against the other seven.

## D13 · An emblem, an address for letters, and parts to take

**Decided.** On 27 December 2026 the founder asked for an emblem of the museum's own, an address for letters, a page
for volunteers and a page of the ways to give. The emblem stands before the name in the header, in the footer, in the
browser tab, on the preview card, and large on About, Volunteer and Donate. Volunteer, Shop and Donate are a second
list in the header and the first group of the footer. The address is `algeria@islam.museum`.

**Why.** The five words of the header are ways to divide the museum, and these three are not. So they are a list of
their own, and the words that the museums are compared by stay as they are. This museum has no menu button, so on a
phone the three take a third line in equal parts. The Volunteer page uses the comb for what it is good at: a thin
channel shows where help is wanted. The ways to give have channels of one width, because no way is preferred.

**To reverse.** Take `PART` and the emblem out of `site/templates/shell.ts`, and `volunteer` and `donate` out of
`PAGES` in `site/templates/about.ts`. The two addresses were published, so give each a row in the redirect table that
leads to `/about/`, and write `site/addresses.lock` anew. The former icons and card are in git, at the commit before.

## D14 · The base lists

**Decided on 27 December 2026, order A-01.** The fourteen periods have their years in `schema/periods.json`, letter by
letter as the order states them; four pairs overlap. `schema/holders.json` holds 23 holders; the row of the Ahmed Zabana National Museum waits and `schema/sources.json` 55
sources: the slice had grown from 13 to 36 sources after the order was written, and all of them stay.
`schema/states.json` and `caution.json` are empty in the shape that the importers read. A named people or group without a
page says so in its row (`unwritten` in `site/templates/shell.ts`; the order named `parts.ts`, but the rows are drawn
from `shell.ts` and `shares.ts`).

**A holder's row carries its number of Wikidata** where the table of the order gives one, so that the record of the
holder has it in `ext`. The list of keys in the order leaves it out, and its note on the coin cabinet of Berlin implies it.

**To reverse.** Change the row in its file under `schema/` and run the step `base` again; for the sentence, take the
function `unwritten` and the string `page.unwritten` out.
