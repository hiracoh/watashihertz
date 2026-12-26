import type { MetadataRoute } from 'next';
import { isProduction, siteUrl } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: isProduction ? `${siteUrl}/sitemap.xml` : undefined,
  };
}
