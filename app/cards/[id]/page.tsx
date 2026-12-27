import { notFound } from 'next/navigation';
import CardItem from '@/components/CardItem';
import ShareLink from '@/components/ShareLink';
import MenuLink from '@/components/MenuLink';
import { publicCards } from '@/lib/cards';
import { pageMetadata, siteUrl } from '@/lib/site';
import { cardPath, cardsPath } from '@/lib/workPaths';
import styles from '../page.module.css';

export const dynamicParams = false;
type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return publicCards.map(({ id }) => ({ id }));
}

async function getCard({ params }: Props) {
  const { id } = await params;
  const card = publicCards.find(item => item.id === id);
  if (!card) notFound();
  return card;
}

export async function generateMetadata(props: Props) {
  const card = await getCard(props);
  return pageMetadata({
    path: cardPath(card.id),
    title: card.name || card.message || 'カード',
    description: card.description || card.message || '',
    image: card.image,
  });
}

export default async function CardPage(props: Props) {
  const card = await getCard(props);
  return (
    <div className={styles.detail}>
      <CardItem card={card} detail imageDisplay={{ sizes: '(max-width: 520px) 90vw, 420px' }} />
      <div className={styles.detailActions}>
        <ShareLink href={new URL(cardPath(card.id), siteUrl).href}
          title={card.name || card.message || 'カード'} label="共有" card />
        <MenuLink href={cardsPath} className={styles.detailLink}>← カード一覧へ</MenuLink>
      </div>
    </div>
  );
}
