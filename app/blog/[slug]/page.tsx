import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BlogArticle } from '@/components/blog-article';
import { blogUrl, getPublishedPost, getPublishedPosts } from '@/lib/blog';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPublishedPost((await params).slug);
  if (!post) notFound();
  const copy = post.content.en;
  const url = blogUrl(post.slug);
  return {
    title: `${copy.title} | Cyprus Water Filters`, description: copy.description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article', url, title: copy.title, description: copy.description,
      publishedTime: post.publishedAt, modifiedTime: post.updatedAt ?? post.publishedAt,
      authors: [post.author], section: post.category,
      images: [{ url: new URL(post.image, url).href, alt: copy.imageAlt }],
    },
    twitter: { card: 'summary_large_image', title: copy.title, description: copy.description, images: [new URL(post.image, url).href] },
  };
}

export default async function ArticlePage({ params }: Props) {
  const post = getPublishedPost((await params).slug);
  if (!post) notFound();
  const url = blogUrl(post.slug);
  const structuredData = {
    '@context': 'https://schema.org', '@type': 'BlogPosting',
    headline: post.content.en.title, description: post.content.en.description,
    image: new URL(post.image, url).href, datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt, inLanguage: 'en',
    author: { '@type': 'Organization', name: post.author },
    publisher: { '@type': 'Organization', name: 'Cyprus Water Filters', url: new URL('/', url).href },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}/>
    <BlogArticle post={post}/>
  </>;
}
