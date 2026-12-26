import type { MetadataRoute } from 'next';
import { publicCards } from '@/lib/cards';
import { bookPath, cardPath } from '@/lib/workPaths';
import { encyclopediaData } from '@/data/encyclopedias/index';
import { pages, siteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...Object.values(pages).map(page => page.path),
    ...Object.keys(encyclopediaData).map(bookPath),
    ...publicCards.map(card => cardPath(card.id)),
  ];
  return paths.map(path => ({ url: new URL(path, siteUrl).href }));
}
