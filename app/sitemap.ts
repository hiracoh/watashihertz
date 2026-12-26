import type { MetadataRoute } from 'next';
import { encyclopediaData } from '@/data/encyclopedias/index';
import { pages, siteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...Object.values(pages).map(page => page.path),
    ...Object.keys(encyclopediaData).map(id => `${pages.books.path}/${id}`),
  ];
  return paths.map(path => ({ url: new URL(path, siteUrl).href }));
}
