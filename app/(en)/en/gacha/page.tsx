import { pageMetadata, pages } from '@/lib/site';
import DailyCard from '@/app/(ja)/gacha/DailyCard';
import { excludedIds } from '@/lib/cards';
import { englishCards, translationsById } from '@/lib/englishWorks';

export const metadata = pageMetadata(pages.englishDaily);

export default function GachaPage() {
  return <DailyCard cards={englishCards} excludedIds={excludedIds} translations={translationsById} />;
}
