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

async function generateRss(works, saves) {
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
    const link = escapeXml(new URL('/en/' + id, origin).href);
    const enclosure = escapeXml(new URL('/en/saves/' + id + '.jpg', origin).href);
    items.push(`    <item>
      <title>${escapeXml(title)}</title>
      <description>${escapeXml(text)}</description>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${published.toUTCString()}</pubDate>
      <enclosure url="${enclosure}" type="image/jpeg" length="${image.size}" />
    </item>`);
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Studio Jinrui</title>
    <link>${escapeXml(new URL('/en', origin).href)}</link>
    <description>Observations on human nature and life through words and illustrations.</description>
    <language>en</language>
${items.join('\n')}
  </channel>
</rss>
`;
  await fs.writeFile(path.join(saves, '..', 'rss.xml'), xml, 'utf8');
}

module.exports = { generateRss };
