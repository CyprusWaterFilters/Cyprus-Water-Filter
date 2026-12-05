import type { MetadataRoute } from 'next';
import { productRoutes } from '@/lib/product-routes';
import { getPublishedPosts } from '@/lib/blog';
import { articleAlternates, localizedBlogUrl } from '@/lib/blog-seo';

const siteUrl = 'https://www.filterwatercy.com';

export default function sitemap(): MetadataRoute.Sitemap {
  return [...['/', '/products', '/certificates', '/blog', ...Object.keys(productRoutes).map(slug => `/products/${slug}`)].map(route => ({
    url: new URL(route, siteUrl).href,
  })), ...getPublishedPosts().flatMap(post => Object.keys(post.content).map(language => ({
    url: localizedBlogUrl(post.slug, language),
    lastModified: post.updatedAt ?? post.publishedAt,
    alternates: { languages: articleAlternates(post) },
  })))];
}
