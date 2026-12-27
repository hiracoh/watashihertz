import data from '@/data/cards.json';

export type Card = {
  id: string;
  image: string;
  plan?: string; // 旧台帳との互換用。新規入稿では省略可能。
  name?: string;
  description?: string;
  message?: string;
  tags?: string[];
  categories?: string[];
};

export type DisplayCard = Omit<Card, 'plan' | 'categories'> & {
  stampLabel?: string;
};

type CategoryPolicy = {
  include?: readonly string[];
  exclude?: readonly string[];
};

// Match any included category. Exclusions take priority for multi-category cards.
export function selectCards(cards: readonly Card[], { include, exclude }: CategoryPolicy = {}) {
  return cards.filter(({ categories = [] }) =>
    (!include || categories.some(category => include.includes(category))) &&
    !categories.some(category => exclude?.includes(category))
  );
}

export const allCards: Card[] = data;
// 一覧・個別ページには管理用の分類を渡さず、表示に必要な刻印だけを導く。
export const publicCards: DisplayCard[] = allCards.map(({ plan, categories, ...card }) =>
  categories?.includes('professional') ? { ...card, stampLabel: '専門職' } : card
);

export const drawCards = selectCards(allCards, { exclude: ['professional'] });
const drawIds = new Set(drawCards.map(card => card.id));
export const excludedIds = allCards.filter(card => !drawIds.has(card.id)).map(card => card.id);
