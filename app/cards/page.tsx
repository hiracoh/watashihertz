import { publicCards } from '@/lib/cards';
import CardList from './CardList';
import { pageMetadata, pages } from '@/lib/site';

export const metadata = pageMetadata(pages.cards);

export default function CardsPage() {
  return <CardList cards={publicCards} />;
}
