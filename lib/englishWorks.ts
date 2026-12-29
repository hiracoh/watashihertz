import { publicCards } from '@/lib/cards';
import shonin from '@/data/encyclopedias/shonin.json';
import translations from '@/data/english.json';
import { bookPath, cardPath, englishWorkPath } from '@/lib/workPaths';

export const works = translations.map(work => {
  const path = englishWorkPath(work.id);
  const download = `/en/saves/${work.id}.jpg`;
  const card = publicCards.find(card => card.id === work.id);
  const item = shonin.items.find(item => item.id === work.id);
  if (card) {
    return { ...work, path, download, width: 1200, height: 800, image: work.image ?? card.image, href: cardPath(card.id), original: card.name };
  }
  if (item) {
    return { ...work, path, download, width: 1000, height: 1000, image: item.image, href: bookPath(shonin.id) + '#' + item.id, original: item.title };
  }
  throw new Error('Missing original: ' + work.id);
});
