import type { MetadataRoute } from 'next';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://safiyaboutique-o8gc.onrender.com';
const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://safiyaboutique-utvv.onrender.com/api';

const publicPaths = [
  '/',
  '/a-propos',
  '/boutiques',
  '/comment-commander',
  '/contactez-nous',
  '/mentions-legales',
  '/politique-de-confidentialite',
];

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = publicPaths.map((path) => ({
    url: new URL(path, siteUrl).toString(),
    changeFrequency: path === '/' ? 'daily' : 'monthly',
    priority: path === '/' ? 1 : 0.5,
  }));

  try {
    const response = await fetch(`${apiUrl.replace(/\/$/, '')}/articles?limit=100`, {
      next: { revalidate },
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) return pages;

    const data = await response.json() as { items?: Array<{ id?: number | string }> };
    const articlePages = (data.items || [])
      .filter((article) => article.id !== undefined && article.id !== null)
      .map((article) => ({
        url: new URL(`/article/${article.id}`, siteUrl).toString(),
        changeFrequency: 'weekly' as const,
        priority: 0.7,
      }));

    return [...pages, ...articlePages];
  } catch {
    return pages;
  }
}