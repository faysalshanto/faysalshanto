import type { MetadataRoute } from 'next';
import { ecaData } from '@/data/eca';
import { blogPosts } from '@/data/blog';
import { VOLUNTEERING_ITEMS } from '@/data/portfolio';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://faysalshanto.vercel.app';
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/voice-of-business`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/gallery`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
  ];

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const ecaRoutes: MetadataRoute.Sitemap = ecaData.map((eca) => ({
    url: `${baseUrl}/eca/${eca.slug}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  const volunteeringRoutes: MetadataRoute.Sitemap = VOLUNTEERING_ITEMS.map((item) => ({
    url: `${baseUrl}/volunteering/${item.slug}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticRoutes, ...blogRoutes, ...ecaRoutes, ...volunteeringRoutes];
}
