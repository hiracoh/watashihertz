import data from '@/data/cards.json';

export type Card = {
  id: string;
  image: string;
  plan?: string;
  name?: string;
  description?: string;
  message?: string;
  tags?: string[];
  categories?: string[];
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

const allCards: Card[] = data;
export const generalCards = selectCards(allCards, { exclude: ['professional'] });
const generalIds = new Set(generalCards.map(card => card.id));
export const excludedIds = allCards.filter(card => !generalIds.has(card.id)).map(card => card.id);
