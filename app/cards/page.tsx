import { generalCards } from '@/lib/cards';
import { isPaid } from '@/lib/plan';
import CardList from './CardList';

export default function CardsPage() {
  return <CardList cards={generalCards.filter(isPaid)} />;
}
