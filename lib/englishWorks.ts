import { publicCards } from '@/lib/cards';
import { encyclopediaData } from '@/data/encyclopedias/index';
import type { Translation } from '@/components/CardItem';
import translations from '@/data/english.json';
import { bookPath, cardPath, englishWorkPath } from '@/lib/workPaths';

const books = Object.values(encyclopediaData);
const bookNames: Record<string, string> = { shonin: 'The Need for Approval' };

export const works = translations.map(work => {
  const path = englishWorkPath(work.id);
  const download = `/en/saves/${work.id}.jpg`;
  const card = publicCards.find(card => card.id === work.id);

  if (card) {
    return { ...work, path, download, card, image: work.image ?? card.image, href: cardPath(card.id), original: card.name };
  }
  for (const book of books) {
    const item = book.items.find(item => item.id === work.id);
    if (item) {
      return { ...work, path, download, card: null, bookId: book.id, width: 1000, height: 1000,
        image: work.image ?? item.image, href: bookPath(book.id) + '#' + item.id, original: item.title };
    }
  }
  throw new Error('Missing original: ' + work.id);
});

export const englishCards = works.flatMap(work => work.card ? [work.card] : []);
export const translationsById: Record<string, Translation> = Object.fromEntries(
  works.filter(work => work.card).map(({ id, title, text, caption, image, alt }) =>
    [id, { title, text, caption, image, alt }])
);

export const englishBooks = books.flatMap(book => {
  const items = works.filter(work => !work.card && work.bookId === book.id);
  return items.length ? [{
    id: book.id,
    title: bookNames[book.id] ?? book.title,
    lang: bookNames[book.id] ? 'en' : 'ja',
    href: bookPath(book.id),
    items,
  }] : [];
});
