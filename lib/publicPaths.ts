import { publicCards } from '@/lib/cards';
import { bookPath, cardPath } from '@/lib/workPaths';
import { encyclopediaData } from '@/data/encyclopedias/index';
import { works } from '@/lib/englishWorks';
import { pages } from '@/lib/site';

export function publicPaths() {
  return [
    ...Object.values(pages).map(page => page.path),
    ...Object.keys(encyclopediaData).map(bookPath),
    ...works.map(work => work.path),
    ...publicCards.map(card => cardPath(card.id)),
  ];
}
