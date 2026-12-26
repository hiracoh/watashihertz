import { allCards } from '@/lib/cards';
import CardList from './CardList';

export default function CardsPage() {
  return <CardList cards={allCards.map(({ plan, categories, ...card }) => card)} />;
}
