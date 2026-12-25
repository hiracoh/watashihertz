import { allCards } from '@/lib/cards';
import { isPaid } from '@/lib/plan';
import CardList from './CardList';

export default function CardsPage() {
  return <CardList cards={allCards.filter(isPaid).map(({ categories, ...card }) => card)} />;
}
