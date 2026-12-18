
import type { MetadataRoute } from 'next';
import { SITE, CITIES } from '@/data/site';
import { SERVICES } from '@/data/services';
import { BLOG_POSTS } from '@/data/blog';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url.replace(/\/+$/, '');

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${base}/`, changeFrequency: 'daily', priority: 1 },
    { url: `${base}/about`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/contact`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/blog`, changeFrequency: 'weekly', priority: 0.8 },
  ];

  const servicePages: MetadataRoute.Sitemap = SERVICES.map((s) => {
    const path =
      s.slug === 'amdad-khodro'
        ? '/emdad-khodro'
        : s.slug === 'khodro-bor'
          ? '/khodrobar'
          : `/${s.slug}`;

    return {
      url: `${base}${path}`,
      changeFrequency: 'weekly',
      priority: 0.9,
    };
  });

  const cityPages: MetadataRoute.Sitemap = CITIES.map((c) => ({
    url: `${base}/emdad-khodro-${c.slug}`,
    changeFrequency: 'weekly',
    priority: c.province === 'tehran' ? 0.9 : 0.7,
  }));

  const blogPages: MetadataRoute.Sitemap = BLOG_POSTS.map((p) => ({
    url: `${base}/blog/${p.slug}`,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  const allPages = [
    ...staticPages,
    ...servicePages,
    ...cityPages,
    ...blogPages,
  ];

  return Array.from(
    new Map(allPages.map((page) => [page.url, page])).values()
  );
}
