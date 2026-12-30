import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { render } from '../.prerender/entry-server.js';
import { pages, pageSeo, SITE_URL, organization } from '../src/seo/pages.js';

const html = await readFile('dist/index.html', 'utf8');
const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const json = JSON.stringify(organization).replaceAll('<', '\\u003c');

for (const path of Object.keys(pages)) {
  const { title, description, url } = pageSeo(path);
  const output = html.replace(/<title>.*?<\/title>/, `<title>${escape(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"/, `<meta name="description" content="${escape(description)}"`)
    .replace(/<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${url}"`)
    .replace(/<meta property="og:title" content="[^"]*"/, `<meta property="og:title" content="${escape(title)}"`)
    .replace(/<meta property="og:description" content="[^"]*"/, `<meta property="og:description" content="${escape(description)}"`)
    .replace(/<meta property="og:url" content="[^"]*"/, `<meta property="og:url" content="${url}"`)
    .replace('</head>', `<script type="application/ld+json" id="academy-jsonld">${json}</script>\n  </head>`)
    .replace('<div id="app"></div>', `<div id="app">${await render(path)}</div>`);
  const file = join('dist', path === '/' ? 'index.html' : path.slice(1) + '.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, output);
  console.log('Prerendered', path);
}

await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(pages).map(path => `  <url><loc>${SITE_URL + path}</loc></url>`).join('\n')}\n</urlset>\n`);
await rm('.prerender', { recursive: true, force: true });
