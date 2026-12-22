import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const ssrEntryPath = path.join(rootDir, '.ssr-tmp', 'entry-server.js');
const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');

function extractSlugs(relPath) {
  const txt = fs.readFileSync(path.join(rootDir, relPath), 'utf-8');
  return [...txt.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]);
}

const routes = [
  '/',
  '/about',
  '/hvac-solutions',
  '/products',
  '/services',
  '/industries',
  '/projects',
  '/blog',
  '/contact',
  '/request-a-quote',
  '/privacy-policy',
  '/terms-and-conditions',
];

for (const s of extractSlugs('src/data/solutions.js')) routes.push(`/hvac-solutions/${s}`);
for (const s of extractSlugs('src/data/services.js')) routes.push(`/services/${s}`);
for (const s of extractSlugs('src/data/industries.js')) routes.push(`/industries/${s}`);
for (const s of extractSlugs('src/data/projects.js')) routes.push(`/projects/${s}`);
for (const s of extractSlugs('src/data/blog.js')) routes.push(`/blog/${s}`);
for (const s of extractSlugs('src/data/keralaCities.js')) routes.push(`/locations/${s}`);

const prodTxt = fs.readFileSync(path.join(rootDir, 'src/data/products.js'), 'utf-8');
const [catsPart, prodsPart] = prodTxt.split('export const PRODUCTS');
for (const m of catsPart.matchAll(/slug:\s*'([^']+)'/g)) routes.push(`/product-category/${m[1]}`);
for (const m of prodsPart.matchAll(/slug:\s*'([^']+)'/g)) routes.push(`/products/${m[1]}`);

function escapeAttr(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

const { render } = await import(pathToFileURL(ssrEntryPath).href);

function renderRouteToHtml(route) {
  const { html, seo } = render(route);
  const title = escapeAttr(seo.title || 'Keralam Aircon India Private Limited');
  const desc = escapeAttr(seo.description || '');
  const normalizedRoute = route === '/' ? '/' : `${route.replace(/\/+$/, '')}/`;
  const canonical = escapeAttr(seo.canonicalUrl || `https://keralamaircon.com${normalizedRoute}`);
  const ogImg = escapeAttr(seo.ogImage || 'https://keralamaircon.com/assets/hero/vrf-rooftop-engineer-hero.webp');
  const ogType = escapeAttr(seo.type || 'website');
  const robotsTag = seo.noindex ? '<meta name="robots" content="noindex, follow" />' : '';
  const jsonLdScript = seo.jsonLd
    ? `<script id="keralam-jsonld" type="application/ld+json">${JSON.stringify(seo.jsonLd)}</script>`
    : '';

  const headTags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${desc}" />`,
    robotsTag,
    `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:type" content="${ogType}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${desc}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${ogImg}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${desc}" />`,
    `<meta name="twitter:image" content="${ogImg}" />`,
    jsonLdScript,
  ]
    .filter(Boolean)
    .join('\n    ');

  return template
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace(/<meta name="description"[^>]*>/, '')
    .replace('</head>', `    ${headTags}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
}

let renderedCount = 0;
for (const route of routes) {
  const pageHtml = renderRouteToHtml(route);
  const outFile =
    route === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, route.replace(/^\//, ''), 'index.html');

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, pageHtml, 'utf-8');
  renderedCount++;
}

// Prerender 404.html with noindex for Apache ErrorDocument 404
fs.writeFileSync(path.join(distDir, '404.html'), renderRouteToHtml('/404-not-found'), 'utf-8');

// Update sitemap.xml with trailing-slash canonical URLs & today's lastmod date
const today = new Date().toISOString().slice(0, 10);
const sitemapXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...routes.map((u) => {
    const locPath = u === '/' ? '/' : `${u.replace(/\/+$/, '')}/`;
    return `  <url><loc>https://keralamaircon.com${locPath}</loc><lastmod>${today}</lastmod></url>`;
  }),
  '</urlset>',
].join('\n');
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
fs.writeFileSync(path.join(rootDir, 'public/sitemap.xml'), sitemapXml, 'utf-8');

// Clean up temporary SSR build folder
fs.rmSync(path.join(rootDir, '.ssr-tmp'), { recursive: true, force: true });

console.log(`Prerendered ${renderedCount} static HTML pages + 404.html and updated sitemap.xml (${today})`);
