# The Share: the information architecture

26 December 2026. This document lists every page type, every address and the navigation of algeria.islam.museum. It
follows from `01-concept.md`, which is the law, from `05-editorial-frames.md`, and from `02-journeys.md`. A builder
makes the pages from it without a decision of their own.

Real names of the engine stand in code letters: `recordView`, `figure`, `data-fills`. `<n>` is a number that the
build reads. `<slug>` is the last part of an address.

## 1. The tree of addresses

```
/                                    the comb (home)
/share/                              every way to divide what the museum holds
/share/region/                         Lands: the comb by land
/share/period/                       Periods: the comb by period
/share/people/                       Peoples: the peoples and communities, in equal channels
/share/kind/                         Things: the comb by kind of thing
/share/holder/                       Holders: the comb by holder
/share/language/                     the comb of the sources by their language
/share/language/<lang>/              the sources in one language
/region/<slug>/                        a land (stands for the class area)
/region/<slug>/<period>/               one land in one period
/period/<slug>/                      a period (class period)
/place/<slug>/                       a city, a town, a village, an oasis, a site
/monument/<slug>/                    a monument or a site with buildings
/route/<slug>/                       a road or a crossing
/object/<slug>/                      an object
/holder/<slug>/                      a museum, a library or an archive
/person/<slug>/                      a person
/group/<slug>/                       a people, a community or an institution
/state/<slug>/                       a state or a dynasty
/event/<slug>/                       an event
/work/<slug>/                        a work
/topic/<slug>/                       a subject
/source/<slug>/                      a source
/story/<slug>/                       a story
/<class>/<slug>/<group>/             the full list of one group of connections of a record
/ledger/                              every list from A to Z
/ledger/<class>/                      the names of one class
/ledger/<class>/<letter>/             the names under one letter
/ledger/<class>/kind/<kind>/          the records of one kind
/search/                             the answers of the field
/map/                                the map
/channel/                            how two records are joined
/about/                              the pages about the museum
/about/volunteer/                    Volunteer
/about/donate/                       Donate
/about/method/                       How the shares are counted
/about/sources/                      Sources and licences
/about/licences/                     The licences, one by one
/about/data/                         Open data
/about/api/                          Open API, and MCP for AI
/about/cite/                         Cite a page
/about/accessibility/                Ways to read this museum
/about/privacy/                      What we do not collect
/about/colophon/                     Who made this museum
/404.html                            the page for an address that does not exist
/sitemap.xml   /robots.txt   /llms.txt     written by the engine
```

A list with more than 100 rows has further pages: `<address>2/`, `<address>3/`. `listView` makes these addresses.

`<class>` under `/ledger/` is one of: `place`, `monument`, `route`, `object`, `holder`, `person`, `group`, `state`,
`event`, `work`, `topic`, `source`, `story`. The class `media` has no page.

### One page per thing

| Class | The museum's own structure | Where the page is | What the class address does |
|---|---|---|---|
| `area` | a land | `/region/<slug>/` | `/area/<slug>/` redirects for good to `/region/<slug>/` |
| `period` | a period | `/period/<slug>/` | it is the page |
| the 13 others | none | `/<class>/<slug>/` | it is the page |

Links inside the museum always use the final address. The page of one land in one period has one address, under the
land. The page of the period links to it there.

### The lists that the engine asks for

`classIndex` of the museum: `area` is `/share/region/`, `period` is `/share/period/`, and every other class is
`/ledger/<class>/`. The engine builds the address of a list of one kind from it: `/ledger/<class>/kind/<kind>/`.

## 2. The page types

| No. | Page type | Address | Family | Picture card |
|---|---|---|---|---|
| 1 | The comb (home) | `/` | `home` | no |
| 2 | The shares | `/share/` | `shares` | no |
| 3 | Lands | `/share/region/` | `share-land` | no |
| 4 | Periods | `/share/period/` | `share-period` | no |
| 5 | Peoples | `/share/people/` | `share-people` | no |
| 6 | Things | `/share/kind/` | `share-kind` | no |
| 7 | Holders | `/share/holder/` | `share-holder` | no |
| 8 | Languages of the sources | `/share/language/` | `share-language` | no |
| 9 | Sources in one language | `/share/language/<lang>/` | `language` | no |
| 10 | A land | `/region/<slug>/` | `land` | yes |
| 11 | A period | `/period/<slug>/` | `period` | yes |
| 12 | A land in a period | `/region/<slug>/<period>/` | `land-period` | no |
| 13 | A place | `/place/<slug>/` | `place` | yes |
| 14 | A monument | `/monument/<slug>/` | `monument` | yes |
| 15 | A road | `/route/<slug>/` | `route` | yes |
| 16 | An object | `/object/<slug>/` | `object` | yes |
| 17 | A holder, and what it keeps of this country | `/holder/<slug>/` | `holder` | yes |
| 18 | A person | `/person/<slug>/` | `person` | yes |
| 19 | A people, a community, an institution | `/group/<slug>/` | `group` | yes |
| 20 | A state | `/state/<slug>/` | `state` | yes |
| 21 | An event | `/event/<slug>/` | `event` | yes |
| 22 | A work or a subject | `/work/<slug>/`, `/topic/<slug>/` | `work` | yes |
| 23 | A source | `/source/<slug>/` | `source` | no |
| 24 | A story | `/story/<slug>/` | `story` | yes |
| 25 | A quiet page | the address of its record | `quiet` | never |
| 26 | The full list of a group | `/<class>/<slug>/<group>/` | `connections` | no |
| 27 | Every list | `/ledger/` | `names` | no |
| 28 | The names of a class | `/ledger/<class>/` | `names-class` | no |
| 29 | One letter | `/ledger/<class>/<letter>/` | `letter` | no |
| 30 | One kind | `/ledger/<class>/kind/<kind>/` | `kind` | no |
| 31 | The answers | `/search/` | `search` | no |
| 32 | The map | `/map/` | `map` | no |
| 33 | Between two records | `/channel/` | `between` | no |
| 34 | About the museum | `/about/`, `/about/<page>/` | `about` | no |
| 35 | No such page | `/404.html` | none: `ctx.notFound` | no |

"Yes" means: when `recordView` gives a `card`, and the record has no caution flag and no frame. "No" means the
museum's own text card, `/share.jpg`.

### 2.0 What every page has

**The frame of the page,** in this order: the skip link; the header (section 3); the content of `main`; the footer.
`head()` writes the head. Its title is `<page> · The Share`.

**The comb.** One template draws every comb. It is an ordered list of links. Each link has a name and a count, and
the build writes its share into the link as a number that CSS turns into a width.

- **The comb of the peoples is different** (2.5): its channels are equal, in the order of the alphabet, and have no
  count. The rules on widths, counts and "No record yet" below do not hold for it.
- The line over it: "Each channel is as wide as its share of <n> records."
- A channel has a least width. Where it is drawn wider than its share, the words "drawn wider than its share" stand
  after its count.
- A channel with no record is not drawn. A line under the comb names it: "No record yet: <names>." Each name is a
  link when it has a page.
- What the data does not state has a channel of its own, so that the channels add up to the whole: "Land not
  stated", "Period not stated", "Holder not named", "Language not stated". It leads to the A to Z list of the class,
  or to `/ledger/` where the comb holds several classes.
- A comb of lands and a comb of periods always have all their channels. Any other comb has twelve at most, and then
  "All others", which leads to the full list.
- On a phone held upright, every comb is a pile of bars. On every other screen, a comb of eight channels or fewer is
  a row, and a longer one is a pile. With enlarged text a row becomes a pile when it no longer has room.
- Without CSS and for a screen reader it is a list: "<name>, <n> records, <n> in every hundred".
- A record is counted once in a comb. Two combs differ, and each says so in one line: holders, and what a record is
  joined to.

**What is counted.** A comb counts the records of the ten classes in `STORY_CLASSES`: state, person, place,
monument, object, event, work, topic, group and route. Holders and sources have combs of their own.

**The channel to this page.** One line above the title (section 3).

**Follow the channel.** The last block of every page, a `nav` with that heading. It is a plain list with counts and
no widths, because its lines are not parts of one whole. A record page has up to five lines, each only when the data
gives it:

1. "Next along this channel: <name>", from `later` of `recordView`, or from `way.next`.
2. The land: "<land>, <n> records".
3. The period: "<period>, <n> records".
4. The kind: "<kind>, <n> records", to `/ledger/<class>/kind/<kind>/`.
5. The holder, on an object: "<holder>, <n> objects".

**Sources and citing.** On a record page, the block "Sources" stands before "Follow the channel". It has one
`sourceLine` for each row of `sources`, and then "Cite this page" with `citeName`, the name of the museum and the
address. On a quiet page the sources stand under each part (2.25).

**A subject under a frame, met on another page.** One plain sentence with its source, and the link to the quiet
page. In a list it is a row with words only.

**Scripts.** Every part that a script fills has `data-fills="<name>"`. The museum has five: `names-found`,
`texts-found`, `map`, `between-names` and `between`. No other page type below has a part that a script fills. Their
form without scripts is therefore the page itself, and its text says "the same page". The switch of the theme is a
button that stays hidden until its script runs.

**Titles and descriptions.** "Title" below is what goes into `head()` before `· The Share`. A record uses
`fullTitle` and `description` of `recordView`.

### 2.1 The comb (home): `/`

- **For:** the first choice. A visitor types a name or follows a channel.
- **Blocks:**
  1. the name of the museum and "This museum divides what it holds into shares that everyone can see.";
  2. the field "Find in the museum", which searches everything;
  3. the first comb, with one open picture in each channel that has one;
  4. the line "No record yet";
  5. "Other ways to divide": links to the six shares, each with one line;
  6. "Stories to follow": up to three stories, by importance;
  7. "Follow the channel": the widest channel, the thinnest channel, and "Every list from A to Z".
- **Data:** `areaView` for each land (`total`), `store.areas`, `thumb` for the pictures, `rowOf` for the stories.
- **Fields:** `area`, `img`, `imp`, `flags`.
- **Pictures:** the most important record of the channel for which `hasThumb` is true. Never a record under a frame.
- **Without scripts:** the same page. The field is a plain form that opens `/search/`.
- **Three states:** no part of this page is filled by a script.
- **Title:** the title of `museum.json`, "The Share". The description is the tagline of `museum.json`: "The whole
  history of Algeria, in shares that everyone can see."
- **Card:** `/share.jpg`. **Family:** `home`.

### 2.2 The shares: `/share/`

- **For:** the list of every way to divide what the museum holds.
- **Blocks:**
  1. title and one sentence;
  2. six entries (Lands, Periods, Peoples, Things, Holders, Languages of the sources), each with its three widest
     channels as words and its link; Peoples has its link and one sentence, and no widest channel;
  3. "How the shares are counted", a link;
  4. "Follow the channel": the six shares.
- **Data:** the counts of pages 3 to 8. **Fields:** none of its own.
- **Without scripts:** the same page. **Three states:** none.
- **Title:** "The shares". **Description:** "Six ways to divide what this museum holds."
- **Card:** `/share.jpg`. **Family:** `shares`.

### 2.3 Lands: `/share/region/`

- **For:** the whole country at once, and the comparison that the concept asks for.
- **Blocks:**
  1. title;
  2. the comb by land;
  3. a table: the land and its share of the records; then its share of the country's area and of the country's people,
     each with its sources and its year, where the records of the provinces give them;
  4. the lands as a list, each with one sentence and its provinces;
  5. neighbouring lands, where a period reaches over the border;
  6. "On the map", a link to `/map/`;
  7. the sources of the table;
  8. "Follow the channel".
- **Data:** `areaView` for each land, `store.areas`, `sourceRows`, `cites`.
- **Fields:** `area` of each record. The record of a land holds only its name, its sentence, its order and its
  provinces, so it has no such fact. The page takes the two shares from the records of the provinces: it adds up their
  facts on area, and on the people in one census year, each with its source.
- **Without scripts:** the same page. **Three states:** none.
- **A share is left out,** with its whole column, until every province of the country has the fact with a source. A
  sum over some of the provinces is never printed.
- **Title:** "Lands". **Description:** "The lands of Algeria, each as wide as its share of the records of this
  museum."
- **Card:** `/share.jpg`. **Family:** `share-land`.

### 2.4 Periods: `/share/period/`

- **For:** time. Each period is a channel, and its length in years stands beside it in words.
- **Blocks:**
  1. title;
  2. the comb by period, in the order of time; each channel has its name, its count and its years;
  3. the line "The width is the share of the records. The years say how long the period was.";
  4. the line "Two periods can overlap. A record stands in one of them.";
  5. for each period, its best known events;
  6. "Follow the channel".
- **Data:** `store.chapters`, `chapterView` (`total`, `years`), `timelineView` for the events.
- **Fields:** `chapter`, `start`, `end`; the edge `in_period`, which a record states itself where periods overlap.
- **Without scripts:** the same page. **Three states:** none.
- **Title:** "Periods". **Description:** "The periods of the history of Algeria, each as wide as its share of the
  records of this museum."
- **Card:** `/share.jpg`. **Family:** `share-period`.

### 2.5 Peoples: `/share/people/`

- **For:** the peoples and communities of the land, each with a strand of its own.
- **Blocks:**
  1. title;
  2. the line "A people is not measured here. Every channel is equal, in the order of the alphabet.";
  3. the comb: one channel for each people and community, all of the same width, in the order of the alphabet, with no
     count;
  4. the line "Each people's own page says how many records this museum holds of it.";
  5. a list with each people's own name and one sentence;
  6. "Every person from A to Z", a link to `/ledger/person/`;
  7. "Every people and group from A to Z", a link to `/ledger/group/`;
  8. "Follow the channel".
- **Data:** the `group` records of the kinds `people` and `religious-community`; `rowOf`; `name`.
- **Fields:** `kind`, `names`, `desc`.
- **Order and width:** no people stands first or wider because it has more records. This comb always has all its
  channels, so that no people is put under "All others". A people with no record yet has the same channel.
- **Pictures:** none. A picture of one person does not stand for a people.
- **Without scripts:** the same page. **Three states:** none.
- **Title:** "Peoples". **Description:** "The peoples of Algeria, in the order of the alphabet, each under its own
  name."
- **Card:** `/share.jpg`. **Family:** `share-people`.

### 2.6 Things: `/share/kind/`

- **For:** what people made: objects, monuments and works.
- **Blocks:**
  1. title;
  2. three combs, one under another: objects by kind, monuments by kind, works by kind; each has its own total;
  3. "Who holds this?": one sentence with the counts of page 7 and a link to it;
  4. "Subjects", a link to `/ledger/topic/`;
  5. "Follow the channel".
- **Data:** `store.byClass`, `kindLabel`, `keepersLine`.
- **Fields:** `cls`, `kind`.
- **A channel leads to** `/ledger/<class>/kind/<kind>/`.
- **Without scripts:** the same page. **Three states:** none.
- **Title:** "Things". **Description:** "The objects, monuments and works of this museum, by kind."
- **Card:** `/share.jpg`. **Family:** `share-kind`.

### 2.7 Holders: `/share/holder/`

- **For:** the question "Who holds this?" for everything at once.
- **Blocks:**
  1. title;
  2. the first comb, with up to four channels: "Kept in Algeria", "Kept abroad", "Kept in both", "Holder not named";
  3. the paragraph of `keepersLine`;
  4. the second comb: the holders, the largest first;
  5. the line "An object with two holders is counted at both.";
  6. "What came back": the objects and remains whose holder states a return, in words, when there are any;
  7. the holders by country, as a list;
  8. "Follow the channel".
- **Data:** `holdings` (`objects`, `named`, `inHolders`, `holders`, `keepers`), `keepersLine`.
- **Fields:** the edge `held_by` of an object; the country of a holder, from its own record.
- **Words:** the museum does not call a taken object a gift. It says what the holder states.
- **The channels lead to** the list lower on the page for the first comb, and to `/holder/<slug>/` for the second.
- **Pictures:** none. Remains are told in words.
- **Without scripts:** the same page. **Three states:** none.
- **Title:** "Holders". **Description:** "Which museums and libraries keep the things of Algeria, and where they
  stand."
- **Card:** `/share.jpg`. **Family:** `share-holder`.

### 2.8 Languages of the sources: `/share/language/`

- **For:** to show in which languages the sources speak, and so whose voices the museum has.
- **Blocks:**
  1. title;
  2. the comb of the sources by language, with the line "Each channel is as wide as its share of <n> sources.";
  3. one sentence on what the comb does not say: "It counts sources. It does not say how often each one is used.";
  4. "Follow the channel".
- **Data:** `store.byClass` for `source`, `langName`.
- **Fields:** the fact `language` of a source. A source with several languages stands under the first that it
  states.
- **Without scripts:** the same page. **Three states:** none.
- **Title:** "Languages of the sources". **Description:** "In which languages the sources of this museum are written."
- **Card:** `/share.jpg`. **Family:** `share-language`.

### 2.9 Sources in one language: `/share/language/<lang>/`

- **For:** the list behind one channel of page 8.
- **Blocks:**
  1. the channel to this page;
  2. title;
  3. the comb of these sources by kind;
  4. the list;
  5. the numbered pages;
  6. "Follow the channel".
- **The list stands in the order of the channels.** A channel leads to the place in the list where its sources
  begin.
- **Data:** `listView`. **Fields:** `kind`, `label`, `start`, the fact `language`.
- **Without scripts:** the same page. **Three states:** none.
- **Title:** "Sources in <language>". **Description:** "The sources of this museum that are written in <language>."
- **Card:** `/share.jpg`. **Family:** `language`.

### 2.10 A land: `/region/<slug>/`

- **For:** one land: its places, its periods, its peoples and its languages.
- **Blocks:**
  1. the channel to this page;
  2. title and name line;
  3. one sentence;
  4. the comb of the land by period;
  5. "Beside the records": its share of the country's area and people, with sources, by the rule of 2.3; without them
     the block is left out;
  6. the account;
  7. the lead picture;
  8. provinces and places;
  9. peoples and languages;
  10. the best known records by class, each group with its count and its link;
  11. "Written as";
  12. the neighbouring lands, by name;
  13. sources;
  14. "Follow the channel".
- **Data:** `areaView` (`record`, `total`, `groups`, `chapters`, `units`, `before`, `after`), `figure`, `cites`,
  `name`.
- **Fields:** the record of the class `area`: `names`, `desc`, `facts`, `img`, `src`; and `area` of all others.
- **A channel leads to** `/region/<slug>/<period>/`.
- **Pictures:** the lead picture is a place or a thing of the land. No picture of dunes at sunset.
- **Without scripts:** the same page. **Three states:** none.
- **With no record:** "The museum has no record of this land yet." The provinces still stand.
- **Title:** the name of the land. **Description:** `description` of its record.
- **Card:** a picture card when the rule of the table allows it. **Family:** `land`.

### 2.11 A period: `/period/<slug>/`

- **For:** one period: its states, its peoples and its places, and what the knowledge rests on.
- **Blocks:**
  1. the channel to this page;
  2. title and years, with the Hijri years from 622 CE on;
  3. one sentence;
  4. the comb of the period by land;
  5. the account;
  6. "States";
  7. "Peoples";
  8. "Places";
  9. "Events", in the order of time;
  10. "Persons", "Things" and the other classes;
  11. "What this period rests on": the comb of its sources by kind;
  12. neighbouring lands of this period, with links to a live sister;
  13. sources;
  14. "Follow the channel": the next period and the period before it.
- **Data:** `chapterView` (`record`, `years`, `total`, `groups`, `areas`, `earlier`, `later`), `timelineView`,
  `hijri`, `sourceRows`.
- **Fields:** the record of the class `period`: `label`, `desc`, `start`, `end`, `src`; `chapter`, `kind` and `src`
  of all others.
- **The count of sources:** each source of a record of this period is counted once. A channel leads to
  `/ledger/source/kind/<kind>/`.
- **A channel leads to** `/region/<land>/<slug>/`.
- **Titles of periods** are those of the concept, word for word.
- **The periods "French rule" and "The war of independence"** have the quiet tone: their comb is a plain list with
  counts, and they have no lead picture. Their text gives dated facts and links to the quiet pages.
- **Without scripts:** the same page. **Three states:** none.
- **With no record:** "The museum has no record of this period yet."
- **Title:** the title of the period. **Description:** `description` of its record.
- **Card:** a picture card when allowed; never for the two periods with the quiet tone. **Family:** `period`.

### 2.12 A land in a period: `/region/<slug>/<period>/`

- **For:** the page that a channel of a land or of a period opens.
- **Blocks:**
  1. the channel to this page;
  2. title and years;
  3. the comb by class: places, states, persons, things and the others;
  4. the groups under it, the best known first;
  5. "Follow the channel": the same land in the next period, the same period as a whole, the land as a whole.
- **Data:** `crossingView` (`total`, `groups`, `years`), `thumb`.
- **Fields:** `area`, `chapter`, `cls`, `imp`.
- **A channel leads to** its group lower on the page. A group has 100 rows at most, and then a link to the A to Z
  list of the class.
- **Without scripts:** the same page. **Three states:** none.
- **With no record:** the page is not made. The line "No record yet" on the land and on the period names it without a
  link.
- **Title:** "<land>: <period>". **Description:** "What this museum holds of <land> in the period “<period>”."
- **Card:** `/share.jpg`. **Family:** `land-period`.

### 2.13 A place: `/place/<slug>/`

- **For:** the visitor's own town, village or oasis. This is the page most visitors look for.
- **Blocks:**
  1. the channel to this page: everything, the land, the province, the district;
  2. the kind;
  3. title and name line;
  4. one sentence;
  5. the comb of what the museum holds about it, by class;
  6. the lead picture;
  7. the account;
  8. its periods: the periods of the records tied to it, as a list with counts;
  9. the groups of connections, monuments first;
  10. "Where it is": the still drawing, the position in numbers and its doubt, and "On the map";
  11. "Near this place";
  12. facts;
  13. "Written as";
  14. more pictures;
  15. "Named in these books";
  16. "Identifiers";
  17. sources;
  18. "Follow the channel".
- **Data:** `recordView` with `near: { km: 50, most: 8 }` (`within`, `forms`, `names`, `groups`, `position`, `near`,
  `books`, `ids`, `pictures`, `remarks`), `figure`, `name`, `cites`.
- **Fields:** `kind`, `names`, `desc`, `geo`, `geop`, `area`, `rel`, `facts`, `ext`, `img`, `src`, `flags`.
- **The comb** counts the records in `groups`, by class. A record that is tied twice is counted once. A channel
  leads to its group on the page.
- **The field `through` of `recordView` is not used:** it counts the whole land, and here it would look like the
  place.
- **With no tied record:** "This museum holds the name and the position of this place, and nothing more yet." There
  is then no comb.
- **Without scripts:** the same page. **Three states:** none.
- **Title:** `fullTitle`, which adds the unit where two places share a name. **Description:** `description`.
- **Card:** a picture card when allowed. **Family:** `place`.

### 2.14 A monument: `/monument/<slug>/`

- **For:** what stands, or stood, in one spot.
- **Blocks:** those of a place, with these differences: after the sentence stand its years and who had it built; the
  block "What stands and what is lost" replaces "its periods"; things found there stand first among the connections.
- **Data and fields:** as 2.13, with `dates`, and the edges `built`, `commissioned_by`, `found_at`.
- **Pictures:** a building, a plan or a site. An old postcard stands only as an object of history, with its context.
- **Without scripts:** the same page. **Three states:** none.
- **Title and description:** `fullTitle`, `description`. **Card:** when allowed. **Family:** `monument`.

### 2.15 A road: `/route/<slug>/`

- **For:** a road or a crossing, above all the roads across the central Sahara.
- **Blocks:**
  1. the channel to this page;
  2. title and name line;
  3. one sentence and years;
  4. the stops in order, each a link with its land;
  5. the account;
  6. what travelled on it, as the sources state it;
  7. "Written as";
  8. sources;
  9. "Follow the channel": the lands that the road crosses.
- **Data:** `recordView` (`stops`, `groups`). **Fields:** `stops`, `rel`, `names`, `src`.
- **Words:** the trade in enslaved people is told under its frame, on its own quiet page. This page links to it.
- **Without scripts:** the same page. **Three states:** none.
- **Title and description:** `fullTitle`, `description`. **Card:** when allowed. **Family:** `route`.

### 2.16 An object: `/object/<slug>/`

- **For:** one thing, where it comes from and who keeps it.
- **Blocks:**
  1. the channel to this page;
  2. the kind;
  3. title and name line;
  4. **"Who holds this?"**: the line "Holder: <holder>, <city>", its country, the museum number and a link to its
     page;
  5. the picture;
  6. one sentence and years;
  7. "How it came there": the provenance that the holder states, a return included;
  8. the account;
  9. facts: where it was made, where it was found, the material, the size;
  10. "Written as" and the text of an inscription with its reading; Libyco-Berber and Tifinagh stand as text wherever
      Unicode has the letters, with a transliteration, and a picture of the stone is the evidence beside them;
  11. connections;
  12. the comb of the holders of this kind;
  13. "Identifiers" and the licence of the data;
  14. sources;
  15. "Follow the channel".
- **Data:** `recordView` (`kept`, `facts`, `groups`, `ids`, `pictures`), `figure`, `credit`, `holdings`.
- **Fields:** the edges `held_by`, `found_at`, `made_in`; the facts on provenance; `img`, `flags`, `ext`, `src`.
- **With no holder in the sources:** "The sources of this museum name no holder."
- **With no provenance:** "This museum has not read what the holder says of how it came there."
- **Pictures:** `figure` holds the rules. A figure of a prophet or a Companion is not shown, and its notice stands
  in its place. Human remains are told in words: this museum gives such a record no picture at all.
- **Without scripts:** the same page. A 3D model is a link to its file. **Three states:** none.
- **Title and description:** `fullTitle`, which adds the holder and the number; `description`. **Card:** when
  allowed. **Family:** `object`.

### 2.17 A holder, and what it keeps of this country: `/holder/<slug>/`

- **For:** a museum, a library or an archive, in Algeria or abroad.
- **Blocks:**
  1. the channel to this page: everything, "Kept in Algeria" or "Kept abroad", the holder;
  2. title, name line, city and country;
  3. "What it keeps of this country: <n> objects in this museum's records";
  4. the comb of these objects by kind;
  5. a second comb: by the land where they were found or made;
  6. "How they came there", as the holder states it, with returns and what is asked for;
  7. the best known objects, with pictures, and the link to the full list;
  8. its website and its open data;
  9. sources;
  10. "Follow the channel": the next holder in the same country.
- **Data:** `recordView` (`groups`, `facts`, `ids`), `holdings`, `listView` for the full list, `thumb`.
- **Fields:** the edges `held_by` that point here; `located_in`; `facts`; `src`.
- **The channels lead to** the full list for a kind, and to `/region/<slug>/` for a land.
- **The line that prevents a mistake:** "This counts the records of this museum. The holder may keep more."
- **The full list** is `/holder/<slug>/i-held-by-object/`, made as page type 26.
- **Without scripts:** the same page. **Three states:** none.
- **Title and description:** `fullTitle`, `description`. **Card:** when allowed. **Family:** `holder`.

### 2.18 A person: `/person/<slug>/`

- **For:** one life.
- **Blocks:**
  1. the channel to this page;
  2. title and name line;
  3. one sentence;
  4. born and died, with the Hijri years;
  5. the picture, when it is allowed;
  6. the account;
  7. offices, with their years;
  8. connections: family, teachers, works, places;
  9. "Written as";
  10. sources;
  11. "Follow the channel".
- **Data:** `recordView` (`dates`, `facts`, `groups`, `home`), `honorific`, `hijri`, `figure`.
- **Fields:** `start`, `end`, `names`, `rel`, `img`, `flags`, `own`, `src`.
- **A person whom islam.museum holds** has the line "The home of this person is islam.museum." and the link.
- **Pictures:** none of a prophet or a Companion. A living private person has no page.
- **Without scripts:** the same page. **Three states:** none.
- **Title and description:** `fullTitle`, `description`. **Card:** when allowed. **Family:** `person`.

### 2.19 A people, a community, an institution: `/group/<slug>/`

- **For:** a people in its own words; also an order, a society, a school.
- **Blocks:**
  1. the channel to this page;
  2. title: the name that the group uses for itself;
  3. name line;
  4. one sentence;
  5. "What the sources agree on", with its sources;
  6. the sentence on the order of the accounts;
  7. the accounts in channels of equal width, in the order of the frame, each with its sources; for most peoples
     these are "<Community>'s own account" and "Academic consensus";
  8. the tension cards and "The words that people use";
  9. its places;
  10. its languages;
  11. "This museum holds <n> records of this people", then its persons, its works and its things, with counts; a
      record of two peoples is counted on both pages;
  12. "Written as", with the names that others gave and who used them;
  13. the same people in a live sister;
  14. "Cite this page";
  15. "Follow the channel".
- **Data:** `recordView` (`groups`, `names`, `account`), `name`, `sourceRows`.
- **Fields:** `kind`, `names`, `rel`, `flags`, `src`; the label of each account.
- **An institution** has no accounts: a plain account stands in place of blocks 5 to 8, and "Sources" stands before
  "Cite this page".
- **The order can differ.** The frame of the subject decides it. On the page about the Ibadis their own account comes
  first, and then the academic consensus. On the question on which Muslims differ, Sunni sources come first, then the
  academic consensus or debate, then the Ibadi account. For the harkis the academic work and the two states come
  before the account of the families.
- **A people never gets a rank.** The page has no "tribe" as a rank and no words of colour as a rank.
- **Without scripts:** the same page. **Three states:** none.
- **Title and description:** `fullTitle`, `description`.
- **Card:** a page under a frame has the text card. An institution may have a picture card. **Family:** `group`.

### 2.20 A state: `/state/<slug>/`

- **For:** a state or a dynasty: its land, its rulers, its towns.
- **Blocks:**
  1. the channel to this page;
  2. title and name line;
  3. one sentence and years, with the Hijri years;
  4. the home of the subject, when it is another museum;
  5. the account;
  6. its rulers in order, with years;
  7. its capital and its places;
  8. its events;
  9. its things: coins, buildings, works;
  10. the states before and after it;
  11. "Written as";
  12. sources;
  13. "Follow the channel".
- **Data:** `recordView` (`home`, `groups`, `dates`), `homeOf`, `hijri`.
- **Fields:** the edges `ruler_of`, `capital_of`, `successor_of`, `under_state`; `own`; `src`.
- **A state whose home is a sister** has blocks 1 to 5, a short account of what it did on this land, and block 13.
  The link stands only when the sister is live.
- **The Rustamids** are under a frame: their page is a page of accounts (2.25) and also has blocks 6 to 11.
- **Without scripts:** the same page. **Three states:** none.
- **Title and description:** `fullTitle`, `description`. **Card:** when allowed. **Family:** `state`.

### 2.21 An event: `/event/<slug>/`

- **For:** something that happened at one time and in one place.
- **Blocks:**
  1. the channel to this page;
  2. the kind;
  3. title, date and place;
  4. one sentence;
  5. the account;
  6. who took part;
  7. its places and its things;
  8. how it is remembered;
  9. sources;
  10. "Follow the channel": the next event of the period.
- **Data:** `recordView` (`dates`, `groups`, `later`), `hijri`. **Fields:** `start`, `end`, `rel`, `flags`, `src`.
- **The kind on the page.** Some kinds of the engine are words that carry a judgment (section 5 of the method). For
  an event of such a kind, and for every event under a frame, the kind reads "Event": here, in every list, in the
  description and in the answers of the field.
- **A painful event** is a quiet page (2.25).
- **Without scripts:** the same page. **Three states:** none.
- **Title and description:** `fullTitle`, `description`. **Card:** when allowed. **Family:** `event`.

### 2.22 A work or a subject: `/work/<slug>/`, `/topic/<slug>/`

- **For:** a book, a poem, a law, a song; and a subject such as a craft, a script, a plant.
- **Blocks:**
  1. the channel to this page;
  2. the kind;
  3. title and name line;
  4. one sentence and years;
  5. the picture;
  6. the account;
  7. connections;
  8. "Written as";
  9. sources;
  10. "Follow the channel".
- **What differs:** a work has its author, its language and where a copy is kept. A subject has examples first:
  things, places and works that belong to it.
- **Data:** `recordView`, `figure`. **Fields:** the edges `author_of`, `written_by`, `about`, `example_of`,
  `held_by`; `facts`; `flags`; `src`.
- **Pictures:** a painting that imagines the country for foreign eyes is never decoration. It stands only as a
  record with its context.
- **Without scripts:** the same page. **Three states:** none.
- **Title and description:** `fullTitle`, `description`. **Card:** when allowed. **Family:** `work`.

### 2.23 A source: `/source/<slug>/`

- **For:** a visitor who wants to know what a statement rests on.
- **Blocks:**
  1. the channel to this page: everything, "Languages of the sources", the language;
  2. the kind;
  3. title in its own script and in English;
  4. author, year, publisher;
  5. where to read it;
  6. its licence;
  7. "What rests on it": the comb of the records that name it, by class;
  8. the list of these records;
  9. "Follow the channel": the language, the kind.
- **Data:** `recordView` (`facts`, `ids`), `rowOf`, `listView` when the list is long.
- **Fields:** `kind`, the facts `author`, `year`, `publisher`, `language`; `ext`; `src` of all records.
- **A source whose title or address names a listed organisation** is not in the museum.
- **Without scripts:** the same page. **Three states:** none.
- **Title and description:** `fullTitle`, `description`. **Card:** `/share.jpg`. **Family:** `source`.

### 2.24 A story: `/story/<slug>/`

- **For:** one subject followed through several periods or lands. In this museum a story is a channel that a visitor
  follows from its mouth to its last garden.
- **Blocks:**
  1. the channel to this page: everything, "Stories to follow";
  2. title and one sentence;
  3. the opening;
  4. the parts, one under another; each part has a hairline at its left edge, its heading, its place and its period
     as links, one picture, its text, and "Go on from here" with its records;
  5. in the margin of each part, one line: "The museum holds <n> records of <land> in this period.";
  6. labelled accounts, where a part has them, in equal channels;
  7. who wrote it and when;
  8. sources;
  9. "Follow the channel": the next story, and the land and the period of the last part.
- **Data:** `store.stories` (`intro`, `parts`, `see`, `views`), `prose`, `Notes`, `figure`, `sourceRows`,
  `crossingView` for the count.
- **Fields:** the story file in `content/en/story/`: title, kind, line, parts.
- **No story** tells a subject of the quiet page as its main thread. It says one sentence and links.
- **Without scripts:** the same page. **Three states:** none.
- **Title:** the title of the story. **Description:** its one sentence. **Card:** when allowed. **Family:** `story`.

### 2.25 A quiet page, at the address of its record

- **For:** painful history, and every other subject under a frame.
- **Two tones, one order.** The kinds A, B and C of the frames, and the page on the remains returned from Paris
  (`QUIET_PAGES` in `site/templates/shell.ts` holds its id), have `data-tone="quiet"`: no ochre, no indigo, no comb,
  no movement, no picture as decoration. The kinds D, E, F and the other pages of kind G have the same blocks in the
  same order, with the usual colours. This document calls them pages of accounts.
- **Blocks:**
  1. the channel to this page, in words, without counts;
  2. title, date and place, and the name line;
  3. **"What the sources agree on"**: dated facts and counted figures, each figure with who counted it, when, and
     the range; its sources directly under it;
  4. "The order of these accounts is fixed and says nothing about their weight.";
  5. the accounts, in the order of the frame, in channels of equal width; each has its label, its text and its
     sources directly under it;
  6. **"What is read in more than one way"**: the tension cards; each has its question, what is agreed, the readings
     with label and sources, and what is open;
  7. **"The words that people use"**: each word that the frame leaves to others, with who uses it;
  8. on the pages about the years 1992 to 2002, the sentence of section 4 of the frames, word for word (below);
  9. "Cite this page", and "A second reader, an AI model, read this page on <date>";
  10. the way out: "A calmer page: <name>".
- **On a page of accounts,** the lists of the class follow block 7: places, persons and things for a people, rulers
  and towns for a state. Its last block is "Follow the channel" and not the way out.
- **The sentence of block 8:** "This museum names an armed group of the modern period only if it became a government,
  an army or a legal party, or signed a published agreement with a state, and no official list of terrorist
  organisations holds it. For every other group it tells what was done, where, when and to whom."
- **Equal channels.** The accounts stand side by side where each is at least 18 rem wide; else they stand one under
  another, each over the full width. A width never follows the number of sources.
- **Data:** `recordView` (`dates`, `names`, `sources`), `sourceRows`, `sourceLine`, `cites`, `tensionView`, the
  label list of `schema/perspectives.json`, the review file of the page.
- **Fields:** the frame of the record, the agreed core, the accounts with their labels, the words, the way out, the
  tension cards, the flags.
- **The order on the war of independence:** the finding of the UN General Assembly (its resolutions, dated); Academic
  consensus or debate; the Official positions of Algeria and France, dated; then the accounts of the fighters, of the
  families of the harkis, of the Europeans of Algeria, of the Jews, and of the Algerians in France.
- **When the page exists:** only after a second reader has read it. The reader is an AI model with no part in writing
  the page. The founder decided the sentences for the years 1992 to 2002 on 26 December 2026.
- **Pictures:** a map, a document, a memorial, a building, a list of names that is published. Never the dead, the
  wounded or the detained; never a severed head or a skull. Remains are told in words.
- **Without scripts:** the same page. **Three states:** none.
- **Title:** the title in the frame's own words, for example "The killings at Raïs, Bentalha and Relizane in 1997
  and 1998". No title holds a word that carries a judgment. **Description:** the first sentence of the agreed core,
  not the plain line of the engine.
- **Card:** always `/share.jpg`. The structured data of the page names no picture either. **Family:** `quiet`.

### 2.26 The full list of a group: `/<class>/<slug>/<group>/`

- **For:** a group of connections that is longer than the page of the record gives.
- **Blocks:**
  1. the channel to this page;
  2. title;
  3. the comb of the list;
  4. the list;
  5. the numbered pages;
  6. "Follow the channel": back to the record, its land, its period.
- **The comb of the list:** things by kind; places by district or province; everything else by period.
- **Data:** `connections` (`key`, `list`, `url`, `cert`), `listView`, `thumb`. **Fields:** `kind`, `chapter`,
  `within`.
- **The list stands in the order of the channels.** A channel leads to the place in the list where its records
  begin.
- **Without scripts:** the same page. **Three states:** none.
- **Title:** "<record>: <group>", and ", page <n>" from the second page on. **Description:** "<n> records: <group>,
  <record>."
- **Card:** `/share.jpg`. **Family:** `connections`.

### 2.27 Every list: `/ledger/`

- **For:** the way in that needs no script and no idea of what to type.
- **Blocks:**
  1. title "Every list from A to Z";
  2. the comb of the ten classes;
  3. the lists of holders, sources and stories, with counts;
  4. "Follow the channel": the five header words.
- **Data:** `store.byClass`, the plural of each class in the museum's words. **Fields:** `cls`.
- **Without scripts:** the same page. **Three states:** none.
- **Title:** "Every list from A to Z". **Description:** "All the names of this museum, by kind and by letter."
- **Card:** `/share.jpg`. **Family:** `names`.

### 2.28 The names of a class: `/ledger/<class>/`

- **For:** a visitor who knows what kind of thing they look for.
- **Blocks:**
  1. the channel to this page;
  2. title and count;
  3. the comb of the class;
  4. the letters, each with its count;
  5. the best known records;
  6. the kinds, each with its count;
  7. "Follow the channel".
- **The comb of the class:** places, monuments and roads by land; persons, states, events and works by period; objects
  and holders by "Kept in Algeria" and "Kept abroad"; the others by kind. A channel leads to the land, the period,
  `/share/holder/` or the kind.
- **Data:** `azView` (`letters`, `featured`, `total`). **Fields:** `sort`, `imp`, `kind`, `area`, `chapter`.
- **Without scripts:** the same page. **Three states:** none.
- **Title:** "<Class> from A to Z". **Description:** "The <class> of this museum, by first letter."
- **Card:** `/share.jpg`. **Family:** `names-class`.

### 2.29 One letter: `/ledger/<class>/<letter>/`

- **For:** the rows behind one letter.
- **Blocks:**
  1. the channel to this page;
  2. title and count;
  3. the letters again;
  4. the list;
  5. the numbered pages;
  6. "Follow the channel": the next letter.
- **Data:** `azView`, `listView`, `rowOf`, `letterOf`. **Fields:** `label`, `names`, `kind`, `within`, `start`,
  `desc`.
- **A row** has the name, the name in another script, the kind, the unit or the holder, and the years. A record
  without a page of its own is a row without a link.
- **This list has no comb of its own:** it is itself one channel of the letters, and the letters above it carry the
  counts.
- **Without scripts:** the same page. **Three states:** none.
- **Title:** "<Class>: <letter>". **Description:** "The <class> of this museum whose names begin with <letter>."
- **Card:** `/share.jpg`. **Family:** `letter`.

### 2.30 One kind: `/ledger/<class>/kind/<kind>/`

- **For:** all records of one kind, and for a scholar the comb of holders of a kind of object.
- **Blocks:**
  1. the channel to this page;
  2. title and count;
  3. the comb: objects by holder; every other class by land;
  4. the list, in the order of the channels;
  5. the numbered pages;
  6. "Follow the channel". A channel leads to the place in the list where its records begin.
- **Data:** `listView`, `kindLabel`, `thumb`. **Fields:** `kind`, `held_by`, `area`.
- **Kinds whose word carries a judgment** have no list of their own. Their records stand under "Event".
- **Without scripts:** the same page. **Three states:** none.
- **Title:** "<Kind>". **Description:** "The records of the kind “<kind>”."
- **Card:** `/share.jpg`. **Family:** `kind`.

### 2.31 The answers: `/search/`

- **For:** the answers to the two fields. The page has the title "Find in the museum".
- **Blocks:**
  1. title;
  2. the field, with the word that was asked;
  3. the line that a screen reader hears;
  4. the names found;
  5. similar spellings;
  6. "In the texts of the museum";
  7. "Every list from A to Z", always there, with places first;
  8. "Follow the channel": the five header words.
- **Data:** `search-keys.js` (`answer`, `scopeOf`, `statusOf`, `within`) and `search-text.js` of the engine, in a
  script of the museum; for block 7, `store.byClass`.
- **Fields:** `label`, `names`, `kind`, `within`, `ext`.
- **The field searches everything,** from the home page as from the header. Over the answers stands the link "Only
  places", which adds `in=place`. The page then says "Only places are given." and has the link "Look in the whole
  museum for “<word>”".
- **Spellings that count as one.** This list is the content of `schema/search.json`:
  - Arabic with and without vowel marks; the forms of hamza and alif; ta marbuta and ha; alif maqsura and ya;
  - French letters with and without accents and cedilla;
  - the Kabyle letters beside plain ones: ɛ and "a" or nothing, ɣ and "gh", č and "ch", ǧ and "dj", and ḍ, ṭ, ẓ, ḥ,
    ṣ without their dots;
  - Tifinagh beside its transliteration;
  - the French and the English spellings of one sound: "ou" and "u" or "w", "dj" and "j", "ch" and "sh", "gh" and
    "r" where a source writes it so; and a name with and without "el-" or "al-".

  The list grows from the names in the data. The thin slice proves it with a list of questions, each with the record
  that must answer it.
- **Without scripts:** "The word was not looked up, because scripts are off in this browser. The lists from A to Z
  hold every name." Block 7 stands under it.
- **Before a word is asked:** "Type a town, a village, a person, a thing or a museum number."
- **With one letter:** "Type two letters or more."
- **Three states of `data-fills="names-found"`:**
  - an answer: "<n> names for “<word>”", and the list; for one name, "1 name for “<word>”";
  - an answer with similar spellings only: "No name is written “<word>”. These names are written in a similar way.";
  - an empty answer: "Nothing is named “<word>” here. Try fewer letters or another spelling. The lists from A to Z
    hold every name.";
  - the service away: "The names did not load. Every place stands in the list of places from A to Z.", with a link
    to `/ledger/place/`.
- **Three states of `data-fills="texts-found"`:**
  - an answer: "In the texts of the museum: <n> passages", and the list;
  - an empty answer: "No text of the museum uses these words.";
  - the service away: "The texts did not load. The names above do not depend on them."
- **Title:** "Find in the museum". **Description:** "Find a place, a person or a thing by its name, in any script."
- **Card:** `/share.jpg`. **Family:** `search`.

### 2.32 The map: `/map/`

- **For:** to see where things are, and to find what is near.
- **Blocks:**
  1. title;
  2. the map;
  3. "What the map does not say": the sentence that the map draws no border line, and the note on Western Sahara in
     the words of the frame;
  4. the lands as a list, each with its still drawing and its count;
  5. sources of the map;
  6. "Follow the channel": the lands.
- **Data:** the map reader and the tiles of the engine; `areaView` (`units`, `total`); the still drawing in the
  frame of `museum.json`.
- **The moving map** is the engine's part of order E-15: `site/kit/atlas.ts` prints its element, and
  `site/scripts/atlas.js` fills it, with the colours of `site/map-styles.json` (`04-design-system.md`, section 12).
  The still map and the lists stand first, and the page is complete with them. The script lays the moving map over the
  still one only when the tiles, the index and the points are there. Nothing is asked of another host.
- **Its files.** The index is `/map/index.json`: `{ "frame", "tiles": { "light", "dark" }, "first", "files": [{
  "file", "box", "group" }], "groups", "notes", "credits" }`. A point is `[lat, lon, id, name, group, step 1 to 3,
  rank 0 to 99, name in its own script or null, its language or null]`. The order of the map says how the points are
  cut into files. No file is above 100 KB. The files hold only records with a sure position, and none that `no_points`
  of `ingest/maps.json` names.
- **Its address** is `#<zoom>/<lat>/<lon>`. A function of the museum reads its own form, `#<class>/<slug>`. The point
  of the record in the still drawing of its land has that id, so the link holds without scripts. Nothing of the
  address reaches a server.
- **Lines and credit.** The picture of the land holds no border. Overlays are off at first, each with its source and
  date. The museum's sentence on borders and the full credit stand under the map and are always visible.
- **Fields:** `geo`, `geop`, `flags`, `area`, `label`.
- **A point** has one colour, whatever its class: `point` of `site/map-styles.json`. A doubtful point is not drawn.
  The moving map holds only sure positions; on a still drawing a rough one has an open ring.
- **Borders:** no map draws a border line (decision E30 of the engine).
- **A record under a frame** has its point and its title, with no picture.
- **Without scripts:** the still drawing of the whole country in block 2, the other blocks, and the line "The moving
  map needs scripts. The lands below lead to every place."
- **Three states of `data-fills="map"`:**
  - an answer: "<n> places in this view. Choose a point to read its name.";
  - an empty answer: "No place with a known position lies in this view.", with the button "Back to the whole
    country";
  - the service away: "The map did not load. The lands below lead to every place."
- **Title:** "The map". **Description:** "The places of Algeria that this museum holds, on one map."
- **Card:** `/share.jpg`. **Family:** `map`.

### 2.33 Between two records: `/channel/`

- **For:** "How is this joined to another record?" It gives the steps between two records that the visitor chose.
- **Blocks:**
  1. title;
  2. two fields, "From" and "To", and the button "Find the steps";
  3. the answer: each step as a sentence with two links;
  4. how many records the service covers, from the plan file of the graph;
  5. three examples that the build proves, as plain sentences with links;
  6. "Follow the channel".
- **Data:** the graph service of the engine, its question on the shortest paths, with six steps at most; the names
  index of the engine for the two fields; `connections` for the examples.
- **Fields:** the edges of the records; `label`.
- **How it is reached:** from the block of connections of each record page, by the link "How is this joined to
  another record?", with this record already in "From".
- **Without scripts:** "This page needs scripts to find the steps. The page of each record lists what it is joined
  to." Block 5 stands under it.
- **Three states of `data-fills="between-names"`** (the names offered under a field):
  - an answer: "<n> names. Choose one.";
  - an empty answer: "Nothing is named “<word>” here. Try fewer letters.";
  - the service away: "The names did not load. The lists from A to Z hold every name."
- **Three states of `data-fills="between"`:**
  - an answer: "<n> steps from <name> to <name>", and the steps;
  - an empty answer: "These two are not joined in this museum's records.";
  - the service away: "The service that finds the steps is resting. The page of each record is complete without it."
- **Title:** "Between two records". **Description:** "How two records of this museum are joined, step by step."
- **Card:** `/share.jpg`. **Family:** `between`.

### 2.34 About the museum: `/about/` and its pages

- **For:** how the museum works, in plain words.
- **Blocks of each page:**
  1. the channel to this page;
  2. title;
  3. the text;
  4. "Follow the channel": the next page about the museum.
- **The pages:**
  - `/about/`: what the museum is, whose family it belongs to, the emblem, the address for letters
    (`algeria@islam.museum`: questions, comments, concerns, outreach and volunteering), the parts that a visitor can
    take, and links to the others;
  - `/about/volunteer/`: the comb of the lands and the comb of the languages of the sources show where the museum is
    thin. Under them stands what a visitor could add: a place, a source in Arabic or in Tamazight, a people's name for
    itself, the words of the foggara, a careful reading. Then the address for letters;
  - `/about/donate/`: the money goes to the whole family of islam.museum; no access is sold, and a gift buys no say;
    the seven ways to give of `https://islam.museum/en/support/`, as channels of one width, because the museum prefers
    none. `tests/take-a-part.test.ts` holds each address;
  - `/about/method/`, "How the shares are counted": what a comb counts; the least width; what "not stated" means;
    how a record gets its land and its period; how a page under a frame is made and read; the sentence on the names of
    armed groups, word for word as in 2.25; that private living people are not named; how many records the graph
    holds;
  - `/about/sources/`, "Sources and licences": the collections of data, each with its licence, and the way to the
    comb of languages;
  - `/about/licences/`: the licence of the texts, of the data and of the pictures;
  - `/about/data/`, "Open data": the files to download, each with its size and its licence;
  - `/about/api/`, "Open API": the records as JSON, the MCP server for AI, the questions to the graph, the terms. The engine writes the words (`site/kit/api-page.ts`); each heading keeps the id of the engine, because the footer leads to `#mcp`;
  - `/about/cite/`: how to cite a page, a record and the whole, and the day of the edition;
  - `/about/accessibility/`: how to read with a keyboard, a screen reader or no scripts; what is not yet good; how
    to tell the museum;
  - `/about/privacy/`, "What we do not collect": no cookies, no accounts, no tracking; that a word typed in a field
    stands in the address of the answers; the sentences "This museum sets no cookie and keeps no record of its
    visitors. Its host, Cloudflare, handles each request as its own policy says."; the script that the host adds to
    each page, by name; what happens with a letter, and with a gift;
  - `/about/colophon/`: the source of the idea (the stone comb of the oases), the typefaces, and how to
    report a mistake. This is the page on how the museum was made. It says: "AI agents built this museum under the
    direction of the founder of islam.museum." It also says that the second reader of a page is an AI model.
- **Data:** `holdings`, `sourceRows`, `licenceOf`, `textLicence`, `dataTermsLine`, `editionDay`, `repositoryUrl`.
  **Fields:** `kind`, `facts` and `ext` of the sources.
- **Without scripts:** the same page. **Three states:** none.
- **Title:** the name of the page. **Description:** its first sentence.
- **Card:** `/share.jpg`. **Family:** `about`.

### 2.35 No such page: `/404.html`

- **For:** a visitor with a wrong or an old address.
- **Blocks:**
  1. title "No channel leads here";
  2. "This address has no page in this museum. A name or one of the lists will bring you back.";
  3. the field "Find in the museum";
  4. "Follow the channel": the five header words and "Every list from A to Z".
- **Data:** none. **Fields:** none.
- **Without scripts:** the same page. **Three states:** none. The field is a plain form.
- **Title:** "No channel leads here". **Description:** the tagline. `index: false`, so no search engine lists it.
- **Card:** `/share.jpg`. **Family:** none; `ctx.notFound` writes it, and the browser check opens it by its address.

## 3. Navigation

### The header

| Order | Word | Address | On a phone |
|---|---|---|---|
| 1 | The Share (the name) | `/` | first line, left |
| 2 | Lands | `/share/region/` | second line |
| 3 | Periods | `/share/period/` | second line |
| 4 | Peoples | `/share/people/` | second line |
| 5 | Things | `/share/kind/` | second line |
| 6 | Holders | `/share/holder/` | second line |
| 7 | Volunteer | `/about/volunteer/` | third line |
| 8 | Shop | `https://shop.islam.museum/` | third line |
| 9 | Donate | `/about/donate/` | third line |
| 10 | the field "Find in the museum" | `/search/` | the link "Find", first line, right |

- The five words stand in one line at every size. There is no menu button. If a large text size makes them wider
  than the screen, they go on in a new line.
- Volunteer, Shop and Donate are a second list, "Take a part". On a phone they have three equal parts of the third line,
  with a hairline between them. From 640 px they stand at the end of the line of the five words, and from 1440 px the
  whole header is one line.
- The emblem stands before the name. It is decoration there: the name is the text of the link.
- The word of the page, or of the share that holds it, has `aria-current`, and the 3 px band under it.
- The header scrolls away with the page.
- **The skip link** is the first thing in the page: "Go to the page". It leads to `main`.
- **The switch of the theme** has the words "Light" and "Dark". It stands in the footer. It is hidden without
  scripts, and the page then follows the device.
- **The language switch** will stand in the header, after the field. The museum is in English now, so nothing is
  drawn there and no empty space is kept.

### The footer

| Group | Words | Address |
|---|---|---|
| Take a part | the emblem, Volunteer | `/about/volunteer/` |
| | Shop | `https://shop.islam.museum/` |
| | Donate | `/about/donate/` |
| | `algeria@islam.museum` | the address for letters |
| The counts | How the shares are counted | `/about/method/` |
| | Sources and licences | `/about/sources/` |
| | Open data | `/about/data/` |
| | Open API, MCP for AI (put in by the engine) | `/about/api/`, `/about/api/#mcp` |
| | Every list from A to Z | `/ledger/` |
| | The map | `/map/` |
| Use it | About this museum | `/about/` |
| | Cite a page | `/about/cite/` |
| | Ways to read this museum | `/about/accessibility/` |
| | What we do not collect | `/about/privacy/` |
| | Who made this museum | `/about/colophon/` |
| This device | the switch "Light" and "Dark" | none |
| Sisters | islam.museum, and each sister that is live | their own addresses |

Links to sister museums stand in the footer and on a shared subject, and nowhere else. The registry says which
sisters are live.

### The move words

"Follow the channel" is the only move. It stands in one place on every page: as the heading of the last block. A
channel of a comb needs no such words, because the channel is itself the link. Movement: the channel that was chosen
widens to the full width while the others narrow (decision D6). A quiet page has no such words and no movement; its
last line is "A calmer page: <name>".

### Where the visitor is: the channel to this page

- It is one line above the title. It reads from the widest channel to the narrowest, and each part is a link with
  its count: "Everything <n>", "<land> <n>", "<province> <n>".
- Between two parts stands a hairline, shorter at each step. It is drawn by CSS and is not read aloud.
- Its name for a screen reader is "The channel to this page".
- On the page of a people it reads "Everything", "Peoples", without counts.
- A place, a monument and an event go by land. A person, a state and a work go by period. An object goes by holder. A
  source goes by language. A list goes by its share.
- On a phone, a long line breaks between two parts and never inside one.
- On a quiet page it is plain words without counts and without lines.

## 4. Names and titles

**The order on the page.**

1. The title is the English form of the name, or the form in Latin letters that the sources use most.
2. The name line stands under it: one name in each language that is not written in Latin letters, from `forms`. The
   order is Arabic, Tamazight in Tifinagh, Tamazight in Arabic letters, Libyco-Berber, Punic, Greek, Hebrew, then
   any other.
3. Tamazight in Latin letters stands before them when a source gives it as the own name of the place or the people.
   The museum adds it, because `forms` holds only other scripts.
4. Every form stands in the block "Written as": the form, its language, its kind, who used it, and its source. A
   French spelling from the years of French rule stands there with the source that used it.

**The faces.** EB Garamond sets every name in Latin letters, also in the header, in a comb and in a list. Mada sets
Arabic. Tifinagh, Punic and Hebrew have their Noto faces. Inter sets the museum's own words and its figures. Every
script is text. Libyco-Berber and Tifinagh are text wherever Unicode has the letters, with a transliteration. A
picture of the stone is the evidence beside the text, never in place of it. `name` marks each one with its language
and isolates it.

**Dates.**

- Years are BCE and CE. Years from 1000 CE on have no letters after them, as `date` writes them.
- From 622 CE on, the Hijri year stands beside the date, with the word "computed". `hijri` writes it.
- A year of a reign, or a date in another calendar, stands as the source gives it, with the year in CE beside it.
- A date that is not exact says so in words: "about", "before", "the <n>th century".
- A period has its years in words from `schema/periods.json`. No page takes a year from the working table of the
  concept.

**Titles.** `head()` writes `<page> · The Share`. Two records of one name are told apart by `fullTitle`: a place by
its unit, an object by its holder and number, a person by years.

**Slugs.** The slug is made from the English title by the id registry of the ingest, once, and never changes. It has
small letters a to z, digits and hyphens. Marks over and under letters fall away, and so do ʿ and ʾ. The letter ɛ is
left out as ʿ is, and ɣ becomes gh. When two records of a class have one name, the more important keeps the plain
slug, and the other adds its province or its year.

## 5. Each screen

| Screen | Home | A record page (a place) | Lands and Periods |
|---|---|---|---|
| Phone upright | field, then a pile | one column; comb is a pile | pile; the table is a list |
| Phone on its side | name and field in one line; row | title and sentence come first | row or pile |
| Tablet | field; row | one column; pictures in two | row or pile |
| Laptop | row over the full width | text column; facts beside it | table under the comb |
| Large TV | larger text; row; strong ring | same column, larger text | fewer bars in one view |
| Projector | as a laptop, text one step larger; light theme | no text on a picture | counts beside the bars |

- **The sizes:** phone upright, 360 to 430 wide; phone on its side, 740 × 360 and 844 × 390; large TV, 1920 × 1080
  from three metres; projector, 1280 × 720 with weak contrast.
- The theme follows the device. On a projector the light theme is the clearer one, and the switch in the footer
  gives it.
- "Row" and "pile" are the two forms of the comb (2.0).
- A bar is at least 44 pixels high on every touch screen.
- No screen has a fixed header, a fixed footer or a part that covers another.
- The accounts of a quiet page stand one under another on every phone, also on its side.

## 6. Figures the museum states about itself

Every figure is read from the data when the museum is built. None is typed. The check `claims` reads them again.

| Figure | Where it stands | Read from |
|---|---|---|
| "<n> records" over a comb | every comb | `store.byClass`, the ten classes |
| the count of a land | home, Lands, trails | `areaView().total` |
| the count of a period | Periods, trails | `chapterView().total` |
| the count of a land in a period | lands, periods, stories | `crossingView().total` |
| the count of a people | the people's own page, and nowhere else | `connections` of its record |
| the count of a kind | Things, lists of kinds | `kind` of each record |
| objects in Algeria, abroad, both, not named | Holders, Things | `held_by` and the holder's country |
| "<n> objects" of a holder | Holders, a holder | `holdings().keepers` |
| sources by language and by kind | Languages, a period | facts and `kind` of the sources |
| what rests on a source | a source | `src` of all records |
| rows and letters | lists | `listView`, `azView` |
| records in the graph | Between, the method page | `derived/graph-plan.json` |
| size of a data file | Open data | the file that the build wrote |

A share in words is its count divided by the count of its comb, in whole parts of a hundred. A share under one part
says "less than 1 in every hundred".

The share of the country's area and people is not a figure of the museum. It is added up from the facts of the
provinces, each with its source.

## 7. What waits for the material

| Open choice of the concept | Page types that it changes |
|---|---|
| The exact lands, and which province belongs to which: from the gazetteer | 1, 3, 10, 12, 13, 32 |
| The first channels of the home comb: when the first import is counted | 1 |
| How much the museum holds of each land, the Sahara included: when the import is counted | 1, 3, 10, 12 |
| The least width of a channel: when the counts are known | every page with a comb except 5 |
| Which Libyco-Berber inscriptions have a text that can be set in letters: from the first import | 16, 22 |
| The slice has no harvested picture: requests are sent to the ground-work session | 1, 13, 20, 21 |

- Until the first import is counted, the home comb is the comb by land, because land is the plainest first
  division. No text says beforehand which channel is wide or thin.
- Until pictures are there, a channel and a record have words only. No picture stands in for a missing one.
- The question to the founder in section 4 of the frames was decided on 26 December 2026: pages about the votes, and
  about the years after them, name the Islamic Salvation Front as section 4 of the frames does. The armed groups of
  those years are not named.

## 8. Choices made in this document

1. The header words lead to pages under `/share/`: `land`, `period`, `people`, `kind` and `holder`.
2. `people` is a sixth way to divide. The concept names five; the header word Peoples needs a page.
3. `/share/` itself is a page: the list of the six ways.
4. One land in one period has the address `/region/<slug>/<period>/`. The period links to it there.
5. The lists from A to Z stand under `/ledger/`.
6. The page of the graph is `/channel/`.
7. The field says "Find in the museum" in the header and on the home page, and it searches everything. A visitor can
   limit the answers to places.
8. Until the import is counted, the first comb is by land.
9. A comb counts the ten classes of `STORY_CLASSES`. Holders and sources have combs of their own.
10. A comb has twelve channels at most, and then "All others". Lands, periods and peoples always have all.
11. A comb of nine channels or more is a pile of bars on every screen, so that each name can be read.
12. Peoples stand in the order of the alphabet, in channels of one width and without counts. A people is not
    measured.
13. "Things" means objects, monuments and works, with one comb for each.
14. The class word "story" stays. A story is one page, and not a row of slides.
15. A page under a frame has the order of the quiet page. Only the kinds A, B, C and the page on the returned
    remains have the quiet tone.
16. The periods "French rule" and "The war of independence" have the quiet tone.
17. Human remains get no picture at all, also not behind a notice, because the concept forbids it.
18. An event under a frame, or of a kind whose word carries a judgment, has the kind "Event" on the page. The
    engine's list of kinds has words that the method leaves to those who use them, and the kit would print them as
    the museum's own voice.
19. The record of a framed subject names its frame, its way out and its accounts. They stand in
    `schema/perspectives.json` and in the text of the page.
20. Lists of objects that share a name (`sharedNames`) are not made.
21. The museum writes its own words for the strings of the engine that say "Search", "Earlier", "Later" or
    "Chapter".
22. The slug writes ɣ as gh and leaves ɛ out.

### Where the inputs differ, and what is followed

- **Names of armed organisations.** The naming test of the frames and of the method (section 6) holds, with the
  founder's decisions of 26 December 2026.
- **The own addresses.** Only the land stands for a class, `area`. A period has its page at the class address,
  `/period/<slug>/`, so it needs no redirect.

### Known gaps of the engine

- A year that falls in two overlapping periods goes to the shorter one. A record states its period itself.
- `cardOf` gives a record with the flag `contested` a picture card. The museum passes no card for it.
