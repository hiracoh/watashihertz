import ArticleContent from './ArticleContent';
import { pageMetadata, pages } from '@/lib/site';

export const metadata = pageMetadata(pages.articles);

export default function ContentPage() {
  return <ArticleContent />;
}
