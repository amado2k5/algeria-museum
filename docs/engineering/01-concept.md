# The Share: the concept

26 December 2026. This is the first design document of algeria.islam.museum. It fixes the idea, the parts and the
rules. The charter of the eight museums is `docs/engineering/07-eight-designs.md` in `amado2k5/museum-engine`; this
museum must stay apart from the other seven and from Egypt and Morocco as that charter says. Morocco is the nearest
sister in land and in culture: section 10 lists what this museum leaves to it.

The harvest for Algeria has not started (`/Volumes/LaCie/country-museums/HARVEST-STATUS.md`). This concept is written
from general knowledge and the founder's decisions. It states no fact for a page. Section 11 names the choices that
wait for the material.

## 1. The idea

In the oases of the Algerian Sahara, water comes to the gardens through underground channels cut by hand. Where a
channel reaches the light, it meets a flat stone with openings cut in it like the teeth of a comb: the *kesria*. Each
opening has a measured width, and each garden receives the water of its opening. Anyone can stand at the comb and see
who receives how much. The shares are measured, written down and public.

**This museum shows its shares.** Its first page is one comb. It divides everything the museum holds into its first
channels, and each channel is as wide as its share, read from the data. Every list begins with its own comb: by land,
by period, by kind of thing, by holder. A visitor follows a channel.

A museum of a whole country is never even. It holds much about some places and periods and little about others. Most
museums hide that. This one shows it: the comb shows what each land and each period has when the data is there, the
Sahara as every other land. A visitor sees what is known, how much, and what is still missing.

**A people is not measured.** In the comb of the peoples every channel has the same width. The order is the alphabet,
and no count stands on it.

## 2. Who comes, and what the first minute gives them

| Visitor | First minute |
|---|---|
| Someone looking for their own town or village | Types its name. Its page opens with its land, its periods, and the comb of what the museum holds about it. |
| A child | The first comb with one picture at each channel. Tapping a channel pours into the next comb. |
| A student or a teacher | A period: its states and peoples, with sources numbered for citing, and how much rests on which kind of source. |
| A scholar | An object with its find-spot, its holder, its identifiers and its licence, and the comb of holders for its kind. |
| A traveller | A place: what stands there, by period, and what is near. |
| Families on both sides of the sea, and the peoples of the mountains and the desert | Their place and their own strand, told with its label and its own sources. |

## 3. The parts

| Part | Address | What it is |
|---|---|---|
| The comb (home) | `/` | One comb with the first channels, each as wide as its share, and the field "Find in the museum", which searches everything. |
| A share | `/share/<facet>/` | One way to divide what the museum holds: by land, by period, by kind, by holder, by language of the sources. |
| A land | `/region/<slug>/` | One land of the country: its places, its periods, its peoples and languages. |
| A period | `/period/<slug>/` | One period: states, peoples, places. |
| A place | `/place/<slug>/` | A city, a town, a village, an oasis, a site. |
| An object | `/object/<slug>/` | The thing, where it was made or found, and who holds it. |
| A holder | `/holder/<slug>/` | A museum, a library or an archive, in Algeria or abroad, and what of this country it keeps. |
| A person, a state, a monument, an event, a work, a group | `/<class>/<slug>/` | Record pages. |

Header words: **Lands**, **Periods**, **Peoples**, **Things**, **Holders**, and the search field. The footer has this
museum's own words: "How the shares are counted", "Sources and licences", "Open data".

## 4. Time: the channels of the periods

On the page of the periods, each period is a channel. Its width is its share of the museum's records; its length in
years stands beside it in words. These are working entries for the design. The binding list, with years and sources,
is set in `schema/periods.json` by work order; no page states a date from this table.

| Period | Working span |
|---|---|
| The first people | to about 10,000 BCE |
| The painted and engraved Sahara | about 10,000 BCE to the first centuries CE |
| Punic ports and Numidian kings | about 800 to 46 BCE |
| Roman Africa | 46 BCE to 429 CE |
| Vandals, Byzantines and the kingdoms of the interior | 429 to about 700 |
| The coming of Islam and the first Muslim century | about 670 to 776 |
| The Rustamids of Tahert and their neighbours | 776 to 909 |
| Fatimids, Zirids and Hammadids | 909 to 1152 |
| Almoravids and Almohads | about 1080 to 1235 |
| The Zayyanids of Tlemcen and their neighbours | 1235 to about 1550 |
| The Regency of Algiers | about 1516 to 1830 |
| French rule | 1830 to 1954 |
| The war of independence | 1954 to 1962 |
| Independent Algeria | 1962 to today |

## 5. The land

- The lands, in words: the coast and the Tell; Kabylia; the Aurès and the east; the west, with Oran and Tlemcen; the
  High Plateaux; the Saharan Atlas and the northern oases, with the M'zab, the Souf and the Ziban; and the deep
  Sahara, with the Touat, the Gourara, the Tidikelt, the Hoggar and the Tassili n'Ajjer. Then the provinces,
  districts, towns and villages, read from the data. **The whole country is told, the Sahara included** (founder's
  decision).
- The comb of the lands shows each land as wide as its share of the records. Beside it, in words, stands each land's
  share of the country's area and of its people today, from cited sources, so that a visitor can compare.
- Neighbouring lands appear where a period reaches over today's border: Tunisia and Tripolitania, Morocco, al-Andalus,
  the Sahel, Marseille and Paris. A subject whose home is a sister museum gets the link there.
- **Who holds this?** Every object says where it is kept, in the line "Holder: <holder>, <city>", with the
  provenance the holder states, including restitutions. The comb of holders shows how much of what this museum
  records is kept in Algeria and how much abroad. The museum does not call a taken object a gift.

## 6. Many scripts on one page

Tamazight is written here in the Latin letters that Kabyle writers use (ɛ, ɣ, č, ǧ, ḍ, ṭ, ẓ), in Tifinagh where a
source uses it, above all for Tuareg, and in Arabic letters where a source uses those. Arabic stands in the text,
isolated and marked. Punic, Latin and Greek inscriptions stand as text with their reading. Libyco-Berber and
Tifinagh are text too, wherever Unicode has the letters, with a transliteration. A picture of the stone is the
evidence beside the text and never stands in its place. Ottoman Turkish and French appear where the sources are in
them. A name is given once in each form that a source uses, on the record's own page, under the heading "Written
as".

## 7. Shape, colour, type and motion

- **Shape.** Parallel channels and the teeth of a comb. A comb is a row of bars whose widths are shares; each bar is
  a link with its name and its count. In the comb of the peoples all bars are equal and have no count. No lozenge,
  no star and no tile pattern: those belong to Morocco's museum. Panels have a small corner. A rule is one hairline,
  and the band under a link is 3 px high.
- **Colour.** White plaster and sand. **A link is dark text with a band of ochre under it; in the dark theme, light
  text with a band of indigo.** The colour lies under the word. Ochre is the ochre of the painted rock of the
  Tassili; indigo is the indigo of Saharan cloth.
- **Type.** One clear reading face and one plain interface face that both hold the Kabyle letters and the letters
  for Arabic names in Latin letters (ḥ, ṣ, ḍ, ṭ, ẓ, ʿ). The measured choice is in `04-design-system.md`.
- **Motion.** One movement: following a channel, the comb of the next page opens from the channel that was chosen.
  It stops for a visitor who asks for reduced motion.

## 8. The signature interactions, exactly

1. **The comb.** A list of links. CSS sets each link's width from a number that the build writes into the page. A
   least width keeps every channel large enough to tap, and a channel drawn wider than its true share says so. For a
   screen reader and without CSS it is a list with names and counts. Every count is read from the data at build time.
2. **Follow the channel.** Each list page has its comb first and the list under it. Choosing a bar filters by a
   plain link to another page, so it works without scripts.
3. **Who holds this?** The holder line on every object and the comb of holders. The search field has three
   states: results, no result, and search not loaded (a link to the list of places A to Z). They are designed; the
   thin slice tests them.

## 9. The quiet page

Pages on the French taking of the country, on May 1945, on the war of independence and on the 1990s are quiet pages:
no ochre, no indigo, no comb, no picture as decoration. They give dated facts and counted figures, each with its
source, and say when the sources disagree on a number. The labelled perspectives stand in equal blocks, in the order
the frame states: findings of UN bodies and of courts; academic work; the official positions of the states, such as
Algeria and France; and the accounts of the communities concerned. A subject has only those that its frame gives.
For the 1990s, a group that took part is "an armed group"; no listed organisation is named, quoted, pictured or
linked. The frames are in `05-editorial-frames.md`.

## 10. What this museum never does

No Orientalist painting and no colonial postcard as decoration; where one is an object of history it stands with its
context. No "pirates". No dunes at sunset as a hero picture. No photograph of the dead, the wounded or the detained,
and no picture of human remains: the remains returned from Paris are told in words. No picture of a prophet or a
Companion. And nothing of Morocco's museum: no tile map of lands, no rosette of doors, no eight-pointed star, no
Tifinagh name plate as a mark.

## 11. Choices that wait for the material

- The exact lands and which province belongs to which: fixed from the gazetteer.
- How much the museum holds of each land, the Sahara included: shown by the comb when the first import is counted.
- The first channels of the home comb: fixed when the first import is counted.
- Which border lines the map can draw, each with its date and source: decided from the first import.
- The least width of a channel: set when the counts are known.
- Which Libyco-Berber inscriptions have a text that can be set in letters: decided from the first import.
- The slice below has no harvested picture. The harvest requests for it are sent to the ground-work session.

## 12. The thin slice

Tahert and the Rustamids: the place, its land, the state, one ruler and one event, written from islam.museum's own
records where they exist and from single cited pages, without harvested pictures. The home comb with true counts, one
share page, search, the map, the graph, the publisher in plan-only mode and the Worker in the local runtime.
