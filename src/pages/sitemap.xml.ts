import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { BRANDS } from '../data/brands';
import { CLIENTS } from '../data/clients';

const SITE = 'https://tizitest.top';
const LASTMOD = '2026-12-19';

interface SitemapEntry {
  path: string;
  changefreq: string;
  priority: string;
  lastmod?: string;
}

export async function GET(_context: APIContext) {
  const guides = await getCollection('guides');

  const staticPages: SitemapEntry[] = [
    { path: '/', changefreq: 'daily', priority: '1.0' },
    { path: '/ranking/', changefreq: 'daily', priority: '0.9' },
    { path: '/ranking/2026/', changefreq: 'weekly', priority: '0.8' },
    { path: '/ranking/2027/', changefreq: 'weekly', priority: '0.8' },
    { path: '/brands/', changefreq: 'weekly', priority: '0.8' },
    { path: '/plans/', changefreq: 'weekly', priority: '0.8' },
    { path: '/clients/', changefreq: 'weekly', priority: '0.8' },
    { path: '/ai/', changefreq: 'weekly', priority: '0.8' },
    { path: '/wiki/', changefreq: 'weekly', priority: '0.8' },
    { path: '/faq/', changefreq: 'weekly', priority: '0.8' },
    { path: '/report/', changefreq: 'weekly', priority: '0.7' },
    { path: '/guides/', changefreq: 'daily', priority: '0.8' },
  ];

  const brandPages: SitemapEntry[] = BRANDS.map((b) => ({
    path: `/brands/${b.slug}/`,
    changefreq: 'weekly',
    priority: b.isFeaturedPromo ? '0.9' : '0.8',
    lastmod: b.verifiedAt,
  }));

  const clientPages: SitemapEntry[] = CLIENTS.map((c) => ({
    path: `/clients/${c.slug}/`,
    changefreq: 'monthly',
    priority: '0.7',
  }));

  const guidePages: SitemapEntry[] = guides.map((g) => ({
    path: `/guides/${g.id}/`,
    changefreq: 'weekly',
    priority: '0.8',
    lastmod: g.data.updatedAt,
  }));

  const allEntries = [...staticPages, ...brandPages, ...clientPages, ...guidePages];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allEntries
  .map(
    (item) => `  <url>
    <loc>${SITE}${item.path}</loc>
    <lastmod>${item.lastmod ?? LASTMOD}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
