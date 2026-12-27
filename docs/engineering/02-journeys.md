# The Share: the journeys

26 December 2026. This document says how each kind of visitor moves through algeria.islam.museum: where they arrive,
which control they use, and how they leave. It follows from `01-concept.md`, which is the law, and from
`05-editorial-frames.md`. The page types that it names are described in `03-information-architecture.md`.

Words used here:

- **The comb** is a row or a pile of channels. Each channel is a link with a name and a count. Its width is its
  share. The comb of the peoples is the one exception: its channels are equal, stand in the order of the alphabet and
  have no count.
- **The header words** are Lands, Periods, Peoples, Things and Holders. The header also has a field, "Find in the
  museum".
- **Follow the channel** is the museum's one move. A visitor follows a channel when they choose a bar of a comb. The
  last block of every page has the heading "Follow the channel" and gives the ways on.
- **The channel to this page** is the line above the title. It names the wider channels that hold this page, each
  with its count.
- `<n>` is a number that the build reads from the data. `<land>`, `<period>` and `<slug>` are parts of an address.

## 1. Where visitors arrive

### The home page, `/`

The first screen has the museum's name, one sentence, the field and the comb.

1. The sentence: "This museum divides what it holds into shares that everyone can see."
2. The field: "Find in the museum", with the button "Find".
3. The line over the comb: "Each channel is as wide as its share of <n> records."
4. The first channels of the comb, each with its name and its count.

A visitor can type a name or follow a channel. There is nothing to close and nothing to accept.

### A record page, from a search engine

Most visitors arrive here. They did not see the home page, so the first screen must stand alone.

1. The header, with the museum's name and the five words.
2. The channel to this page: "Everything <n>", then the land with its count, then the period with its count.
3. The kind of the record, its name, and the name in each script that a source uses.
4. One sentence that says what it is, and its years.
5. On an object, under "Who holds this?", the line "Holder: <holder>, <city>".
6. On a place, the first channels of its own comb: what the museum holds about it.

A visitor who came for one fact finds it without scrolling far. A visitor who wants more follows one of the
channels.

### A link that someone shared

1. The preview in the chat has the page's title, one sentence and a card. A record with an open picture has a card
   with that picture. Every other page has the museum's own text card.
2. A record under an editorial frame, or with a caution flag, never has a card with a picture.
3. The page opens at its top. A link to one source or one part of a page opens at that part.
4. A link to a list keeps its address, so the other person sees the same list.
5. A link to `/search/#q=<word>` asks the same word again. Without scripts the page gives the lists from A to Z.

## 2. Eight journeys

### 2.1 A child of about ten

**Who.** A child who looks at pictures first and reads short lines.

**Arrives at** the home page, `/`.

1. On `/`, the child sees the first comb. A channel has one picture where the museum holds an open one.
2. The child taps a channel, for example a land. The channel widens, and the next page opens.
3. On `/region/<land>/`, the child sees the periods of that land as channels and taps one.
4. On `/region/<land>/<period>/`, the child taps a thing in the list. Each row has its picture, when it has an open one.
5. On `/object/<slug>/`, the child sees the thing, one plain sentence, and the line "Who holds this?".
6. Under "Follow the channel", the child taps the kind of thing to see others like it.
7. The channel to this page leads back, one step at a time, to "Everything".

**Leaves with** one thing they can describe: what it is, where it comes from and who keeps it.

**What could stop them, and what prevents it.**

- A thin channel is hard to tap. Every channel has a least width, and a channel drawn wider than its share says so.
- Long text tires. The first sentence of a record is plain and stands alone.
- A painful page could come as a shock. The home comb and the lists use no picture from such a page. Its row has
  words only.

### 2.2 A school student with homework

**Who.** A student who must write about one period and name the sources.

**Arrives at** a period, `/period/<period>/`, from a search engine. The example is "The Rustamids of Tahert and their
neighbours".

1. On `/period/<period>/`, the student reads the title, the years and the first paragraph.
2. The student chooses a small number in the text. It leads to the source with that number, lower on the page.
3. The student reads the comb "What this period rests on". It shows how much comes from which kind of source.
4. Under "States", the student follows the link to the Rustamids, `/state/<slug>/`.
5. There the student reads what the sources agree on, then the labelled accounts, each with its own sources.
6. At the foot, the student copies the line under "Cite this page".
7. The student goes back to the periods with the header word **Periods** and compares two channels.

**Leaves with** facts with sources, a line to cite, and a view of how sure the knowledge is.

**What could stop them, and what prevents it.**

- Two accounts differ, and the student wants one answer. The page gives the agreed facts first, and then says who
  says what.
- The student cites the home page and not the record. Every record page has its own line to cite.
- A wide channel looks like an important period. The line under the comb says what a width means and what it does not.

### 2.3 A teacher with a class and a projector

**Who.** A teacher who wants one picture that starts a talk, and a page that the class can read together.

**Arrives at** the home page, `/`, on the classroom computer.

1. On `/`, the teacher puts the comb on the wall and asks: which land has the thinnest channel, and why?
2. The teacher chooses the header word **Lands** and opens `/share/region/`.
3. Beside each channel, the class reads the land's share of the country's area and of its people, each with its
   sources. The page has them once every province has a cited fact.
4. The class compares the two shares, land by land, and talks about where they differ.
5. The teacher follows one channel to `/region/<land>/`. If a line "No record yet" stands there, the class reads it
   together.
6. The teacher opens a story, `/story/<slug>/`, from "Stories to follow". Its parts are read aloud, one at a time.
7. The teacher shares the address of the page with the class.

**Leaves with** a lesson on how knowledge is made and what is missing.

**What could stop them, and what prevents it.**

- The projector is weak. The page has the layout of a laptop, with the running text one step larger. The names and
  the counts are dark text on a light ground. No meaning rests on colour alone.
- The network fails in class. An open page is complete. It asks for nothing while the class reads it.
- A painful page opens in front of children. Its title says its subject in plain words, and no picture stands on it
  that the frames forbid.

### 2.4 A scholar

**Who.** A researcher who needs find-spots, numbers, licences and data.

**Arrives at** an object, `/object/<slug>/`, from a search engine.

1. On `/object/<slug>/`, the scholar reads "Who holds this?": the holder, the museum number and the provenance that
   the holder states.
2. The scholar reads the facts and "Written as", with a source number at each line.
3. Under "Identifiers", the scholar follows a link to the same thing in another register.
4. Under "Follow the channel", the scholar chooses the kind of thing and opens `/ledger/object/kind/<kind>/`.
5. There the comb shows the holders of this kind. The scholar follows a channel to `/holder/<slug>/`.
6. The scholar opens "How is this joined to another record?" on a record page, and asks `/channel/` for the steps
   between two records.
7. In the footer, the scholar chooses "Open data" and downloads the records from `/about/data/`.
8. In the footer, the scholar chooses "How the shares are counted" to learn what a count includes.

**Leaves with** a citation, identifiers, a data file and the rules of the counts.

**What could stop them, and what prevents it.**

- A count could be read as a count of all that exists. The line over a comb says how many records it counts, and
  "How the shares are counted" says which.
- The service behind `/channel/` can be away. The page says so, and each record page has its connections already.
- A position can be rough. The page says so beside the numbers.

### 2.5 A traveller who is going there, or is there now

**Who.** A person with a phone, outdoors, who wants to know what stands here and what is near.

**Arrives at** a place, `/place/<slug>/`, from a search engine, or at the map, `/map/`.

1. On `/place/<slug>/`, the traveller reads the name in Latin letters, in Arabic letters, and in Tamazight where a
   source gives it.
2. The traveller sees the comb of the place and follows the channel "Monuments and sites".
3. In the list, the traveller chooses a monument, `/monument/<slug>/`.
4. There the traveller reads what stands, what is lost, and the years.
5. Under "Near this place", the traveller sees other places with their distance, and chooses one.
6. The traveller opens `/map/` from "On the map" and chooses a point. Its name is a link to its page.

**Leaves with** the names to ask for, and an order of places to see.

**What could stop them, and what prevents it.**

- The connection is slow. The page is text first, and the small drawing of the position is part of the page.
- A point is wrong. A place with a doubtful position says so and does not stand in a "near" list.
- The traveller expects opening hours. The museum does not give them. Where the record has a website, the link
  stands under the facts.

### 2.6 A person whose family left the country

**Who.** A child or grandchild of people who left. The family may be Muslim, Jewish or European, or a family of
harkis.

**Arrives at** the home page, `/`, with the name of a town as the family wrote it.

1. In "Find in the museum", the person types the name in an old spelling, or in French.
2. On `/search/#q=<name>`, the person chooses the place. Similar spellings stand under their own heading.
3. On `/place/<slug>/`, the person finds the family's spelling under "Written as", with the source that used it.
4. The person follows the channel of a period and reads what the museum holds of the place in it.
5. With the header word **Peoples**, the person opens `/share/people/` and chooses their own community.
6. On `/group/<slug>/`, they read the community's account under its label, in the place that the frame gives to it.
7. A link leads to a page on a painful subject. Its title says what it is about before the person chooses it.
8. The last line of that page leads to a calmer page, such as the page of the town.

**Leaves with** the place under every name it had, and their people's account in its own voice.

**What could stop them, and what prevents it.**

- The name has changed. Every form that a source gives is found, in every script.
- The person fears an insult. The museum's own voice uses none of the words that the frames leave to others.
- The person looks for a relative. The museum does not name private living people. It says so on the page "How the
  shares are counted".

### 2.7 A member of one of the country's communities

**Who.** A reader who looks for their own people's strand. The example is a Mozabite reader.

**Arrives at** `/share/people/`, by the header word **Peoples**.

1. On `/share/people/`, the reader sees the peoples and communities in the order of the alphabet, all in channels of
   the same width.
2. The reader reads the line: "A people is not measured here. Every channel is equal, in the order of the alphabet."
3. The reader follows the channel "Mozabites" to `/group/<slug>/`.
4. The page has the community's own name first, then what the sources agree on.
5. Two channels of the same width follow: the Mozabites' own account, and "Academic consensus". Each has its sources
   under it.
6. Under "Places", the reader follows a link to a town of the M'zab, `/place/<slug>/`.
7. Under "Follow the channel", the reader goes on to the land, `/region/<land>/`.

**Leaves with** their people told in their own words, with sources they can check.

**What could stop them, and what prevents it.**

- The page speaks about the people and not with them. The community's own account stands under its own label.
- The museum holds little yet. The people's own page says how many records there are, and that more is missing.
- The name is one that others gave. The page uses the community's own name, with the other names under "Written as".

### 2.8 A person who looks for their own city, town or village

**Who.** A person who types the name of a small place and expects to find nothing.

**Arrives at** the home page, `/`, or directly at `/place/<slug>/`.

1. In "Find in the museum" on `/`, the person types the name and chooses "Find".
2. On `/search/#q=<name>`, places with the same name stand one under another, each with its district or province.
3. The person chooses theirs and reads `/place/<slug>/`: its land, its periods, and its comb.
4. If the museum holds little, the page says it: "This museum holds the name and the position of this place, and
   nothing more yet."
5. The person follows the channel to this page upwards, to the district, the province and the land.
6. Under "Near this place", the person sees the neighbours and what the museum holds of them.
7. The person can also find the place without typing: **Lands**, then the land, then the province, then the place.

**Leaves with** proof that their place is counted, and an honest answer on how much is known.

**What could stop them, and what prevents it.**

- The page looks empty. It says what is missing in words, and it still has a land, neighbours and a way on.
- The spelling is not known. The answers give similar spellings, and the lists from A to Z need no spelling at all.
- The script does not load. The page says so and leads to the list of places, `/ledger/place/`.

## 3. The same journey under hard conditions

The journey is the one of section 2.8: from the home page to a village, its land and its neighbours.

### 3.1 With no scripts

- **Stays:** every page, every comb, every count, every list, the trail, the sources, the small drawing of the
  position.
- **Stays, in another form:** the field opens `/search/` and sends no word. The page says: "The word was not looked
  up, because scripts are off in this browser. The lists from A to Z hold every name." The lists stand under it.
- **Stays, in another form:** `/map/` is the list of the lands with a still drawing of each one.
- **Absent:** the switch for the theme in the footer (the page follows the device), the moving map, and the answer
  on `/channel/`.

### 3.2 On a slow phone connection, with late pictures

- **Stays:** the text and the comb come in the first file. They do not wait for a picture.
- **Stays:** each picture has its space kept before it arrives, so no line moves.
- **Stays:** the letters of the device stand in until the museum's typeface arrives.
- **Absent:** nothing. A picture that never arrives leaves its description, its credit and its space.

### 3.3 On a low, wide phone screen (740 × 360 and 844 × 390)

- **Stays:** the header is one line, and it scrolls away with the page. Nothing is fixed to an edge.
- **Stays:** the title and the first sentence stand in the first screen, under the header.
- **Stays:** the comb is a row, and the names stand under the bars. A comb of more than eight channels is a pile.
- **Changes:** a picture is never higher than the screen.
- **Absent:** nothing.

### 3.4 On a classroom projector

- **Stays:** the comb is a row of channels. The name and the count stand on the ground of the page, not on the
  colour.
- **Stays:** the light theme is dark text on white plaster, which a weak lamp still shows.
- **Changes:** text grows with the zoom of the browser, up to four times, without a line that runs off the side.
- **Absent:** the museum has no separate mode for a wall. A page is the same page.

### 3.5 On a large TV from three metres, with a remote control

- **Stays:** every control is a link, a field or a button. The arrows and the OK key of the remote reach all of
  them.
- **Changes:** at 1920 × 1080 the text is larger, and the column of text keeps its measure.
- **Stays:** a strong ring shows which channel is chosen. It does not depend on the ochre or the indigo.
- **Absent:** nothing opens on hover alone, because a remote has no pointer.

### 3.6 With a screen reader

- **Stays:** a comb is a list. The reader hears "list, <n> items", then each name with its count and its share in
  words.
- **Stays:** each name in another script is marked with its language, so the voice changes.
- **Stays:** the page has one first heading, and the blocks have second headings in the order of the page.
- **Stays:** when an answer arrives on `/search/`, one short line is spoken. The focus does not move.
- **Absent:** the drawn width of a channel. The words carry the same number.

### 3.7 With the keyboard only

- **Stays:** the first Tab gives the link "Go to the page". It passes the header.
- **Stays:** the order of the focus is the order of the reading. A visible ring stands on every control.
- **Stays:** on `/map/`, the list of the same places stands under the map and needs no pointer.
- **Absent:** no key is taken by the museum. There are no shortcuts to learn.

### 3.8 With reduced motion

- **Stays:** every link and every page.
- **Absent:** the widening of the chosen channel. The next page is there at once.
- **Absent:** every other movement, the slide of the map to a new point included.

## 4. A journey through painful history

The example is the frame's own example page: the caves of the Dahra, June 1845. It stands under the frame on the
French taking of the country.

**How the visitor reaches it.** From the period "French rule", under "Events"; from a list of names; from a search
engine; or from a sentence on another page. The link says the subject in plain words. No picture stands beside it.
No comb on the home page and no story puts it forward as an attraction.

**What the visitor sees, in this order.**

1. The header, and the channel to this page in plain words, without counts.
2. The title, the date and the place. The page has no ochre, no indigo, no comb and no picture as decoration.
3. **What the sources agree on.** Dated facts and counted figures. Each figure stands with who counted it and when.
   Where counts differ, the range is given. The museum uses the frame's plain verbs: killed, burned, smoked to
   death, seized, deported. The sources stand directly under this block.
4. One sentence: "The order of these accounts is fixed and says nothing about their weight."
5. **The accounts,** in channels of equal width, in the order of the frame: Academic consensus; Official position of
   Algeria, with its date; Official position of France, with its date; the accounts of the peoples of the region.
   Each account has its sources directly under it.
6. **What is read in more than one way.** The tension cards, if the subject has one. No reading is marked as right.
7. **The words that people use.** The words that the frame leaves to those who use them, each with who uses it. For
   this subject the frame lists "pacification", "expedition", "razzia", "civilising" and "empty land".
8. The way out.

**What is not there.** No photograph of the dead, the wounded or the detained. No picture of human remains. No
verdict of the museum. No preview card with a picture. No movement.

**How the visitor leaves.** The last line reads "A calmer page: <name>". It leads to the page that the frame names,
for example the page of the land. The header words stand at the top as on every page.

**Pages on the years 1992 to 2002.** The same order holds, with the order of voices of that frame: findings of UN
bodies; academic work; the official position of Algeria; the accounts of the families of the victims and of the
disappeared. The museum writes "armed Islamist groups", "an armed group", "the army" and "the security forces". On
these pages, after the words that people use, stands the sentence of section 4 of the frames:

> "This museum names an armed group of the modern period only if it became a government, an army or a legal party, or signed a published agreement with a state, and no official list of terrorist organisations holds it. For every other group it tells what was done, where, when and to whom."

The founder decided the sentences of that section on 26 December 2026, and these pages use them.

**Before the page exists.** A second reader, who did not write it, reads the page and its sources. Without that
reading there is no page. Until then the record stands in lists as a line without a link.

**When a visitor meets such a subject on another page.** The page of a town or a period says it in one plain sentence
with its source, and links to the quiet page. It does not tell the subject a second time.

## 5. Journeys between museums

### Out: the Almoravids, whose home is Morocco's museum

1. The visitor is on `/period/<period>/`, "Almoravids and Almohads".
2. Under "States", the visitor chooses the Almoravids and opens `/state/<slug>/` in this museum.
3. The page is short: the name, the years, and one paragraph on what the Almoravids did on this land.
4. A line says: "The home of this subject is the museum of Morocco." The link after it leads to the page there.
5. The record page still has its own "Follow the channel", so a visitor who does not leave has a way on.

If the registry does not list Morocco's museum as live, step 4 has no link and no promise. The short page stands
alone.

### In: the roads across the central Sahara, whose home is this museum

1. A visitor of the museum of Sudan reads its short page on these roads.
2. The link to the home of the subject opens `/route/<slug>/` here. The class word is the same in every museum.
3. The visitor sees the stops of the road in order, each with a link to its place.
4. The visitor follows the channel of a land that the road crosses, `/region/<land>/`.
5. A link in the footer leads back to the sister, when she is live.

A people has no home museum. The page of the Tuareg here tells the Tuareg on this land. It links to the same people
in a sister that is live.

## 6. What the museum never asks of a visitor

- **No account.** Nothing is kept for members only.
- **No cookie banner,** because the museum sets no cookies. The choice of the theme stays on the device.
- **No tracking.** The answers are found on the visitor's device. A word typed in a field stands in the address
  `/search/#q=<word>`, after a sign that no browser sends to a server, so the host does not receive it. This museum
  sets no cookie and keeps no record of its visitors. Its host, Cloudflare, handles each request as its own policy
  says. The one part that asks a service is `/channel/`: it sends the two records that the visitor chose, and nothing
  on the visitor.
- **No AI at run time.** Every page is built before the visitor comes. No model answers and no model writes for one
  visitor. "Who made this museum" says that AI agents built it under the direction of the founder of islam.museum.
- **No dead end.** Every page ends with the block "Follow the channel": the land, the period, the kind and the
  holder that this page belongs to, each with its count (a people has none). A quiet page ends with its one line to
  a calmer page. An address that does not exist ends with the five header words and the lists from A to Z.
