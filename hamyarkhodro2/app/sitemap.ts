
import type { MetadataRoute } from 'next';

import { SITE, CITIES } from '@/data/site';
import { SERVICES } from '@/data/services';
import { BLOG_POSTS } from '@/data/blog';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url.replace(/\/+$/, '');

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${base}/`,
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${base}/about`,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/contact`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${base}/blog`,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
  ];

  const servicePages: MetadataRoute.Sitemap = SERVICES.map((service) => {
    const path =
      service.slug === 'amdad-khodro'
        ? '/emdad-khodro'
        : service.slug === 'khodro-bor'
          ? '/khodrobar'
          : `/${service.slug}`;

    return {
      url: `${base}${path}`,
      changeFrequency: 'weekly',
      priority: 0.9,
    };
  });

  // City pages: app/city/[slug]/page.tsx
  const cityPages: MetadataRoute.Sitemap = CITIES.map((city) => ({
    url: `${base}/city/${city.slug}`,
    changeFrequency: 'weekly',
    priority: city.province === 'tehran' ? 0.9 : 0.7,
  }));

  const blogPages: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${base}/blog/${post.slug}`,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  const allPages: MetadataRoute.Sitemap = [
    ...staticPages,
    ...servicePages,
    ...cityPages,
    ...blogPages,
  ];

  // Remove duplicate URLs
  return Array.from(
    new Map(
      allPages.map((page) => [page.url, page])
    ).values()
  );
}
