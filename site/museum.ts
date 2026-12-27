// The Share, the museum of Algeria: its pages, as docs/engineering/03-information-architecture.md lists them.
// The design is the museum's own: docs/engineering/04-design-system.md and site/design.json.
import type { Museum } from '#engine/site/kit/museum.ts';
import { aboutPages } from './templates/about.ts';
import { landPages, periodPages } from './templates/axes.ts';
import { ledgerPages } from './templates/ledger.ts';
import { recordPage, RECORDS } from './templates/record.ts';
import { homePage, sharePages } from './templates/shares.ts';
import { areaUrl, listUrl, LOOK, shareUrl } from './templates/shell.ts';
import { storyPages } from './templates/stories.ts';
import { betweenPage, mapPage, notFoundPage, searchPage } from './templates/tools.ts';

export default {
  styles: { sheet: ['tokens.css', 'fonts.css', 'share.css', 'widths.css'] },
  ...LOOK,
  engineScripts: ['search-keys.js', 'search-text.js', 'theme.js'],
  classIndex: { ...Object.fromEntries([...RECORDS, 'story'].map((c) => [c, listUrl(c)])), period: shareUrl('period'), area: shareUrl('region') },
  standsFor: { area: (r) => areaUrl(r) },
  llms: () => 'The Share divides the history of Algeria into shares that a visitor can see and count. `/share/` lists six ways to divide it: by land, by period, by people, by kind, by holder, and by the language of the sources. `/ledger/` lists every record by name.',
  pages(ctx) {
    homePage(ctx);
    sharePages(ctx);
    landPages(ctx);
    periodPages(ctx);
    for (const cls of RECORDS) for (const r of ctx.records(cls)) recordPage(ctx, r);
    storyPages(ctx);
    ledgerPages(ctx);
    searchPage(ctx);
    mapPage(ctx);
    betweenPage(ctx);
    aboutPages(ctx);
    notFoundPage(ctx);
  },
} satisfies Museum;
