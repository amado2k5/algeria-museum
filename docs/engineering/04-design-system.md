# The Share: the design system

26 December 2026. This document fixes how the museum of Algeria looks and moves: colour, type, shape, motion, and
each screen. It follows `01-concept.md` (the idea) and `03-information-architecture.md` (the pages). The numbers
are also in `site/design.json`, which the build and the checks read; where this document and that file differ, the
file is wrong and is corrected. The engine's charter (`docs/engineering/07-eight-designs.md` in `museum-engine`)
says what the eight museums share and what each must own.

Water shared by a comb: a page is cut into channels whose widths are shares. The colour lies under the word, as
water lies in its channel.

## 1. Colour

- White plaster (`ground`) and sand (`ground2`). In the dark theme the second ground is the indigo of the band,
  very dark.
- A link is text of the page's own colour with a band 3 px high under it: ochre in the light theme, indigo in the
  dark theme (`band`). A visited link has the same band under text in `ink2`.
- The bars of a comb are sand; the bar of the chosen channel is ochre or indigo with white or dark text on it
  (`accent`, `onAccent`).
- The focus ring is blue, so that it is never taken for a band.
- A link of the header with the focus lies on top (`position: relative; z-index: 1`): the parts of the header are painted one after the other, and the lines of a later part would cross the ring.

Both themes are complete. The theme follows the visitor's system setting, and a control in the footer changes it; the
choice is kept on the visitor's device and sent nowhere.

| Token | Light | Dark |
|---|---|---|
| `ground` | `#FEFEFE` | `#1D2019` |
| `ground2` | `#EED7B6` | `#262540` |
| `ink` | `#1F1B16` | `#F3EEE2` |
| `ink2` | `#554E44` | `#BDB7A8` |
| `rule` | `#857B68` | `#7C8094` |
| `link` | `#1F1B16` | `#F3EEE2` |
| `band` | `#9E6113` | `#8FA0FF` |
| `visited` | `#554E44` | `#BDB7A8` |
| `accent` | `#9E6113` | `#8FA0FF` |
| `onAccent` | `#FFFFFF` | `#14161F` |
| `focus` | `#1F4E8C` | `#8FA0FF` |
| `focus_on_accent` | `#FEFEFE` | `#1D2019` |

### 1.1 Contrast

Every colour is measured on the surface it stands on. Text needs 4.5 to 1 and a control or a mark needs 3 to 1
(WCAG 2.2, level AA). The engine's contrast check reads the surfaces from `site/design.json` and fails for a colour
in a style sheet that no surface lists.

| Theme | Surface | Colour | Value | On | Ratio | Needs |
|---|---|---|---|---|---|---|
| light | ground | ink | `#1F1B16` | `#FEFEFE` | 16.98 | 4.5 |
| light | ground | ink2 | `#554E44` | `#FEFEFE` | 8.14 | 4.5 |
| light | ground | link | `#1F1B16` | `#FEFEFE` | 16.98 | 4.5 |
| light | ground | visited | `#554E44` | `#FEFEFE` | 8.14 | 4.5 |
| light | ground | rule | `#857B68` | `#FEFEFE` | 4.14 | 3 |
| light | ground | focus | `#1F4E8C` | `#FEFEFE` | 8.24 | 3 |
| light | ground | band | `#9E6113` | `#FEFEFE` | 4.99 | 3 |
| light | ground | accent | `#9E6113` | `#FEFEFE` | 4.99 | 3 |
| light | ground2 | ink | `#1F1B16` | `#EED7B6` | 12.25 | 4.5 |
| light | ground2 | ink2 | `#554E44` | `#EED7B6` | 5.87 | 4.5 |
| light | ground2 | link | `#1F1B16` | `#EED7B6` | 12.25 | 4.5 |
| light | ground2 | visited | `#554E44` | `#EED7B6` | 5.87 | 4.5 |
| light | ground2 | focus | `#1F4E8C` | `#EED7B6` | 5.95 | 3 |
| light | ground2 | band | `#9E6113` | `#EED7B6` | 3.60 | 3 |
| light | accent | onAccent | `#FFFFFF` | `#9E6113` | 5.03 | 4.5 |
| light | accent | focus | `#FEFEFE` | `#9E6113` | 4.99 | 3 |
| dark | ground | ink | `#F3EEE2` | `#1D2019` | 14.25 | 4.5 |
| dark | ground | ink2 | `#BDB7A8` | `#1D2019` | 8.25 | 4.5 |
| dark | ground | link | `#F3EEE2` | `#1D2019` | 14.25 | 4.5 |
| dark | ground | visited | `#BDB7A8` | `#1D2019` | 8.25 | 4.5 |
| dark | ground | rule | `#7C8094` | `#1D2019` | 4.22 | 3 |
| dark | ground | focus | `#8FA0FF` | `#1D2019` | 6.79 | 3 |
| dark | ground | band | `#8FA0FF` | `#1D2019` | 6.79 | 3 |
| dark | ground | accent | `#8FA0FF` | `#1D2019` | 6.79 | 3 |
| dark | ground2 | ink | `#F3EEE2` | `#262540` | 12.76 | 4.5 |
| dark | ground2 | ink2 | `#BDB7A8` | `#262540` | 7.39 | 4.5 |
| dark | ground2 | link | `#F3EEE2` | `#262540` | 12.76 | 4.5 |
| dark | ground2 | visited | `#BDB7A8` | `#262540` | 7.39 | 4.5 |
| dark | ground2 | focus | `#8FA0FF` | `#262540` | 6.08 | 3 |
| dark | ground2 | band | `#8FA0FF` | `#262540` | 6.08 | 3 |
| dark | accent | onAccent | `#14161F` | `#8FA0FF` | 7.42 | 4.5 |
| dark | accent | focus | `#1D2019` | `#8FA0FF` | 6.79 | 3 |

## 2. Type

| Role | Face | Use |
|---|---|---|
| Reading | EB Garamond | All running text, and every name of a person, a place or a thing, wherever it stands |
| Interface | Inter | The museum's own words, labels and figures |
| Arabic script | Mada | As the table of scripts says |
| The sign after the Prophet's name | Share Sign: U+FDFA alone, cut from Scheherazade New 400 | Behind Mada, which lacks the sign. No other use, and no preload |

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
| Libyco-Berber | Noto Sans Tifinagh, as text wherever Unicode has the letters, with a transliteration. A picture of the stone stands beside the text as evidence, never in its place |
| Punic | Noto Sans Phoenician |
| Greek | EB Garamond |
| Ottoman Turkish | Mada if `check fonts` passes it |
| Hebrew | Noto Serif Hebrew |
| Names in Latin letters | EB Garamond |

These faces are chosen from measured coverage of their character maps; joining and shaping are tested in the thin
slice's browser check. That check uses a real name from the records for each script, and the check `fonts` then
holds the face for every built page. A script that Unicode does not hold is shown as a picture of the object, with
its reading as text. Search finds a name with and without its marks; the folds for this museum are in
`schema/search.json`.

### 2.2 Large screens

Running text (step 0) grows with the width of the screen, and every other size grows with it. The numbers are
`type.steps` in `site/design.json`.

| Step | Up to 1599 px | From 1600 px | From 1920 px | From 2560 px | From 3840 px |
|---|---|---|---|---|---|
| -1 | 16 px | 17 px | 18 px | 25.5 px | 37 px |
| 0 | 20 px | 21 px | 22.5 px | 32 px | 46 px |
| 1 | 25 px | 26.5 px | 28 px | 40 px | 57.5 px |
| 2 | 31.5 px | 33 px | 35 px | 50 px | 72 px |
| 3 | 39 px | 41 px | 44 px | 62.5 px | 90 px |
| 4 | 49 px | 51.5 px | 55 px | 78 px | 112.5 px |
| 5 | 61 px | 64 px | 68.5 px | 97.5 px | 140.5 px |
| interface, at the least | 14 px | 14.5 px | 16 px | 22.5 px | 32 px |

- A projector that shows 1280 × 720 gets the same layout as a laptop, with the body size one step up: 21 px, the
  size from 1600 px. The style sheet knows it by a page area of exactly 1280 by 720 px, so a window of exactly that
  size gets it too.
- The columns are set in `rem` and grow with the text, so a line keeps its number of letters.

## 3. Shape and space

- A comb is a row of bars whose widths are shares. Each bar is a link with its name and its count. A share below 6
  % is drawn at 6 % and says its true figure, so that its name can be read.
- In a pile, a bar of half the width or more bears its name and count, and they keep inside it. A shorter bar has them
  beside it. No name stands half on a bar and half beside it.
- A row becomes a pile when it has less than 29 rem of room, and one of five channels or more when it has less than
  44 rem, so that no word breaks. So enlarged text makes a pile again. Below 14 rem (a phone with text at 200 %)
  each bar is a strip 0.6 rem high, and its name and count stand under it with the whole line.
- A people is not measured. In the comb of the peoples every channel has the same width, the order is that of the
  alphabet, and no count stands on the comb. The count of records is on each people's own page.
- There are two rules: the band of 3 px that lies under a link stands at the head of a part, and a hairline of 1
  px divides two blocks.
- Panels and controls have a 2 px corner.
- No lozenge, no star, no tile pattern.

- Corners: controls 2 px, panels 2 px, figures 0 px.
- Space is counted in steps of 4 px: 4, 8, 12, 16, 24, 32, 48, 64, 96.
- Texture: a band 3 px high under every link and at the head of a part; a hairline of 1 px between two blocks.
  Textures are drawn in CSS or SVG by the build. No texture is a photograph, and none lies behind text.
- Layout: comb. Text column 44 rem at most. Margin: none; the comb is a row of channels on wide screens and a pile
  of bars on phones.

- The emblem is `site/static/emblem.svg`. It stands on its own tile, so one drawing serves both themes. It has 1.8 rem
  before the name in the header, 2 rem in the footer, and on About, Volunteer and Donate 6 rem on a phone and 8 rem on a
  wider screen. `tools/emblem.mjs` makes the icons and the preview card from it.
- What visitors can choose freely stands in equal parts: Volunteer, Shop and Donate in the header of a phone, and the
  ways to give.

### 3.1 Addresses and words that are this museum's own

- The museum's own structures: `/share/<facet>/`, `/region/<slug>/`, `/region/<slug>/<period>/`.
- A class whose page stands at an own address: `area` at `/region/<slug>/`. The class address redirects to it (engine decision E16).
- Periods stand at the class address `/period/<slug>/`, without an address of their own.
- Lists by name stand under `/ledger/`, and the page that ties two records is `/channel/`.
- The header: Lands, Periods, Peoples, Things, Holders. The field in it says "Find in the museum". The move words:
  Follow the channel.
- The caption that says where a thing is kept: "Holder: <holder>, <city>". It never has "From here." before it.
- The footer has this museum's own words: "How the shares are counted", "Sources and licences", "Open data".
- The page on how this museum was made has the title "Who made this museum" and stands at `/about/colophon/`.
- No map draws a border line (decision E30 of the engine). The note on borders stands under the map.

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
| Phone, upright (320 to 430 wide) | The comb is a pile of bars, each as wide as its share of the screen, with its name and count on the bar or beside it where the bar is short. In the comb of the peoples all bars are equal and have no count. |
| Phone, on its side (740 × 360, 844 × 390) | The comb is a row again; names stand under the bars. |
| Tablet (768 to 1024) | The comb is a row; one of five channels or more only where it has 44 rem of room. Text column 44 rem at most. |
| Laptop (1280 to 1440) | The comb spans the page; the text column stands under the chosen channel where its width allows, otherwise centred. |
| Projector (1280 × 720) | The same layout as the laptop, with the body size one step up: 21 px. |
| Wide screen (1600) | As the laptop, base size 21 px. |
| Large screen (1920) | As the laptop, base size 22.5 px. |
| TV and projector (2560, 3840) | Base size 32 px and 46 px. The bars of the comb take the focus from the start of the line, with the left and right keys of a remote. |

- This design is drawn for these sizes, and the thin slice tests it at them: 320 × 568, 360 × 740, 390 × 844,
  430 × 932, 740 × 360, 844 × 390, 768 × 1024, 1024 × 768, 1280 × 720, 1366 × 768, 1440 × 900, 1600 × 900,
  1920 × 1080, 2560 × 1440, 3840 × 2160.
- From 1600 px up the base size grows by the steps of section 2.2, because a large screen is read from further away.
- Nothing depends on a pointer: every control can be reached and used with the keys of a keyboard or a remote,
  in the order of the page.
- A phone on its side has little height. No bar stays fixed that takes more than 48 px of it.

## 6. Controls and states

- The focus ring is 3 px in the `focus` colour, 2 px away from the control, on every control and link. It is never
  removed. On a block of the `accent` colour it takes `focus_on_accent`. It has 3 to 1 on every ground (section 1.1).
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
- The accounts stand in blocks of equal type, divided by a hairline.

- It never has a preview card with a picture. It uses the museum's text card.

## 9. The preview card

`/share.jpg`, a JPEG of 1200 by 630 px: Plaster ground, the name in EB Garamond with an ochre band under it, the
emblem, and a comb of five bars. A record with a picture that may be shown uses that picture, cut by the engine. A record under a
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

## 12. The land map

Shares of land: the north is white, the desert is tan, and the coast is a firm line.

The file `site/map-styles.json` holds these colours for both themes. The engine draws the land with them
(order E-09, `tools/maps/build-basemap.py`), and the moving map takes the colour of its places from it
(`03-information-architecture.md`, section 2.32). The file is final, by decision E30 of the engine; no order changes it.

| What it is | Name in the file | Light | Dark |
|---|---|---|---|
| The ground of the page | `background` | `#FEFEFE` | `#1D2019` |
| Bare land, in shadow | `land.shadow` | `#DDC29B` | `#1B1A2E` |
| Bare land, flat | `land.flat` | `#F1DFC3` | `#2A2946` |
| Bare land, in the light | `land.light` | `#FCF5EA` | `#403E63` |
| Farmland, in shadow | `cultivated.shadow` | `#DCDFD3` | `#22271B` |
| Farmland, flat | `cultivated.flat` | `#EAEDE3` | `#2D3324` |
| Farmland, in the light | `cultivated.light` | `#F6F8F2` | `#3A422F` |
| Scrub | `scrub` | `#EDE6D3` | `#2B2E36` |
| Built land | `built` | `#C9BBA5` | `#4B4657` |
| Wetland | `wetland` | `#CBDAD9` | `#27393F` |
| Shallow water | `water_shallow` | `#A9BEDA` | `#24447C` |
| Deep water | `water_deep` | `#D3DEEC` | `#122C58` |
| Rivers | `river_line` | `#7F9FCB` | `#4560A6` |
| Canals | `canal_line` | `#A9BEDA` | `#2A3F73` |
| The coast | `coast_line` | `#1F1B16` | `#F3EEE2` |
| A place on the map | `point` | `#1F4E8C` | `#F3EEE2` |
| Strength of scrub, a share of 1 | `scrub_strength` | 0.6 | 0.6 |
| Strength of built land, a share of 1 | `built_strength` | 0.8 | 0.8 |
| Strength of the coast, a share of 1 | `coast_strength` | 0.7 | 0.4 |
| Strength of the relief on farmland, a share of 1 | `relief_on_cultivated` | 0.5 | 0.5 |

- A place has at least 3 to 1 against every layer of the land, the shadows included.
- The picture of the land holds no border and no name.
