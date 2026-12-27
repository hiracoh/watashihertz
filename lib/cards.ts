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
  categoryStamp?: string; // 銀灰色のカードに刻む表示名。分類や抽選には使わない。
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
export const publicCards = allCards.map(({ plan, categories, ...card }) => card);
export const drawCards = selectCards(allCards, { exclude: ['professional'] });
const drawIds = new Set(drawCards.map(card => card.id));
export const excludedIds = allCards.filter(card => !drawIds.has(card.id)).map(card => card.id);
