import { pageview } from '../lib/analytics.mjs';
// Offline contract test. This file is not imported by the site and has no transport.
import assert from 'node:assert/strict';
import { performance } from 'node:perf_hooks';
import { readFileSync } from 'node:fs';

const read = name => JSON.parse(readFileSync(new URL(`../data/${name}.json`, import.meta.url)));
const routes = new Set([
  '/', '/cards', '/content', '/encyclopedias', '/gacha', '/guide', '/plans',
  ...read('cards').map(card => `/cards/${card.id}`),
  ...read('encyclopedias').map(book => `/encyclopedias/${book.id}`),
]);
const origin = 'https://studio.invalid';
const input = {
  routes, production: true, origin, website: 'offline',
  href: origin + '/cards/c098?utm_source=threads&utm_medium=social&utm_campaign=series-01&utm_content=post-123&q=PRIVATE&tag=PRIVATE&utm_term=PRIVATE#PRIVATE',
  referrer: 'https://note.com/PRIVATE?q=PRIVATE#PRIVATE',
};
const view = pageview(input);
assert.equal(view.url, origin + '/cards/c098?utm_source=threads&utm_medium=social&utm_campaign=series-01&utm_content=post-123');
assert.equal(view.referrer, 'https://note.com');
assert.equal(pageview({ ...input, production: false }), undefined);
assert.equal(pageview({ ...input, website: '' }), undefined);
assert.equal(pageview({ ...input, href: 'https://preview.invalid/cards/c098' }), undefined);
assert.equal(pageview({ ...input, href: origin + '/PRIVATE' }), undefined);
const search = pageview({
  ...input,
  href: origin + '/content?q=PRIVATE&utm_source=instagram&utm_campaign=PRIVATE&utm_content=PRIVATE',
  referrer: origin + '/content?q=PRIVATE',
});
assert.equal(search, undefined);
assert.equal(pageview({ ...input, href: origin + '/content?tag=PRIVATE' }), undefined);
assert.equal(pageview({ ...input, href: origin + '/content?tab=articles' }), undefined);
const next = pageview({ ...input, href: origin + '/cards?utm_source=instagram&utm_content=PRIVATE', referrer: origin + '/content?q=PRIVATE' });
assert.equal(next.url, origin + '/cards?utm_source=instagram');
assert.equal(next.referrer, '/content');
assert.equal(pageview({ ...input, referrer: 'invalid' }), undefined);
assert.equal(pageview({ ...input, href: origin + '/encyclopedias/guilt#guilt-001' }).url, origin + '/encyclopedias/guilt');
assert.equal(pageview({ ...input, referrer: 'https://other.invalid/PRIVATE?q=PRIVATE' }).referrer, 'https://other.invalid');
assert.equal(pageview({ ...input, referrer: 'file:///PRIVATE' }).referrer, '');
assert.equal(pageview({ ...input, referrer: origin + '/PRIVATE' }).referrer, '');
assert.equal(pageview({ ...input, referrer: 'http://127.0.0.1/PRIVATE' }).referrer, '');
assert.equal(pageview({ ...input, href: origin + '/cards?utm_source=PRIVATE&utm_medium=social' }).url, origin + '/cards');
assert.equal(pageview({ ...input, href: origin + '/cards?utm_source=x&utm_medium=referral&utm_campaign=campaign-12&utm_content=link-1' }).url, origin + '/cards?utm_source=x&utm_medium=referral&utm_campaign=campaign-12&utm_content=link-1');
const start = performance.now();
for (let i = 0; i < 10000; i++) pageview(input);
console.log('Offline checks passed. JSON bytes:', Buffer.byteLength(JSON.stringify({ type: 'event', payload: view })));
console.log('Payload preparation, 10,000 calls (ms):', (performance.now() - start).toFixed(1));
