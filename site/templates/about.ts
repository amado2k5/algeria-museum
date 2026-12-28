// The pages about the museum. 03-information-architecture.md, section 2.34.
import { config, family } from '#engine/tools/lib/config.mjs';
import { existsSync, readFileSync } from 'node:fs';
import { join as path } from 'node:path';
import { ROOT } from '#engine/tools/lib/paths.ts';
import { apiPage } from '#engine/site/kit/api-page.ts';
import type { Ctx } from '#engine/site/kit/museum.ts';
import { repositoryUrl } from '#engine/site/kit/views.ts';
import { editionDay } from '#engine/site/lib/edition.ts';
import { h, num, type Raw } from '#engine/site/lib/html.ts';
import { dataFiles, dataTermsLine, licenceName, textLicence } from '#engine/site/lib/licence.ts';
import { origin } from '#engine/site/lib/meta.ts';
import { t } from '#engine/site/lib/strings.ts';
import { byLanguage } from './shares.ts';
import { areaUrl, block, byLand, comb, counted, emblem, everything, follow, lede, linked, mailLink, shareUrl, write } from './shell.ts';

const PAGES = ['', 'volunteer', 'donate', 'method', 'sources', 'licences', 'data', 'api', 'cite', 'accessibility', 'privacy', 'colophon'] as const;
type Key = (typeof PAGES)[number];
const url = (key: Key): string => (key ? `/about/${key}/` : '/about/');
/** The ways to give of islam.museum, as its own page names them (https://islam.museum/en/support/, read on 27 December 2026). They belong to the whole family. */
export const WAYS: readonly { name: string; url: string; when?: string }[] = [
  { name: 'PayPal', url: 'https://www.paypal.com/donate/?business=KHXBWQAVZK3VE&no_recurring=0&item_name=Support+islam.museum%21+An+ad-free%2C+open-source+archive+mapping+14+centuries+of+Islamic+history%2C+figures%2C+and+heritage.&currency_code=CAD' },
  { name: 'GoFundMe', url: 'https://www.gofundme.com/f/help-keep-islammuseum-free-for-everyone' },
  { name: 'LaunchGood', url: 'https://www.launchgood.com/v4/campaign/build_the_worlds_first_open_digital_museum_of_islam_islammuseum' },
  { name: 'Buy Me a Coffee', url: 'https://buymeacoffee.com/islammuseum' },
  { name: 'Patreon', url: 'https://www.patreon.com/14118699/join', when: 'monthly membership' },
  { name: 'GitHub Sponsors', url: 'https://github.com/sponsors/amado2k5', when: 'monthly or once' },
  { name: 'Raisely', url: 'https://build-islam-museum.raiselysite.com/', when: 'monthly or once' },
];
const SHOP = 'https://shop.islam.museum/';

const nameOf = (key: Key): string => t(key ? `about.${key}.title` : 'about.title');

export function aboutPages(ctx: Ctx): void {
  const { store } = ctx;
  const { title } = config();
  const { parent } = family();
  const page = (key: Key, first: string, body: Raw, wide: Raw | '' = '', after: Raw | '' = ''): void => {
    const next = PAGES[(PAGES.indexOf(key) + 1) % PAGES.length]!;
    write(ctx, url(key), { family: key === 'colophon' ? 'method' : 'about' }, { title: nameOf(key), desc: first, trail: key ? [everything(store), { text: t('about.title'), href: '/about/' }] : [everything(store)], top: h`${['', 'volunteer', 'donate'].includes(key) ? emblem(176, t('emblem.alt', title)) : ''}${lede(first)}` },
      h`<div class="block prose">${body}</div>${wide}${after ? h`<div class="block prose">${after}</div>` : ''}${follow([{ text: nameOf(next), href: url(next) }, ...(key ? [{ text: t('about.title'), href: '/about/' }] : [])])}`);
  };
  const sources = [...(store.byClass.get('source') ?? [])].sort((a, b) => (a.sort < b.sort ? -1 : 1));
  const collections = sources.filter((s) => ['dataset', 'museum-collection'].includes(s.kind));
  const files = dataFiles(store);
  const plan = path(ROOT, 'derived', 'graph-plan.json');
  const nodes = existsSync(plan) ? (JSON.parse(readFileSync(plan, 'utf8')) as { nodes?: unknown }).nodes : undefined;

  page('', `${title} is a museum of the history of Algeria on the web. It divides what it holds into shares that everyone can see.`, h`
<p>In the old gardens of the Sahara a stone comb lies across the channel. It divides the water, and each garden has the width that is its share. This museum is built in that way. What it holds is divided by land, by period, by people, by kind of thing, by holder and by the language of the sources, and the width of each channel is the count. Where the museum has little, the channel is thin, and the page says so.</p>
<p>${title} belongs to the family of <a href="${parent.url}" rel="external">${parent.name}</a>. It is at its beginning. It opens with one subject, the town of Tahert and the imams who ruled there from the eighth century to the tenth, and it grows from there.</p>
<p>AI agents built the museum, and no human historian has reviewed its texts.</p>
<h2>Write to the museum</h2><p class="write">${mailLink()}</p><p>This is the address for questions, comments and concerns, for those who want to work with the museum, and for volunteers. If you have found a mistake, name the page and the source that corrects it.</p>
<h2>Take a part</h2><p>The museum is shared out to everyone, and everyone can add a part. <a href="/about/volunteer/">${nameOf('volunteer')}</a> shows where the museum is thin and what you could add. <a href="/about/donate/">${nameOf('donate')}</a> lists the ways to give money. The <a href="${SHOP}" rel="external">shop</a> belongs to all the museums of the family.</p>
<h2>More about the museum</h2>
<ul class="rows">${PAGES.filter((k) => k && k !== 'volunteer' && k !== 'donate').map((k) => h`<li><a href="${url(k)}">${nameOf(k)}</a></li>`)}</ul>`);

  const lands = byLand(store, counted(store), areaUrl, '/ledger/');
  page('volunteer', 'Some channels of this museum are thin, and some are dry. You can help to fill them.', h`
<p>What the museum holds is not shared out evenly. The first comb below shows the records by land. A thin channel, or a land without a record, is where your knowledge counts most. Volunteers are not paid.</p>`,
  h`${block('lands', 'Which land do you know?', comb(lands.channels, { label: t('share.region.comb'), none: lands.none }), 'wide')}
${block('languages', 'Which language do you read?', comb(byLanguage(store), { label: t('language.comb'), of: 'sources', claim: 'records:source' }), 'wide')}`, h`
<h2>What you could add</h2>
<h3>A town, a village or an oasis</h3><p>Choose a land from the first comb. Send the name of a place that is missing, and a book, an article or a public record that tells of it.</p>
<h3>A source in Arabic or in Tamazight</h3><p>The second comb shows in which languages our sources are written. History written in Arabic and in Tamazight should have its fair part. Name a printed or public source, and say what it is about. If you read Tamazight, check how we write its names.</p>
<h3>The name that a people uses for itself</h3><p>The museum has <span class="n" data-claim="records:group">${num(store.byClass.get('group')?.length ?? 0)}</span> records of peoples and groups. Tell us what your community calls itself, and which published books tell its history in its own words. All peoples stand here in channels of the same width.</p>
<h3>How the water is shared</h3><p>This museum takes its form from the stone comb of the foggara. Do you know the words that the gardeners use, or a study of how the parts are measured? Send the word and where it is used, or the title of the study.</p>
<h3>A careful reading</h3><p>AI agents built this museum, and no human historian has reviewed its texts. If you know the history of Algeria, read one page against its sources and tell us what is wrong.</p>
<h2>How to begin</h2><p class="write">${mailLink()}</p><p>Write what you know, and name the source. One name or one title is enough. Please send nothing about the private life of living people. If you work with code, the programs and the records are in <a href="${repositoryUrl()}" rel="external">the open repository</a>.</p>
<p>The parent of this museum tells more about <a href="https://islam.museum/en/volunteer/" rel="external">volunteering for the whole family</a>.</p>`);

  page('donate', 'A gift goes to the whole family of museums, and this museum has its part in it.', h`
<h2>One source, many gardens</h2><p>All gifts go to ${parent.name}, the parent of this museum. They serve the whole family of museums, and not Algeria alone. The founder pays the costs. You can read <a href="https://islam.museum/en/support/" rel="external">what the museums cost</a> on the site of ${parent.name}.</p>
<h2>The same part for everyone</h2><p>Every visitor gets the whole museum, with or without a gift. No access is sold. A gift, small or large, buys no say over what stands here.</p>`,
  block('ways', 'The ways to give', h`<p>The channels have one width, because the museum prefers none of them. Each one leads to a service outside the museum.</p><div class="comb-box"><ol class="comb equal same">${WAYS.map((w) => h`<li><a class="channel" href="${w.url}" rel="external"><span class="name">${w.name}</span>${w.when ? h` <span class="note">${w.when}</span>` : ''}</a></li>`)}</ol></div>`, 'wide'), h`
<h2>What happens with your payment</h2><p>The service that you choose handles the payment. The museum never sees your card.</p>
<h2>A part without money</h2><p>Knowledge helps as much. <a href="/about/volunteer/">${nameOf('volunteer')}</a> shows what is missing. If you have a question about a gift, write to ${mailLink()}.</p>`);

  page('method', 'Each share is a count of the records of this museum, and the count is made anew each time the museum is built.', h`
<h2>What a comb counts</h2><p>A comb counts records of ten classes: states, persons, places, monuments, objects, events, works, subjects, peoples and groups, and roads. A record counts once. Holders and sources have combs of their own. An object with two holders counts at both, and the page says so.</p>
<p>A width is the share of the records of this museum. It does not measure a land, a period or a people. A thin channel can mean that this museum has not yet read enough.</p>
<h2>The least width</h2><p>A channel with less than six in every hundred is drawn as wide as six, because a thinner one could not be read or touched. On a narrow screen the least width is a little more. The words “${t('comb.wider')}” then stand beside its count.</p>
<h2>What “not stated” means</h2><p>When the data of a record names no land, no period, no holder or no language, the record has a channel of its own with those words. So the channels always add up to the whole.</p>
<h2>How a record gets its land and its period</h2><p>The land is the one that the record names; else it is the land of the place where the thing stands, was found or happened. The period is the one that the record names; else it follows from its date. Two periods can overlap, and a record stands in one of them.</p>
<h2>Subjects that are told in more than one way</h2><p>For some subjects the page first gives what the sources agree on, and then each account under the name of those who hold it. The order of the accounts is fixed beforehand for each kind of question. The museum gives no verdict. Such a page is written by one AI model and read by a second one that had no part in writing it. Until the second reader has read it, the page is not in the museum.</p>
<h2>Who writes the texts</h2><p>AI models write them, from the sources that the numbers name. Under each text stand the name of the model and the day. <a href="/about/colophon/">${nameOf('colophon')}</a> tells more.</p>
<h2>Names that the museum leaves out</h2><p>This museum names an armed group of the modern period only if it became a government, an army or a legal party, or signed a published agreement with a state, and no official list of terrorist organisations holds it. For every other group it tells what was done, where, when and to whom. Private living people are not named.</p>
<h2>The ties between records</h2><p>The records and the ties between them also stand in a graph, which <a href="/channel/">${t('between.title')}</a> asks.${typeof nodes === 'number' ? h` ${t('between.covers', nodes)}` : ''}</p>`);

  page('sources', 'Every fact in this museum names the source that it comes from.', h`
<h2>Collections of data</h2><p>The museum takes data from <span data-claim="data-sources">${num(collections.length)}</span> open collections. The licence stands beside each one.</p>
<ul class="rows">${collections.map((s) => h`<li>${linked(store, s)}${licenceName(store, s) ? h` <span class="small">${licenceName(store, s)}</span>` : ''}</li>`)}</ul>
<h2>Books, studies and articles</h2><ul class="rows">${sources.filter((s) => !collections.includes(s)).map((s) => h`<li>${linked(store, s)}${licenceName(store, s) ? h` <span class="small">${licenceName(store, s)}</span>` : ''}</li>`)}</ul>
<p>Some sources may be read but not copied. From those the museum takes facts and gives the link; it takes no sentence and no picture.</p>
<p><a href="${shareUrl('language')}">${t('share.language')}</a> shows how the sources divide by language.</p>`);

  page('licences', 'What this museum writes and what it collects may be used again.', h`
<h2>Texts</h2><p>The texts of this museum are under ${textLicence()}.</p>
<h2>Data</h2><p>${dataTermsLine(store)}</p>
<h2>Pictures</h2><p>A picture stands in this museum only when its own page states a licence that allows it, with the name of its maker or holder beside it. This museum shows no picture yet.</p>`);

  page('data', 'The records of this museum are open data, and anyone may take them.', h`
<p>Each class of records is one file. A line of the file is one record, as JSON, and the file is packed with gzip. The list of all files is <a href="/data/index.json">/data/index.json</a>; it gives the size of each.</p>
<ul class="rows">${files.map((f) => h`<li><a href="/data/${f.name}">${f.name}</a> <span class="small">${f.licence}</span></li>`)}</ul>
<p>${dataTermsLine(store)}</p>`);

  // The engine writes the words of this page, and its headings keep their ids: the footer leads to #mcp.
  const api = apiPage(store);
  page('api', api.line, api.body);

  page('cite', 'Every page of this museum has an address that stays.', h`
<p>To cite a page, give its title, the name of the museum, the address and the day on which you read it. Each page of a record has this line ready under “${t('rec.cite')}”:</p>
<p>“Title of the page.” <cite>${title}</cite>. ${origin()}/place/tahert/</p>
<p>To cite the museum as a whole: <cite>${title}</cite>, the museum of Algeria of ${parent.name}. ${origin()}/. Edition of ${editionDay().words}.</p>
<p>When two records turn out to be one, the old address leads to the new page.</p>`);

  page('accessibility', 'This museum can be read with a keyboard, with a screen reader and without scripts.', h`
<h2>What works</h2><ul><li>The first link of every page leads past the header to the page itself.</li><li>A comb is a list of links. A screen reader says the name, the count and how many in every hundred that is. The left and right arrow keys go from channel to channel.</li><li>Without scripts every page keeps its text. The field, the map and the page “${t('between.title')}” then lead to lists.</li><li>The page follows the light or dark setting of the device, and a switch in the footer changes it.</li><li>The one movement of the museum is off where the device asks for less movement.</li><li>Arabic and other scripts are text, each marked with its language.</li></ul>
<h2>What is not yet good</h2><ul><li>The map shows where places lie but gives no way to hear how far apart they are. The page of a place names the places near it in words.</li><li>The museum is in English only.</li></ul>
<h2>How to tell the museum</h2><p>Write to ${mailLink()}, or put the fault in <a href="${repositoryUrl()}/issues" rel="external">the open list of faults</a>.</p>`);

  page('privacy', 'This museum sets no cookie and keeps no record of its visitors.', h`
<p>This museum sets no cookie and keeps no record of its visitors. Its host, Cloudflare, handles each request as its own policy says.</p>
<p>There are no accounts, no advertisements and no counting of visits.</p>
<p>A word that you type in the field stands in the address of the answers, behind the sign “#”. A browser does not send that part of an address. The page asks the host for small files of names, and each file is named after the first letters of a word. The page “${t('between.title')}” sends the names of the two records that you choose to the service that finds the steps.</p>
<p>The choice between light and dark stays on your device.</p>
<p>The host adds one script to every page, <code>/.webmcp/bridge.js</code>. With it a program that you use yourself can ask which tools a page has.</p>
<h2>When you write to the museum</h2><p>A letter to ${mailLink()} goes to a mailbox of ${parent.name}. It holds your address and your words. Do not send what must stay secret.</p>
<h2>When you give</h2><p>The links on the page “${nameOf('donate')}” lead out of this museum. The service that you choose handles the payment under its own rules, and the museum never sees your card.</p>`);

  page('colophon', 'AI agents built this museum under the direction of the founder of islam.museum.', h`
<p>The agents are AI models. They wrote the programs, read the sources, made the records and wrote the texts. Under each text stands the name of the model that wrote it, and the day. The second reader of a page is an AI model too, one that had no part in writing it.</p>
<h2>Where the idea comes from</h2><p>In the oases of the Algerian Sahara water comes to the gardens through long tunnels, the foggaras. At the mouth of a tunnel lies a stone with teeth, like a comb. The water runs between the teeth, and the width of each gap is the share of one garden. Everyone who passes can see who has how much. The pages of this museum are cut in the same way.</p>
<h2>The typefaces</h2><p>Names and texts are set in EB Garamond. The museum’s own small words and its figures are set in Inter, and Arabic in Mada. The sign after the Prophet’s name comes from Scheherazade New. Tifinagh uses Noto Sans Tifinagh and Hebrew uses Noto Serif Hebrew. Share Greek was cut from Gentium Plus. All of them are open typefaces under the SIL Open Font License.</p>
<h2>How to report a mistake</h2><p>The programs and the records are open: <a href="${repositoryUrl()}" rel="external">the repository of this museum</a>. Report a mistake <a href="${repositoryUrl()}/issues" rel="external">there</a>, or write to ${mailLink()}.</p>`);
}
