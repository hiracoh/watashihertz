import ArticleContent from '../ArticleContent';

export default function ContentResultsPage({ searchParams }) {
  return (
    <ArticleContent
      tab={searchParams.tab || 'articles'}
      q={(searchParams.q || '').trim().toLowerCase()}
      tag={(searchParams.tag || '').trim()}
    />
  );
}
