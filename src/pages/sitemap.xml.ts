import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { ALL_SERVICES } from '../data/services';
import { ALL_SUBSECTION_ARTICLES } from '../data/subsectionArticles';
import { CLIENT_TUTORIALS } from '../data/clientTutorials';
import { AIRPORT_FAQS } from '../data/faqData';

const SITE = (process.env.SITE_URL || 'https://2027vpntop.click').replace(/\/+$/, '');

interface SitemapEntry {
  path: string;
  lastmod?: string;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = async () => {
  const articles = await getCollection('articles');

  const staticRoutes: SitemapEntry[] = [
    { path: '/' },
    { path: '/vpn-recommend/' },
    { path: '/vpn-rankings/' },
    { path: '/vpn-reviews/' },
    { path: '/airport-recommend/' },
    { path: '/airport-rankings/' },
    { path: '/airports/' },
    { path: '/vpn-research/' },
    { path: '/tutorials/' },
    { path: '/privacy-security/' },
    { path: '/pricing/' },
    { path: '/troubleshooting/' },
    { path: '/faq/' },
  ];

  const rawEntries: SitemapEntry[] = [
    ...staticRoutes,
    ...ALL_SERVICES.map((s) => ({ path: s.profileUrl, lastmod: s.lastVerified })),
    ...ALL_SERVICES.map((s) => ({ path: s.reviewUrl, lastmod: s.lastVerified })),
    ...ALL_SUBSECTION_ARTICLES.map((a) => ({ path: `/topics/${a.slug}/` })),
    ...CLIENT_TUTORIALS.map((t) => ({ path: `/tutorials/${t.slug}/` })),
    ...AIRPORT_FAQS.map((f) => ({ path: `/faq/${f.slug}/` })),
    ...articles.map((a) => ({ path: `/articles/${a.id}/`, lastmod: a.data.publishedAt })),
  ];

  // Deduplicate by normalized path while preserving order
  const seen = new Set<string>();
  const entries: SitemapEntry[] = [];
  for (const entry of rawEntries) {
    if (!seen.has(entry.path)) {
      seen.add(entry.path);
      entries.push(entry);
    }
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries.map((entry) => {
      const loc = `<loc>${escapeXml(`${SITE}${entry.path}`)}</loc>`;
      const lastmod = entry.lastmod ? `<lastmod>${escapeXml(entry.lastmod)}</lastmod>` : '';
      return `  <url>${loc}${lastmod}</url>`;
    }),
    '</urlset>',
  ].join('\n');

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
