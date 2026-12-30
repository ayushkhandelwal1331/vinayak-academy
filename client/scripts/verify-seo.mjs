import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { pages, SITE_URL } from '../src/seo/pages.js';

const sitemap = await readFile('dist/sitemap.xml', 'utf8');
const robots = await readFile('dist/robots.txt', 'utf8');
assert.ok(robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`));
const paths = Object.keys(pages);
assert.equal((sitemap.match(/<loc>/g) || []).length, paths.length);
const titles = new Set();
const descriptions = new Set();

for (const path of paths) {
  const html = await readFile('dist/' + (path === '/' ? 'index.html' : path.slice(1) + '.html'), 'utf8');
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const desc = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert.ok(title && desc, 'Metadata missing for ' + path);
  assert.ok(!titles.has(title) && !descriptions.has(desc), 'Metadata duplicated for ' + path);
  titles.add(title);
  descriptions.add(desc);
  assert.ok(html.includes(`rel="canonical" href="${SITE_URL + path}"`));
  assert.ok(sitemap.includes(`<loc>${SITE_URL + path}</loc>`));
  assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, 'Expected one H1 for ' + path);
  assert.ok(html.includes('<div id="app"><div'), 'Page content not prerendered for ' + path);
  const schema = JSON.parse(html.match(/id="academy-jsonld">([^<]+)<\/script>/)[1]);
  assert.equal(schema.name, 'Vinayak Academy');
  assert.ok(!schema.aggregateRating && !schema.review);
  console.log('PASS', path);
}
console.log('SEO artifacts verified:', paths.length, 'pages');
