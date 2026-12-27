import { publicCards } from '@/lib/cards';
import { bookPath, cardPath } from '@/lib/workPaths';
import { encyclopediaData } from '@/data/encyclopedias/index';
import { pages } from '@/lib/site';

export function publicPaths() {
  return [
    ...Object.values(pages).map(page => page.path),
    ...Object.keys(encyclopediaData).map(bookPath),
    ...publicCards.map(card => cardPath(card.id)),
  ];
}
