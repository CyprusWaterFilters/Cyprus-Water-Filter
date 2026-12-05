import type { MetadataRoute } from 'next';
import { productRoutes } from '@/lib/product-routes';
import { getPublishedPosts } from '@/lib/blog';

const siteUrl = 'https://www.filterwatercy.com';

export default function sitemap(): MetadataRoute.Sitemap {
  return [...['/', '/products', '/certificates', '/blog', ...Object.keys(productRoutes).map(slug => `/products/${slug}`)].map(route => ({
    url: new URL(route, siteUrl).href,
  })), ...getPublishedPosts().map(post => ({
    url: new URL(`/blog/${post.slug}`, siteUrl).href,
    lastModified: post.updatedAt ?? post.publishedAt,
  }))];
}
