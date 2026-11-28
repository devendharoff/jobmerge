import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  const aiSearchBots = [
    'GPTBot',
    'ChatGPT-User',
    'Google-Extended',
    'GoogleOther',
    'ClaudeBot',
    'anthropic-ai',
    'PerplexityBot',
    'Applebot-Extended',
    'cohere-ai',
    'Meta-ExternalAgent',
    'Bytespider',
  ];

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/admin'],
      },
      ...aiSearchBots.map((bot) => ({
        userAgent: bot,
        allow: ['/', '/llms.txt', '/llms-full.txt', '/job-search', '/portfolios', '/resume', '/readme', '/auto-apply'],
        disallow: ['/api/', '/admin'],
      })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
