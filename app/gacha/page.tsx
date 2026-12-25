import { excludedIds, generalCards } from '@/lib/cards';
import DailyCard from './DailyCard';

export default function GachaPage() {
  return <DailyCard cards={generalCards} excludedIds={excludedIds} />;
}
