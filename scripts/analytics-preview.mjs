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
const sources = new Set(['instagram', 'threads', 'note']);
const origins = new Set([
  'https://www.instagram.com', 'https://l.instagram.com', 'https://instagram.com',
  'https://www.threads.com', 'https://threads.com', 'https://www.threads.net',
  'https://threads.net', 'https://note.com',
]);

function pageview({ production, origin, website, href, referrer }) {
  if (!production || !website) return;
  const current = new URL(href);
  if (current.origin !== origin || !routes.has(current.pathname)) return;
  const query = new URLSearchParams();
  const source = current.searchParams.get('utm_source');
  if (sources.has(source)) {
    query.set('utm_source', source);
    if (current.searchParams.get('utm_medium') === 'social') query.set('utm_medium', 'social');
    for (const [key, pattern] of [['utm_campaign', /^series-\d{1,5}$/], ['utm_content', /^post-\d{1,6}$/]]) {
      const value = current.searchParams.get(key);
      if (value && pattern.test(value)) query.set(key, value);
    }
  }
  const url = new URL(current.pathname, origin);
  url.search = query.toString();
  let from = '';
  if (referrer) {
    const previous = new URL(referrer);
    if (origins.has(previous.origin)) from = previous.origin;
    if (previous.origin === origin && routes.has(previous.pathname)) from = previous.pathname;
  }
  return { website, hostname: url.hostname, url: url.href, referrer: from };
}

const origin = 'https://studio.invalid';
const input = {
  production: true, origin, website: 'offline',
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
assert.equal(search.url, origin + '/content?utm_source=instagram');
assert.equal(search.referrer, '/content');
assert.equal(pageview({ ...input, href: origin + '/encyclopedias/guilt#guilt-001' }).url, origin + '/encyclopedias/guilt');
assert.equal(pageview({ ...input, referrer: 'https://other.invalid/PRIVATE' }).referrer, '');
const start = performance.now();
for (let i = 0; i < 10000; i++) pageview(input);
console.log('Offline checks passed. JSON bytes:', Buffer.byteLength(JSON.stringify({ type: 'event', payload: view })));
console.log('Payload preparation, 10,000 calls (ms):', (performance.now() - start).toFixed(1));
