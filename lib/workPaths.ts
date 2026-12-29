export const cardsPath = '/cards';
export const booksPath = '/encyclopedias';

export const cardPath = (id: string) => `${cardsPath}/${encodeURIComponent(id)}`;
export const bookPath = (id: string) => `${booksPath}/${encodeURIComponent(id)}`;
export const englishWorkPath = (id: string) => `/en/${encodeURIComponent(id)}`;
