# Publishing blog articles

The blog lives at `/blog`; articles use `/blog/your-article-slug`. Posts are stored as individual JSON files in `content/blog/`. No database, CMS account or additional package is required. The initial guide is provided in all five site languages.

## Add an article

1. Copy `docs/blog-post.template.json` to `content/blog/your-article-slug.json`.
2. Set `slug` to match the filename, using lowercase letters, numbers and hyphens. Keep the slug unchanged after release so existing links continue to work.
3. Keep `status` as `draft` while writing. Drafts are excluded from the listing, article routes and sitemap. There is no public draft-preview URL.
4. Fill in `publishedAt` as `YYYY-MM-DD`, `author` and `category`. Use the intended publication date. Publication is controlled by `status` and a deployment, not a timer; future dates do not schedule publication.
5. Add an image under `public/images/` (or reuse a suitable existing one). Set `image` to its `/images/...` path. Use a landscape WebP, PNG or JPEG and describe the actual picture in `imageAlt`.
6. Fill in `content.en`: `title`, `description`, `imageAlt` and `sections`. Each section has a `heading` and a `paragraphs` array. The optional `items` array creates a bullet list. Add or remove sections as needed. Plain text is rendered safely; HTML and Markdown are not interpreted.
7. Optionally add complete `el`, `ru`, `he` or `ar` copies alongside `en`, with the same fields. Missing article translations display the English copy with a notice and the correct content language/direction. The navigation and blog controls remain in the visitor's selected language.
8. When ready to review, set `status` to `published` on your feature branch. Run the checks below and open a pull request targeting `main`. Inspect the automatic Vercel Preview, including the article and mobile navigation.
9. Release only after Max explicitly approves the preview. Merging into `main` triggers the existing Production deployment. New content requires a fresh build/deployment; editing JSON does not update the live site by itself.

## Categories

- Water Filters in Cyprus
- Reverse Osmosis
- Drinking Water Quality
- Limescale and Hard Water
- Filter Maintenance
- Professional Water Filtration

Categories are defined in `lib/blog-types.ts` and translated in `lib/translations.json`. The topic selector appears when published posts span more than one category. Posts are ordered by publication date, newest first.

## Check before review

Use Node.js 22.x, then run:

```sh
npm ci
npm run check:blog
npm run check:translations
npm run check:catalogue
npm run build
```

The blog check validates all JSON posts (including drafts), required fields, dates, local images, sorting, draft exclusion and sitemap coverage. The build catches content errors too.

The article title and description feed the listing, canonical metadata, Open Graph/Twitter sharing and BlogPosting structured data. Canonical and sharing metadata use the English article at `https://www.filterwatercy.com/blog/<slug>`. Language selection follows the existing site's `?lang=` and saved preference model; language variants are not separate indexable routes. The language switcher intentionally preserves the article's server-generated SEO metadata.

For an update, edit the existing post and add `updatedAt` in `YYYY-MM-DD` format on or after `publishedAt`. This also updates the sitemap's last-modified date. To withdraw a post, set it back to `draft` and rebuild; its URL will return 404 after release.
