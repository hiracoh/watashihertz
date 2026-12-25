import { excludedIds, drawCards } from '@/lib/cards';
import DailyCard from './DailyCard';

export default function GachaPage() {
  return <DailyCard cards={drawCards} excludedIds={excludedIds} />;
}
