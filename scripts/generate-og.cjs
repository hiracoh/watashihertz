const { createHash } = require('node:crypto');
const fs = require('node:fs/promises');
const path = require('node:path');
const sharp = require('sharp');
const cards = require('../data/cards.json');
const books = require('../data/encyclopedias.json');

const root = path.resolve(__dirname, '../public');
const output = path.join(root, 'og');
const manifestDir = path.resolve(__dirname, '../.generated');
const width = 1200;
const height = 630;
const background = '#F6F1E9';

async function layer(source, maxWidth, maxHeight, top) {
  if (typeof source !== 'string' || !source.startsWith('/') || /[?#\\]/.test(source) ||
      source.split('/').some(part => part === '..' || part === '.')) {
    throw new Error('Invalid artwork path');
  }
  const file = await fs.realpath(path.join(root, source));
  if (!file.startsWith(root + path.sep) || !(await fs.stat(file)).isFile()) {
    throw new Error('Artwork must be a file inside public');
  }
  const { data, info } = await sharp(file)
    .autoOrient()
    .resize(maxWidth, maxHeight, { fit: 'inside', withoutEnlargement: true })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  return {
    input: data,
    raw: { width: info.width, height: info.height, channels: info.channels },
    left: Math.round((width - info.width) / 2),
    top: top ?? Math.round((height - info.height) / 2),
  };
}

async function render(source) {
  const layers = source === 'studio'
    ? [await layer('/washitsu2.jpg', 720, 480, 25), await layer('/studio-jinrui.webp', 126, 81, 523)]
    : [await layer(source, 840, 544)];
  if (source === 'studio') {
    // A-1 uses the 720 × 480 photo coordinates, before the logo is added.
    const photo = layers[0];
    photo.input = await sharp(photo.input, { raw: photo.raw })
      .composite([{ input: path.join(__dirname, 'studio-mask.svg'), blend: 'dest-in' }])
      .raw().toBuffer();
  }
  const jpeg = await sharp({ create: { width, height, channels: 3, background } })
    .composite(layers)
    .jpeg({ quality: 88, chromaSubsampling: '4:4:4', mozjpeg: true })
    .toBuffer();
  const hash = createHash('sha256').update(jpeg).digest('hex').slice(0, 20);
  const filename = `${hash}.jpg`;
  await fs.writeFile(path.join(output, filename), jpeg);
  return filename;
}

async function generate() {
  await fs.mkdir(output, { recursive: true });
  await fs.mkdir(manifestDir, { recursive: true });
  const sources = [...new Set([
    'studio',
    ...cards.map(card => card.image),
    ...books.map(book => book.cover.image),
  ])];
  const files = {};
  // Bound memory use when the catalog grows.
  for (let i = 0; i < sources.length; i += 4) {
    await Promise.all(sources.slice(i, i + 4).map(async source => {
      files[source] = await render(source);
    }));
  }
  const current = new Set(Object.values(files));
  for (const file of await fs.readdir(output)) {
    if (/^[a-f0-9]{20}\.jpg$/.test(file) && !current.has(file)) await fs.unlink(path.join(output, file));
  }
  await fs.writeFile(path.join(manifestDir, 'og.json'), JSON.stringify({ width, height, files }));
  console.log(`Generated ${current.size} sharing images`);
}

generate().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
