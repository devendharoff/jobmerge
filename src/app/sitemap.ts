import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

/**
 * Generates an accurate, clean XML Sitemap for Google Search Console and crawlers.
 * Includes only canonical, indexable public HTML pages with stable source-derived modification dates.
 * Excludes thin preview iframes, internal dashboards, and non-HTML plain text files.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  // Stable modification date derived from latest platform release commit
  const releaseDate = new Date('2026-11-28T00:00:00.000Z');

  return [
    {
      url: SITE_URL,
      lastModified: releaseDate,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/job-search`,
      lastModified: releaseDate,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/resume`,
      lastModified: releaseDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/portfolios`,
      lastModified: releaseDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/auto-apply`,
      lastModified: releaseDate,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/waitlist`,
      lastModified: releaseDate,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/readme`,
      lastModified: releaseDate,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: releaseDate,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: releaseDate,
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: releaseDate,
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/cookies`,
      lastModified: releaseDate,
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/refund-policy`,
      lastModified: releaseDate,
      changeFrequency: 'monthly',
      priority: 0.3,
    },
  ];
}
