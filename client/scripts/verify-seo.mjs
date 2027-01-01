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
const maths = await readFile('dist/online-maths-tuition.html', 'utf8');
const science = await readFile('dist/online-science-tuition.html', 'utf8');
const home = await readFile('dist/index.html', 'utf8');
const guide = await readFile('dist/lcm-hcf-word-problems.html', 'utf8');
for (const html of [home, maths]) assert.ok(html.includes('href="/lcm-hcf-word-problems"'), 'Missing resource link');
for (const grade of [6, 7, 8]) {
  assert.ok(maths.includes(`Class ${grade} Maths tuition`));
  assert.ok(science.includes(`Class ${grade} Science tuition`));
}
assert.equal((guide.match(/<details(?:\s|>)/g) || []).length, 5);
assert.ok(guide.includes('href="/book-demo"') && guide.includes('href="/online-maths-tuition"'));
assert.ok(home.includes('google-site-verification'), 'Search Console verification tag missing');
console.log('PASS guide cross-links, grade content, answers and Search Console verification');
console.log('SEO artifacts verified:', paths.length, 'pages');
