const fs = require('node:fs/promises');
const path = require('node:path');
const { siteUrl } = require('../lib/siteOrigin.json');

function escapeXml(value) {
  if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/u.test(value)) {
    throw new Error('Invalid XML character');
  }
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&apos;');
}

function japaneseWorks(dates, cards, books) {
  const catalog = new Map();
  for (const card of cards) {
    catalog.set(card.id, { ...card, title: card.name, link: '/cards/' + card.id });
  }
  for (const book of books) {
    for (const item of book.items) {
      if (catalog.has(item.id)) throw new Error('Duplicate work: ' + item.id);
      catalog.set(item.id, { ...item, link: '/encyclopedias/' + book.id + '#' + item.id });
    }
  }
  return Object.entries(dates).map(([id, rssPublishedAt]) => {
    const work = catalog.get(id);
    if (!work || !rssPublishedAt) throw new Error('Invalid Japanese RSS entry: ' + id);
    return { id, rssPublishedAt, title: work.title, text: work.description, image: work.image, link: work.link };
  });
}

async function generateRss(works, saves, language = 'en') {
  const english = language === 'en';
  const channel = english
    ? { title: 'Studio Jinrui', path: '/en', description: 'Observations on human nature and life through words and illustrations.' }
    : { title: 'スタジオジンルイ', path: '/', description: '人間や人生をイラストと短い文章で表現したカードと図鑑の作品を紹介します。' };
  const origin = new URL(siteUrl);
  if (origin.protocol !== 'https:' || origin.origin !== siteUrl) throw new Error('Invalid site origin');
  const ids = new Set();
  const items = [];
  for (const work of works) {
    // A fixed first inclusion timestamp is the explicit opt-in. No date means no pin.
    if (work.rssPublishedAt === undefined) continue;
    const { id, title, text, rssPublishedAt } = work;
    const published = new Date(rssPublishedAt);
    if (!/^[a-z0-9-]+$/.test(id) || ids.has(id) || !title?.trim() || !text?.trim() ||
        !Number.isFinite(published.getTime()) || published.toISOString() !== rssPublishedAt ||
        published.getTime() > Date.now() || work.caption) {
      throw new Error(`Invalid RSS entry: ${id}`);
    }
    ids.add(id);
    const image = await fs.stat(path.join(saves, id + '.jpg'));
    if (!image.isFile() || !image.size) throw new Error(`Missing JPEG: ${id}`);
    const target = new URL(english ? '/en/' + id : work.link, origin);
    if (target.origin !== origin.origin || target.search ||
        !/^\/(?:en|cards|encyclopedias)\/[a-z0-9-]+(?:#[a-z0-9-]+)?$/.test(target.href.slice(origin.origin.length))) {
      throw new Error('Invalid work link: ' + id);
    }
    const link = escapeXml(target.href);
    const guid = english ? link : 'studiojinrui:ja:' + id;
    const enclosure = escapeXml(new URL((english ? '/en/saves/' : '/pinterest/') + id + '.jpg', origin).href);
    items.push(`    <item>
      <title>${escapeXml(title)}</title>
      <description>${escapeXml(text)}</description>
      <link>${link}</link>
      <guid isPermaLink="${english}">${guid}</guid>
      <pubDate>${published.toUTCString()}</pubDate>
      <enclosure url="${enclosure}" type="image/jpeg" length="${image.size}" />
    </item>`);
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${channel.title}</title>
    <link>${escapeXml(new URL(channel.path, origin).href)}</link>
    <description>${channel.description}</description>
    <language>${language}</language>
${items.join('\n')}
  </channel>
</rss>
`;
  await fs.writeFile(path.join(saves, '..', 'rss.xml'), xml, 'utf8');
}

module.exports = { generateRss, japaneseWorks };
