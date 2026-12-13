import type { Language } from './i18n';

export const blogCategories = [
  'Water Filters in Cyprus', 'Reverse Osmosis', 'Drinking Water Quality',
  'Limescale and Hard Water', 'Filter Maintenance', 'Professional Water Filtration',
] as const;

export type ArticleCopy = {
  title: string;
  description: string;
  imageAlt?: string;
  sections: {
    heading: string;
    paragraphs: string[];
    items?: string[];
    image?: { src: string; alt: string };
    links?: { href: string; label: string }[];
  }[];
};

export type BlogPost = {
  slug: string;
  status: 'draft' | 'published';
  publishedAt: string;
  updatedAt?: string;
  category: typeof blogCategories[number];
  image?: string;
  author: string;
  content: { en: ArticleCopy } & Partial<Record<Exclude<Language, 'en'>, ArticleCopy>>;
};

export type BlogCard = Pick<BlogPost, 'slug' | 'publishedAt' | 'category' | 'image'> & {
  content: Record<string, Pick<ArticleCopy, 'title' | 'description' | 'imageAlt'>>;
};
