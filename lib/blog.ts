import fs from 'node:fs';
import path from 'node:path';
import { blogCategories, type BlogPost } from './blog-types';

export const blogSiteUrl = 'https://www.filterwatercy.com';
export const blogUrl = (slug?: string) => new URL(slug ? `/blog/${slug}` : '/blog', blogSiteUrl).href;

function requireText(value: unknown, field: string): asserts value is string {
  if (typeof value !== 'string' || !value.trim()) throw new Error(`Blog: ${field} must be a non-empty string.`);
}

function requireDate(value: unknown, field: string): asserts value is string {
  requireText(value, field);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || Number.isNaN(Date.parse(value)) || new Date(value).toISOString().slice(0, 10) !== value) {
    throw new Error(`Blog: ${field} must be a real date in YYYY-MM-DD format.`);
  }
}

// Validate content at build time so an incomplete post cannot silently go live.
export function validatePost(value: unknown, filename: string): asserts value is BlogPost {
  if (!value || typeof value !== 'object') throw new Error(`Blog: invalid post in ${filename}.`);
  const post = value as BlogPost;
  requireText(post.slug, `${filename}: slug`);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(post.slug) || filename !== `${post.slug}.json`) throw new Error(`Blog: filename must match its URL-safe slug: ${filename}.`);
  if (!['draft', 'published'].includes(post.status)) throw new Error(`Blog: invalid status in ${filename}.`);
  requireDate(post.publishedAt, `${filename}: publishedAt`);
  if (post.updatedAt !== undefined) {
    requireDate(post.updatedAt, `${filename}: updatedAt`);
    if (post.updatedAt < post.publishedAt) throw new Error(`Blog: updatedAt precedes publishedAt in ${filename}.`);
  }
  if (!blogCategories.includes(post.category)) throw new Error(`Blog: unknown category in ${filename}.`);
  requireText(post.author, `${filename}: author`);
  if (post.image !== undefined && (typeof post.image !== 'string' || !/^\/images\/[a-zA-Z0-9/_-]+\.(webp|png|jpg|jpeg)$/.test(post.image) || !fs.existsSync(path.join(process.cwd(), 'public', post.image)))) throw new Error(`Blog: missing or invalid local image in ${filename}.`);
  if (!post.content?.en) throw new Error(`Blog: English content is required in ${filename}.`);
  for (const [language, copy] of Object.entries(post.content)) {
    if (!['en', 'el', 'ru', 'he', 'ar'].includes(language) || !copy || typeof copy !== 'object') throw new Error(`Blog: invalid language in ${filename}.`);
    for (const field of ['title', 'description'] as const) requireText(copy[field], `${filename}: ${language}.${field}`);
    if (post.image) requireText(copy.imageAlt, `${filename}: ${language}.imageAlt`);
    if (!Array.isArray(copy.sections) || !copy.sections.length) throw new Error(`Blog: sections are required in ${filename}.`);
    for (const section of copy.sections) {
      requireText(section.heading, `${filename}: section heading`);
      if (!Array.isArray(section.paragraphs) || !section.paragraphs.length) throw new Error(`Blog: paragraphs are required in ${filename}.`);
      section.paragraphs.forEach(text => requireText(text, `${filename}: paragraph`));
      if (section.image) {
        requireText(section.image.alt, `${filename}: section image alt`);
        if (!/^\/images\/[a-zA-Z0-9/_-]+\.(webp|png|jpg|jpeg)$/.test(section.image.src) || !fs.existsSync(path.join(process.cwd(), 'public', section.image.src))) throw new Error(`Blog: invalid section image in ${filename}.`);
      }
      if (section.links) {
        if (!Array.isArray(section.links) || !section.links.length) throw new Error(`Blog: invalid links in ${filename}.`);
        for (const link of section.links) {
          requireText(link.label, `${filename}: link label`);
          if (!/^\/(products(?:\/[a-z0-9-]+)?|certificates)$/.test(link.href)) throw new Error(`Blog: invalid internal link in ${filename}.`);
        }
      }
      if (section.items !== undefined) {
        if (!Array.isArray(section.items) || !section.items.length) throw new Error(`Blog: items must be a non-empty list in ${filename}.`);
        section.items.forEach(text => requireText(text, `${filename}: list item`));
      }
    }
  }
}

const directory = path.join(process.cwd(), 'content', 'blog');
const posts = fs.readdirSync(directory).filter(file => file.endsWith('.json')).map(file => {
  const value: unknown = JSON.parse(fs.readFileSync(path.join(directory, file), 'utf8'));
  validatePost(value, file);
  return value;
});

export function getPublishedPosts(source: BlogPost[] = posts): BlogPost[] {
  return source.filter(post => post.status === 'published').sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.slug.localeCompare(b.slug));
}

export function getPublishedPost(slug: string): BlogPost | undefined {
  return getPublishedPosts().find(post => post.slug === slug);
}

export function getBlogCards() {
  return getPublishedPosts().map(({ slug, publishedAt, category, image, content }) => ({
    slug, publishedAt, category, image,
    content: Object.fromEntries(Object.entries(content).map(([language, copy]) => [language, {
      title: copy.title, description: copy.description, imageAlt: copy.imageAlt,
    }])),
  }));
}
