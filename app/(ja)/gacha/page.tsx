import { excludedIds, drawCards } from '@/lib/cards';
import DailyCard from './DailyCard';
import { pageMetadata, pages } from '@/lib/site';

export const metadata = pageMetadata(pages.daily);

export default function GachaPage() {
  return <DailyCard cards={drawCards} excludedIds={excludedIds} />;
}
