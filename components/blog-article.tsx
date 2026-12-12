'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from './language-provider';
import { BlogShell } from './blog-shell';
import type { BlogPost } from '@/lib/blog-types';
import { enquiryMessage, enquiryUrl } from '@/lib/business';

export function BlogArticle({ post }: { post: BlogPost }) {
  const { t, language } = useLanguage();
  const contentLanguage = post.content[language] ? language : 'en';
  const copy = post.content[contentLanguage]!;
  const date = (value: string) => new Intl.DateTimeFormat(language, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(value));
  return <BlogShell>
    <div className="blog-article-wrap">
      <nav className="blog-breadcrumb" aria-label={t('Breadcrumb')}><Link href={`/?lang=${language}`}>{t('Home')}</Link><span aria-hidden="true">/</span><Link href={`/blog?lang=${language}`}>{t('Blog')}</Link></nav>
      {contentLanguage !== language ? <p className="blog-language-note">{t('This article is available in English. You can continue browsing in your selected language.')}</p> : null}
      <article lang={contentLanguage} dir={contentLanguage === 'he' || contentLanguage === 'ar' ? 'rtl' : 'ltr'}>
        <header className="blog-article-header">
          <p className="eyebrow" lang={language}>{t(post.category)}</p><h1>{copy.title}</h1><p className="blog-standfirst">{copy.description}</p>
          <div className="blog-meta" lang={language}><span>{post.author}</span><span>{t('Published')} <time dateTime={post.publishedAt}>{date(post.publishedAt)}</time></span>{post.updatedAt ? <span>{t('Updated')} <time dateTime={post.updatedAt}>{date(post.updatedAt)}</time></span> : null}</div>
        </header>
        {post.image && <Image className="blog-cover" src={post.image} alt={copy.imageAlt ?? ''} width={1200} height={750} sizes="(max-width: 78rem) 100vw, 1100px" preload/>}
        <div className="blog-prose">{copy.sections.map((section, index) => <section key={index} aria-labelledby={`article-section-${index}`}><h2 id={`article-section-${index}`}>{section.heading}</h2>{section.paragraphs.map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}{section.items ? <ul>{section.items.map((item, itemIndex) => <li key={itemIndex}>{item}</li>)}</ul> : null}{section.image ? <Image className="blog-product-photo" src={section.image.src} alt={section.image.alt} width={800} height={650} sizes="(max-width: 48rem) 100vw, 720px"/> : null}{section.links ? <ul className="blog-related-links">{section.links.map(link => <li key={link.href}><Link href={`${link.href}?lang=${language}`}>{link.label}</Link></li>)}</ul> : null}</section>)}</div>
      </article>
      <aside className="blog-next"><div><h2>{t('Find a filter for your home.')}</h2><p>{t('Explore the range or contact us to discuss your water needs.')}</p></div><Link className="button primary" href={`/products?lang=${language}`}>{t('Our filters')}</Link><a className="button primary" href={enquiryUrl(t(enquiryMessage, { subject: t('a water filter for my home') }))} target="_blank" rel="noopener noreferrer">{t('Let’s talk on WhatsApp')}</a></aside>
      <Link className="blog-back" href={`/blog?lang=${language}`}>{t('Back to all articles')}</Link>
    </div>
  </BlogShell>;
}
