import type { Metadata } from 'next';
import { BlogListing } from '@/components/blog-listing';
import { blogUrl, getBlogCards } from '@/lib/blog';

export const metadata: Metadata = {
  title: 'Water filtration blog | Cyprus Water Filters',
  description: 'Practical guides to choosing, understanding and maintaining water filtration for your home or business in Cyprus.',
  alternates: { canonical: blogUrl() },
  openGraph: {
    type: 'website', url: blogUrl(), title: 'Water filtration blog | Cyprus Water Filters',
    description: 'Practical guides to water filtration for your home or business in Cyprus.',
    images: [{ url: new URL('/images/water-hero.png', blogUrl()).href, alt: 'Water at home' }],
  },
  twitter: { card: 'summary_large_image' },
};

export default function BlogPage() {
  return <BlogListing posts={getBlogCards()}/>;
}
