import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BlogArticle } from '@/components/blog-article';
import { LanguageProvider } from '@/components/language-provider';
import { getPublishedPost, getPublishedPosts } from '@/lib/blog';
import { articleMetadata, articleStructuredData, requestedBlogLanguage } from '@/lib/blog-seo';

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ lang?: string | string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const post = getPublishedPost((await params).slug);
  if (!post) notFound();
  return articleMetadata(post, requestedBlogLanguage((await searchParams).lang));
}

export default async function ArticlePage({ params, searchParams }: Props) {
  const post = getPublishedPost((await params).slug);
  if (!post) notFound();
  const language = requestedBlogLanguage((await searchParams).lang);
  const structuredData = articleStructuredData(post, language);
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}/>
    <LanguageProvider initialLanguage={language}><BlogArticle post={post}/></LanguageProvider>
  </>;
}
