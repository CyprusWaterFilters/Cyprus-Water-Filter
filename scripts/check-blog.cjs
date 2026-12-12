/* oxlint-disable typescript/no-require-imports, typescript/no-implied-eval -- The existing checks transpile local TypeScript modules in a CommonJS runner. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');

const cache = new Map();
function load(file) {
  const absolute = path.resolve(file);
  if (cache.has(absolute)) return cache.get(absolute);
  const moduleObject = { exports: {} };
  const compiled = ts.transpileModule(fs.readFileSync(absolute, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true } }).outputText;
  const localRequire = name => name.endsWith('.json') ? require(path.resolve(path.dirname(absolute), name)) : name.startsWith('./') ? load(path.join(path.dirname(absolute), `${name}.ts`)) : name.startsWith('@/') ? load(`${name.slice(2)}.ts`) : require(name);
  new Function('require', 'module', 'exports', compiled)(localRequire, moduleObject, moduleObject.exports);
  cache.set(absolute, moduleObject.exports);
  return moduleObject.exports;
}

const { validatePost, getPublishedPosts, getPublishedPost, getBlogCards } = load('lib/blog.ts');
const { blogCategories } = load('lib/blog-types.ts');
const dictionary = require('../lib/translations.json');
for (const category of blogCategories) assert.ok(dictionary[category], `Missing topic translation: ${category}`);

const template = JSON.parse(fs.readFileSync('docs/blog-post.template.json', 'utf8'));
validatePost(template, `${template.slug}.json`);
assert.equal(getPublishedPost(template.slug), undefined);
assert.deepEqual(getPublishedPosts([template]), []);
const older = { ...template, slug: 'older', status: 'published', publishedAt: '2026-01-01' };
const newer = { ...older, slug: 'newer', publishedAt: '2026-02-01' };
assert.deepEqual(getPublishedPosts([older, template, newer]).map(post => post.slug), ['newer', 'older']);
assert.equal(getPublishedPost('__proto__'), undefined);
assert.equal(getPublishedPost('not-a-real-article'), undefined);

for (const invalid of [
  { ...template, slug: '../unsafe' },
  { ...template, status: 'ready' },
  { ...template, publishedAt: '2026-02-30' },
  { ...template, updatedAt: '2020-01-01' },
  { ...template, category: 'Unknown' },
  { ...template, image: '/images/missing.webp' },
  { ...template, content: {} },
  { ...template, content: { en: { ...template.content.en, sections: [] } } },
  { ...template, content: { ...template.content, el: { title: '' } } },
]) assert.throws(() => validatePost(invalid, `${invalid.slug}.json`));
assert.throws(() => validatePost(template, 'wrong-filename.json'));

const posts = getPublishedPosts();
const cards = getBlogCards();
assert.equal(cards.length, posts.length);
assert.ok(cards.every(card => Object.values(card.content).every(copy => !Object.hasOwn(copy, 'sections'))));
const sitemap = load('app/sitemap.ts').default();
for (const route of ['/', '/products', '/certificates', '/blog', ...posts.map(post => `/blog/${post.slug}`)]) {
  assert.ok(sitemap.some(entry => entry.url === `https://www.filterwatercy.com${route}`), `Missing sitemap URL: ${route}`);
}
assert.ok(!sitemap.some(entry => entry.url.endsWith(`/${template.slug}`)));
for (const post of posts) {
  validatePost(post, `${post.slug}.json`);
  assert.ok(cards.find(card => card.slug === post.slug));
}
const { articleMetadata, articleStructuredData, localizedBlogUrl, requestedBlogLanguage } = load('lib/blog-seo.ts');
const { productRoutes } = load('lib/product-routes.ts');
assert.equal(requestedBlogLanguage(['el', 'en']), 'en');
assert.equal(requestedBlogLanguage('invalid'), 'en');
for (const post of posts) {
  for (const [language, copy] of Object.entries(post.content)) {
    const url = localizedBlogUrl(post.slug, language);
    const metadata = articleMetadata(post, language);
    assert.equal(metadata.description, copy.description);
    assert.equal(metadata.alternates.canonical, url);
    assert.equal(metadata.alternates.languages[language], url);
    assert.equal(metadata.openGraph.title, copy.title);
    assert.equal(metadata.openGraph.images?.[0]?.alt, post.image ? copy.imageAlt : undefined);
    const schema = articleStructuredData(post, language);
    assert.equal(schema.inLanguage, language);
    assert.equal(schema.headline, copy.title);
    assert.equal(schema.mainEntityOfPage['@id'], url);
    assert.ok(sitemap.some(entry => entry.url === url && entry.alternates.languages[language] === url));
    for (const section of copy.sections) {
      for (const link of section.links ?? []) {
        if (link.href.startsWith('/products/')) assert.ok(productRoutes[link.href.slice('/products/'.length)], `Missing product: ${link.href}`);
      }
    }
  }
  assert.equal(articleMetadata(post, 'ar').alternates.canonical, localizedBlogUrl(post.slug, post.content.ar ? 'ar' : 'en'));
}
console.log(`Verified ${posts.length} published articles, draft exclusion, ordering, invalid content, translations, card summaries and sitemap integration.`);
