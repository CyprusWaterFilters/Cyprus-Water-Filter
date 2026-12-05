/* oxlint-disable typescript/no-require-imports -- Standalone Node verification script. */
const assert = require('node:assert/strict');
const fs = require('node:fs');

const base = new URL(process.argv[2] || 'http://localhost:3000');
const canonicalBase = 'https://www.filterwatercy.com';
const slug = process.argv[3] || 'choosing-a-water-filter';
assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const post = JSON.parse(fs.readFileSync(`content/blog/${slug}.json`, 'utf8'));
const articlePath = `/blog/${post.slug}`;
const decode = value => value.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const tags = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'g'))].map(([tag]) => Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(([, key, value]) => [key.toLowerCase(), decode(value)])));

async function get(path) {
  const response = await fetch(new URL(path, base), { headers: { 'User-Agent': 'Googlebot' }, redirect: 'follow' });
  assert.equal(response.status, 200, `${path}: HTTP ${response.status}`);
  return { response, html: await response.text() };
}

async function main() {
  for (const language of ['en', 'el']) {
    const path = `${articlePath}?lang=${language}`;
    const { response, html } = await get(path);
    const copy = post.content[language];
    const canonical = canonicalBase + articlePath + (language === 'en' ? '' : '?lang=el');
    assert.equal(decode(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1]), copy.title, 'Server-rendered localized h1');
    assert.ok(decode(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] || '').startsWith(copy.title));
    assert.ok(tags(html, 'article').some(tag => tag.lang === language));
    assert.ok(tags(html, 'meta').some(tag => tag.name === 'description' && tag.content === copy.description));
    assert.ok(tags(html, 'meta').some(tag => tag.property === 'og:locale' && tag.content === (language === 'el' ? 'el_GR' : 'en_GB')));
    const links = tags(html, 'link');
    assert.ok(links.some(tag => tag.rel === 'canonical' && tag.href === canonical));
    for (const alternate of ['en', 'el', 'x-default']) {
      assert.ok(links.some(tag => tag.hreflang === alternate && tag.href === canonicalBase + articlePath + (alternate === 'el' ? '?lang=el' : '')));
    }
    const schema = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] || 'null');
    assert.equal(schema['@type'], 'BlogPosting');
    assert.equal(schema.headline, copy.title);
    assert.equal(schema.inLanguage, language);
    assert.equal(schema.mainEntityOfPage['@id'], canonical);
    const images = tags(html, 'img');
    for (const photo of [{ src: post.image, alt: copy.imageAlt }, ...copy.sections.flatMap(section => section.image ? [section.image] : [])]) {
      assert.ok(images.some(tag => tag.alt === photo.alt && (tag.src === photo.src || new URL(tag.src, base).searchParams.get('url') === photo.src)), `Missing photo/alt: ${photo.src}`);
    }
    const anchors = tags(html, 'a');
    for (const link of copy.sections.flatMap(section => section.links || [])) {
      assert.ok(anchors.some(tag => tag.href === `${link.href}?lang=${language}`), `Missing internal link: ${link.href}`);
    }
    assert.ok(anchors.some(tag => tag.href.startsWith('https://wa.me/35796911787?text=')), 'WhatsApp CTA');
    console.log(`PASS ${response.url}: localized HTML, title, description, canonical, hreflang, images/alt, internal links, WhatsApp and BlogPosting`);
  }
  const { html: sitemap } = await get('/sitemap.xml');
  for (const suffix of ['', '?lang=el']) assert.ok(decode(sitemap).includes(`<loc>${canonicalBase}${articlePath}${suffix}</loc>`));
  assert.ok(sitemap.includes('hreflang="el"'));
  const { html: listing } = await get('/blog');
  assert.ok(listing.includes(`${articlePath}?lang=en`), 'Article discoverable from blog');
  for (const path of new Set([post.image, ...post.content.en.sections.flatMap(section => section.image ? [section.image.src] : [])])) {
    const response = await fetch(new URL(path, base));
    assert.equal(response.status, 200, `Photo ${path}`);
    assert.ok(response.headers.get('content-type')?.startsWith('image/'));
    await response.arrayBuffer();
  }
  const missing = await fetch(new URL('/blog/not-a-real-article', base));
  assert.equal(missing.status, 404);
  console.log('PASS blog listing, bilingual sitemap, photo responses and unknown article 404');
}

main().catch(error => { console.error(error); process.exitCode = 1; });
