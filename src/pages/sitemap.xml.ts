import type { APIRoute } from 'astro';
import { sanityClient } from '../utils/sanity';

export const GET: APIRoute = async () => {
  const siteUrl = 'https://tvrdja.com'; // Promijeni u pravu domenu

  // Dohvat članaka iz Sanityja za sitemap
  let articles: any[] = [];
  try {
    articles = await sanityClient.fetch(`
      *[_type == "article" && !(_id in path("drafts.**")) && defined(slug.current)]{
        "slug": slug.current,
        "categorySlug": category->slug.current,
        _updatedAt
      }
    `);
  } catch (e) {
    console.error("Error fetching sitemap articles:", e);
  }

  // Statičke stranice
  const staticPages = [
    '',
    '/about',
    '/books',
    '/journal',
    '/articles',
    '/political-theory',
    '/visual-arts',
    '/interviews',
    '/novel',
    '/privacy-policy'
  ];

  const staticXml = staticPages
    .map(
      (page) => `
    <url>
      <loc>${siteUrl}${page}</loc>
      <changefreq>weekly</changefreq>
      <priority>${page === '' ? '1.0' : '0.8'}</priority>
    </url>`
    )
    .join('');

  const articlesXml = articles
    .map(
      (article) => `
    <url>
      <loc>${siteUrl}/${article.categorySlug}/${article.slug}</loc>
      <lastmod>${new Date(article._updatedAt).toISOString()}</lastmod>
      <changefreq>monthly</changefreq>
      <priority>0.7</priority>
    </url>`
    )
    .join('');

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${staticXml}
  ${articlesXml}
</urlset>`.trim();

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
};