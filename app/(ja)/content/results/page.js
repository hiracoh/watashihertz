import ArticleContent from '../ArticleContent';
import { pageMetadata, pages } from '@/lib/site';

export const metadata = {
  ...pageMetadata(pages.articles, false),
  // Search results can contain personal text in the URL.
  referrer: 'no-referrer',
};

function firstValue(value) {
  return (Array.isArray(value) ? value[0] : value) ?? '';
}

export default async function ContentResultsPage({ searchParams }) {
  const { tab, q, tag, hl } = await searchParams;

  return (
    <ArticleContent
      englishNote={firstValue(hl) === 'en'}
      tab={firstValue(tab) || 'articles'}
      q={firstValue(q).trim().toLowerCase()}
      tag={firstValue(tag).trim()}
    />
  );
}
