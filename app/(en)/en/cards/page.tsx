import { pageMetadata, pages } from '@/lib/site';
import CardList from '@/app/(ja)/cards/CardList';
import { englishCards, translationsById } from '@/lib/englishWorks';

export const metadata = pageMetadata(pages.englishCards);

export default function CardsPage() {
  return <CardList cards={englishCards} translations={translationsById} />;
}
