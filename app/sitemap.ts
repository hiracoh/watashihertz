import type { MetadataRoute } from 'next';
import { publicPaths } from '@/lib/publicPaths';
import { siteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPaths().map(path => ({ url: new URL(path, siteUrl).href }));
}
