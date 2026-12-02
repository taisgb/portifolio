import type { MetadataRoute } from 'next';
import { sitemapEntries } from '@/content/seo';

export const dynamic = 'force-static';

// Sem <lastmod> de propósito: só deve existir com data real de alteração do conteúdo.
export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapEntries().map((e) => ({
    url: e.url,
    changeFrequency: 'monthly',
    priority: e.priority,
    alternates: e.alternates,
  }));
}
