# The Share: the design system

26 December 2026. This document fixes how the museum of Algeria looks and moves: colour, type, shape, motion, and
each screen. It follows `01-concept.md` (the idea) and `03-information-architecture.md` (the pages). The numbers
are also in `site/design.json`, which the build and the checks read; where this document and that file differ, the
file is wrong and is corrected. The engine's charter (`docs/engineering/07-eight-designs.md` in `museum-engine`)
says what the eight museums share and what each must own.

Water shared by a comb: a page is cut into channels whose widths are shares. The colour lies under the word, as
water lies in its channel.

## 1. Colour

- White plaster (`ground`) and sand (`ground2`).
- A link is text of the page's own colour with a band 3 px high under it: ochre in the light theme, indigo in the
  dark theme (`band`). A visited link has the same band under text in `ink2`.
- The bars of a comb are sand; the bar of the chosen channel is ochre or indigo with white or dark text on it
  (`accent`, `onAccent`).
- The focus ring is blue, so that it is never taken for a band.

Both themes are complete. The theme follows the visitor's system setting, and a control in the footer changes it; the
choice is kept on the visitor's device and sent nowhere.

| Token | Light | Dark |
|---|---|---|
| `ground` | `#FDFCFA` | `#1D2019` |
| `ground2` | `#EDE2CC` | `#1F2230` |
| `ink` | `#1F1B16` | `#F3EEE2` |
| `ink2` | `#554E44` | `#BDB7A8` |
| `rule` | `#857B68` | `#7C8094` |
| `link` | `#1F1B16` | `#F3EEE2` |
| `band` | `#9E6113` | `#8FA0FF` |
| `visited` | `#554E44` | `#BDB7A8` |
| `accent` | `#9E6113` | `#8FA0FF` |
| `onAccent` | `#FFFFFF` | `#14161F` |
| `focus` | `#1F4E8C` | `#8FA0FF` |

### 1.1 Contrast

Every colour is measured on the surface it stands on. Text needs 4.5 to 1 and a control or a mark needs 3 to 1
(WCAG 2.2, level AA). The engine's contrast check reads the surfaces from `site/design.json` and fails for a colour
in a style sheet that no surface lists.

| Theme | Surface | Colour | Value | On | Ratio | Needs |
|---|---|---|---|---|---|---|
| light | ground | ink | `#1F1B16` | `#FDFCFA` | 16.70 | 4.5 |
| light | ground | ink2 | `#554E44` | `#FDFCFA` | 8.00 | 4.5 |
| light | ground | link | `#1F1B16` | `#FDFCFA` | 16.70 | 4.5 |
| light | ground | visited | `#554E44` | `#FDFCFA` | 8.00 | 4.5 |
| light | ground | rule | `#857B68` | `#FDFCFA` | 4.07 | 3 |
| light | ground | focus | `#1F4E8C` | `#FDFCFA` | 8.11 | 3 |
| light | ground | band | `#9E6113` | `#FDFCFA` | 4.91 | 3 |
| light | ground | accent | `#9E6113` | `#FDFCFA` | 4.91 | 3 |
| light | ground2 | ink | `#1F1B16` | `#EDE2CC` | 13.33 | 4.5 |
| light | ground2 | ink2 | `#554E44` | `#EDE2CC` | 6.39 | 4.5 |
| light | ground2 | link | `#1F1B16` | `#EDE2CC` | 13.33 | 4.5 |
| light | ground2 | visited | `#554E44` | `#EDE2CC` | 6.39 | 4.5 |
| light | ground2 | focus | `#1F4E8C` | `#EDE2CC` | 6.47 | 3 |
| light | ground2 | band | `#9E6113` | `#EDE2CC` | 3.92 | 3 |
| light | accent | onAccent | `#FFFFFF` | `#9E6113` | 5.03 | 4.5 |
| dark | ground | ink | `#F3EEE2` | `#1D2019` | 14.25 | 4.5 |
| dark | ground | ink2 | `#BDB7A8` | `#1D2019` | 8.25 | 4.5 |
| dark | ground | link | `#F3EEE2` | `#1D2019` | 14.25 | 4.5 |
| dark | ground | visited | `#BDB7A8` | `#1D2019` | 8.25 | 4.5 |
| dark | ground | rule | `#7C8094` | `#1D2019` | 4.22 | 3 |
| dark | ground | focus | `#8FA0FF` | `#1D2019` | 6.79 | 3 |
| dark | ground | band | `#8FA0FF` | `#1D2019` | 6.79 | 3 |
| dark | ground | accent | `#8FA0FF` | `#1D2019` | 6.79 | 3 |
| dark | ground2 | ink | `#F3EEE2` | `#1F2230` | 13.64 | 4.5 |
| dark | ground2 | ink2 | `#BDB7A8` | `#1F2230` | 7.90 | 4.5 |
| dark | ground2 | link | `#F3EEE2` | `#1F2230` | 13.64 | 4.5 |
| dark | ground2 | visited | `#BDB7A8` | `#1F2230` | 7.90 | 4.5 |
| dark | ground2 | focus | `#8FA0FF` | `#1F2230` | 6.50 | 3 |
| dark | ground2 | band | `#8FA0FF` | `#1F2230` | 6.50 | 3 |
| dark | accent | onAccent | `#14161F` | `#8FA0FF` | 7.42 | 4.5 |

## 2. Type

| Role | Face | Use |
|---|---|---|
| Reading | EB Garamond | All running text, and every name of a person, a place or a thing, wherever it stands |
| Interface | Inter | The museum's own words, labels and figures |
| Arabic script | Mada | As the table of scripts says |

All faces are under the SIL Open Font License. The measured coverage is in the engine's
`docs/engineering/notes/font-lab.md`. Font files are files of this repository, split by Unicode range and cut to the
characters that the records use. No page fetches a font from another host.

| Step | Size at 20 px base | Use |
|---|---|---|
| -1 | 16 px | notes, captions, the colophon or foot |
| 0 | 20 px | running text |
| 1 | 25 px | lead sentence, headings inside a block |
| 2 | 31.5 px | heading of a block |
| 3 | 39 px | heading of a page on a phone |
| 4 | 49 px | heading of a page |
| 5 | 61 px | the name of the museum on the home page |

- Scale 1.25. Line height 1.5 for running text, 1.2 for headings. Measure 64 characters at most.
- Interface text is 14 px at the least. Headings have weight 600; running text 400.
- Sizes are set in `rem`, so a visitor's own text size is kept. Text can be enlarged to 200 % without loss, and the
  page reflows at 320 px width without sideways scrolling.
- Figures in tables and counts have equal width (`font-variant-numeric: tabular-nums`).
- A string in another script is one element with `lang` and `dir`. Inside a line of another direction it is
  isolated (`<bdi>` or `dir` on its own element). Arabic text in parentheses inside a Latin line is wrapped in the
  isolates U+2066 and U+2069 by the engine, so that the parentheses do not turn.
- The first screen preloads two font files at most: the reading face in weight 400 and the interface face, each
  for the basic Latin range. Every other range loads when a page uses it, with `font-display: swap` and a fallback
  of matched width so that lines do not jump.

### 2.1 Scripts

| Script or language | Face |
|---|---|
| Tamazight in Latin letters | EB Garamond in text, Inter in the interface |
| Tifinagh | Noto Sans Tifinagh |
| Tamazight in Arabic letters, and Arabic | Mada |
| Libyco-Berber | as a picture with its reading, unless the edition prints it in Tifinagh letters |
| Punic | Noto Sans Phoenician |
| Greek | EB Garamond |
| Ottoman Turkish | Mada if `check fonts` passes it |
| Hebrew | Noto Serif Hebrew |
| Names in Latin letters | EB Garamond |

These are the faces proposed for each script. The thin slice proves each one in a browser, with a real name from the
records, and the check `fonts` then holds it for every built page. A script that Unicode does not hold is shown as a
picture of the object, with its reading as text. Search finds a name with and without its marks; the folds for this
museum are in `schema/search.json`.

## 3. Shape and space

- A comb is a row of bars whose widths are shares. Each bar is a link with its name and its count. A share below 6
  % is drawn at 6 % and says its true figure, so that its name can be read.
- Rules are two fine parallel lines: 1 px, a 2 px gap, 1 px.
- Panels and controls have a 2 px corner.
- No lozenge, no star, no tile pattern.

- Corners: controls 2 px, panels 2 px, figures 0 px.
- Space is counted in steps of 4 px: 4, 8, 12, 16, 24, 32, 48, 64, 96.
- Texture: a band 3 px high under every link; rules of two fine parallel lines, 1 px each with a 2 px gap.
  Textures are drawn in CSS or SVG by the build. No texture is a photograph, and none lies behind text.
- Layout: comb. Text column 44 rem at most. Margin: none; the comb is a row of channels on wide screens and a pile
  of bars on phones.

### 3.1 Addresses and words that are this museum's own

- The museum's own structures: `/share/<facet>/`, `/land/<slug>/`, `/land/<slug>/<age>/`, `/age/<slug>/`.
- A class whose page stands at an own address: `area` at `/land/<slug>/`; `period` at `/age/<slug>/`. The class address redirects to it (engine decision E16).
- Lists by name stand under `/ledger/`, and the page that ties two records is `/channel/`.
- The header: Lands, Ages, Peoples, Things, Holders. The field in it says "Find in the museum". The move words: Follow the channel.

## 4. Motion

| Move | Time | Curve | What moves |
|---|---|---|---|
| follow | 280 ms | `cubic-bezier(.2,.6,.2,1)` | the chosen channel widens to the full width while the others narrow |

- These are the only movements of the museum. Nothing moves by itself: no carousel, no parallax, no film that starts
  alone.
- With `prefers-reduced-motion: reduce`, every movement is replaced by an immediate change.
- A movement never carries meaning alone: the page that it leads to has its own address and its own heading.

## 5. Each screen

| Screen | What changes |
|---|---|
| Phone, upright (320 to 430 wide) | The comb is a pile of bars, each as wide as its share of the screen, with its name and count on the bar or beside it where the bar is short. |
| Phone, on its side (740 × 360, 844 × 390) | The comb is a row again; names stand under the bars. |
| Tablet (768 to 1024) | The comb is a row. Text column 44 rem at most. |
| Laptop (1280 to 1440) | The comb spans the page; the text column stands under the chosen channel where its width allows, otherwise centred. |
| Large screen (1920) | As the laptop, base size 22 px. |
| TV and projector (2560, 3840) | Base size 30 px and 44 px. The bars of the comb take the focus from the start of the line, with the left and right keys of a remote. |

- Checked sizes: 320 × 568, 360 × 740, 390 × 844, 430 × 932, 740 × 360, 844 × 390, 768 × 1024, 1024 × 768,
  1280 × 720, 1366 × 768, 1440 × 900, 1920 × 1080, 2560 × 1440, 3840 × 2160.
- From 2560 px up the base size grows, because such a screen is read from across a room. Nothing depends on a
  pointer: every control can be reached and used with the keys of a keyboard or a remote, in the order of the page.
- A phone on its side has little height. No bar stays fixed that takes more than 48 px of it.

## 6. Controls and states

- The focus ring is 3 px in the `focus` colour, 2 px away from the control, on every control and link. It is never
  removed.
- A control is at least 44 by 44 px. A link in running text is exempt, as WCAG allows.
- A part that a script fills has three designed states: an answer, an empty answer, and the service away. The words
  of each are in `03-information-architecture.md`. In the third state the page gives a plain link that does the
  same work without the service.
- Every page is complete without scripts. A script may add a movement or a filter; it never adds content.
- No state is shown by colour alone: the current place has words ("you are here") or `aria-current`, and a mark.

## 7. A slow connection

- The text of a page is in its HTML. Style sheets, fonts and pictures come after it and never hold it back.
- Every picture has its width and height in the HTML, loads lazily below the first screen, and has a text
  alternative. A page is useful before any picture has arrived.
- The budgets for style sheets and scripts are in `museum.json`, and the built check holds them.
- The browser check loads pages over a slow connection (150 ms for each request, pictures half a second late) and
  fails when the page jumps while it arrives.

## 8. The quiet page

A page about painful history carries `data-tone="quiet"`. On it:

- No ochre, no indigo, no comb: links have a 1 px line under them in the text colour.
- No picture as decoration.
- The accounts stand in blocks of equal type, divided by the double rule.

- It never has a preview card with a picture. It uses the museum's text card.

## 9. The preview card

`/share.jpg`, a JPEG of 1200 by 630 px: Plaster ground, the name in EB Garamond with an ochre band under it, and a
comb of five bars. A record with a picture that may be shown uses that picture, cut by the engine. A record under a
frame, or with a caution flag, uses `/share.jpg`.

## 10. What this design does not use

- Nothing that Egypt's or Morocco's museum uses as its voice: their faces, their grounds, their header words, their
  motion.
- No ruin at sunset, no war picture as decoration, no pattern taken from a people as wallpaper.
- No picture of a prophet or a Companion, in any tradition's art. This museum shows no picture of human
  remains: they are told in words.

## 11. What the thin slice proves

- Each face of section 2 with real names, in both themes, at 320 px and at 3840 px.
- Each movement of section 4, with and without reduced motion.
- The contrast table against the rendered page, not only against the tokens.
