import type { Metadata } from 'next';
import type { BlogPost } from './blog-types';
import { blogSiteUrl, blogUrl } from './blog';
import { isLanguage, type Language } from './i18n';

export function requestedBlogLanguage(value: string | string[] | undefined): Language {
  return typeof value === 'string' && isLanguage(value) ? value : 'en';
}

export function articleLanguage(post: BlogPost, language: Language) {
  return post.content[language] ? language : 'en';
}

export function localizedBlogUrl(slug: string, language: string) {
  return language === 'en' ? blogUrl(slug) : `${blogUrl(slug)}?lang=${language}`;
}

export function articleAlternates(post: BlogPost) {
  return Object.fromEntries([
    ...Object.keys(post.content).map(language => [language, localizedBlogUrl(post.slug, language)]),
    ['x-default', blogUrl(post.slug)],
  ]);
}

export function articleMetadata(post: BlogPost, requested: Language): Metadata {
  const language = articleLanguage(post, requested);
  const copy = post.content[language]!;
  const url = localizedBlogUrl(post.slug, language);
  const image = post.image ? new URL(post.image, blogSiteUrl).href : undefined;
  return {
    title: `${copy.title} | Cyprus Water Filters`, description: copy.description,
    alternates: { canonical: url, languages: articleAlternates(post) },
    openGraph: {
      type: 'article', url, title: copy.title, description: copy.description,
      locale: language === 'el' ? 'el_GR' : language === 'en' ? 'en_GB' : language,
      publishedTime: post.publishedAt, modifiedTime: post.updatedAt ?? post.publishedAt,
      authors: [post.author], section: post.category,
      images: image ? [{ url: image, alt: copy.imageAlt }] : undefined,
    },
    twitter: { card: image ? 'summary_large_image' : 'summary', title: copy.title, description: copy.description, images: image ? [image] : undefined },
  };
}

export function articleStructuredData(post: BlogPost, requested: Language) {
  const language = articleLanguage(post, requested);
  const copy = post.content[language]!;
  const url = localizedBlogUrl(post.slug, language);
  return {
    '@context': 'https://schema.org', '@type': 'BlogPosting', '@id': `${url}#article`,
    headline: copy.title, description: copy.description,
    ...(post.image ? { image: new URL(post.image, blogSiteUrl).href } : {}),
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt, inLanguage: language,
    author: { '@type': 'Organization', name: post.author },
    publisher: { '@type': 'Organization', name: 'Cyprus Water Filters', url: blogSiteUrl },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  };
}
