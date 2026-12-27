// The parts that a visitor can take: the addresses are the ones that the founder gave, and the header and the footer lead to them.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { WAYS } from '../site/templates/about.ts';
import { mail } from '../site/templates/shell.ts';

const ROOT = join(import.meta.dirname, '..');

test('Donate has the seven ways to give, and each address is whole', () => {
  assert.equal(WAYS.length, 7);
  const urls = WAYS.map((w) => w.url).join('\n');
  assert.equal(urls, `https://www.paypal.com/donate/?business=KHXBWQAVZK3VE&no_recurring=0&item_name=Support+islam.museum%21+An+ad-free%2C+open-source+archive+mapping+14+centuries+of+Islamic+history%2C+figures%2C+and+heritage.&currency_code=CAD
https://www.gofundme.com/f/help-keep-islammuseum-free-for-everyone
https://www.launchgood.com/v4/campaign/build_the_worlds_first_open_digital_museum_of_islam_islammuseum
https://buymeacoffee.com/islammuseum
https://www.patreon.com/14118699/join
https://github.com/sponsors/amado2k5
https://build-islam-museum.raiselysite.com/`);
});

test('letters go to algeria@islam.museum', () => assert.equal(mail(), 'algeria@islam.museum'));

test('the header and the footer hold Volunteer, Shop and Donate', () => {
  const shell = readFileSync(join(ROOT, 'site/templates/shell.ts'), 'utf8');
  for (const href of ['/about/volunteer/', 'https://shop.islam.museum/', '/about/donate/']) assert.ok(shell.includes(`'${href}'`), href);
  assert.equal([...shell.matchAll(/\$\{partLinks\(/g)].length, 2);
});

test('the icon in the browser tab is the emblem, and the icon of a telephone has no transparent corner', () => {
  const file = (name: string) => readFileSync(join(ROOT, 'site/static', name));
  assert.deepEqual(file('favicon.svg'), file('emblem.svg'));
  const png = file('apple-touch-icon.png');
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [180, 180]);
  // The colour type of a PNG: 2 is colour without transparency.
  assert.equal(png[25], 2);
});
