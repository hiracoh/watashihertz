import ArticleContent from '../ArticleContent';

function firstValue(value) {
  return (Array.isArray(value) ? value[0] : value) ?? '';
}

export default function ContentResultsPage({ searchParams }) {
  return (
    <ArticleContent
      tab={firstValue(searchParams.tab) || 'articles'}
      q={firstValue(searchParams.q).trim().toLowerCase()}
      tag={firstValue(searchParams.tag).trim()}
    />
  );
}
