'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from './language-provider';
import { BlogShell } from './blog-shell';
import type { BlogCard } from '@/lib/blog-types';

export function BlogListing({ posts }: { posts: BlogCard[] }) {
  const { t, language } = useLanguage();
  const [category, setCategory] = useState('all');
  const categories = [...new Set(posts.map(post => post.category))];
  const visible = posts.filter(post => category === 'all' || post.category === category);
  return <BlogShell>
    <section className="blog-hero">
      <nav className="blog-breadcrumb" aria-label={t('Breadcrumb')}><Link href={`/?lang=${language}`}>{t('Home')}</Link><span aria-hidden="true">/</span><span aria-current="page">{t('Blog')}</span></nav>
      <div className="blog-hero-grid"><div><p className="eyebrow">{t('THE WATER JOURNAL')}</p><h1>{t('A clearer view.')}<br/><em>{t('Better water choices.')}</em></h1></div><p>{t('Practical guides to choosing, understanding and maintaining water filtration for your home or business in Cyprus.')}</p></div>
    </section>
    <section className="blog-library section" aria-labelledby="blog-articles-title">
      <div className="blog-library-heading"><h2 id="blog-articles-title">{t('Latest articles')}</h2>{categories.length > 1 ? <label className="blog-filter">{t('Topic')}<select value={category} onChange={event => setCategory(event.target.value)}><option value="all">{t('All topics')}</option>{categories.map(topic => <option key={topic} value={topic}>{t(topic)}</option>)}</select></label> : null}</div>
      {visible.length ? <div className={posts.length === 1 ? 'blog-grid blog-grid-single' : 'blog-grid'}>{visible.map(post => {
        const copyLanguage = post.content[language] ? language : 'en';
        const copy = post.content[copyLanguage];
        return <article className="blog-card" key={post.slug}>
          {post.image && <Link className="blog-card-image" href={`/blog/${post.slug}?lang=${language}`} tabIndex={-1} aria-hidden="true"><Image src={post.image} alt="" width={960} height={600} sizes={posts.length === 1 ? '(max-width: 42rem) 100vw, 50vw' : '(max-width: 42rem) 100vw, (max-width: 64rem) 50vw, 33vw'}/></Link>}
          <div className="blog-card-copy"><div className="blog-meta"><span>{t(post.category)}</span><time dateTime={post.publishedAt}>{new Intl.DateTimeFormat(language, { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(post.publishedAt))}</time></div><h3 lang={copyLanguage} dir={copyLanguage === 'ar' || copyLanguage === 'he' ? 'rtl' : 'ltr'}><Link href={`/blog/${post.slug}?lang=${language}`}>{copy.title}</Link></h3><p lang={copyLanguage} dir={copyLanguage === 'ar' || copyLanguage === 'he' ? 'rtl' : 'ltr'}>{copy.description}</p><Link className="blog-read" href={`/blog/${post.slug}?lang=${language}`} aria-label={`${t('Read article')}: ${copy.title}`}>{t('Read article')}</Link></div>
        </article>;
      })}</div> : <p className="blog-empty">{t('New articles are on the way. Explore our filters while we prepare the next guide.')} <Link href={`/products?lang=${language}`}>{t('Our filters')}</Link></p>}
    </section>
  </BlogShell>;
}
