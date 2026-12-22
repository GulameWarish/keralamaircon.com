import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { COMPANY_CONFIG } from '@/config/company';

function upsertMeta(attrName, attrValue, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  if (!href) return;
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function normalizeTrailingSlash(path) {
  if (!path || path === '/') return '/';
  return path.endsWith('/') ? path : `${path}/`;
}

function clampMetaText(text, maxLen) {
  if (!text || text.length <= maxLen) return text;
  const trimmed = text.slice(0, maxLen - 1);
  const lastSpace = trimmed.lastIndexOf(' ');
  const cut = lastSpace > Math.floor(maxLen * 0.6) ? trimmed.slice(0, lastSpace) : trimmed;
  return `${cut.replace(/[.,;:\-\s]+$/, '')}.`;
}

export default function SeoHead({
  title,
  description,
  image = '/assets/hero/vrf-rooftop-engineer-hero.webp',
  type = 'website',
  schema = null,
  breadcrumbs = null,
  noindex = false,
}) {
  const { pathname } = useLocation();
  const safeTitle = title && title.length > 52 ? clampMetaText(title, 52).replace(/\.$/, '') : title;
  const fullTitle = safeTitle
    ? `${safeTitle} | ${COMPANY_CONFIG.shortName}`
    : `${COMPANY_CONFIG.name} | ${COMPANY_CONFIG.positioning}`;
  const safeDescription = clampMetaText(description || COMPANY_CONFIG.positioning, 158);
  const normalizedPath = normalizeTrailingSlash(pathname);
  const canonicalUrl = `${COMPANY_CONFIG.domain}${normalizedPath}`;
  const ogImage = image.startsWith('http') ? image : `${COMPANY_CONFIG.domain}${image}`;

  const graph = [
    {
      '@type': 'WebSite',
      name: COMPANY_CONFIG.name,
      url: `${COMPANY_CONFIG.domain}/`,
    },
    {
      '@type': 'WebPage',
      name: fullTitle,
      url: canonicalUrl,
      description: safeDescription,
    },
    {
      '@type': 'Organization',
      name: COMPANY_CONFIG.name,
      url: `${COMPANY_CONFIG.domain}/`,
      logo: `${COMPANY_CONFIG.domain}${COMPANY_CONFIG.logo.src}`,
      description: COMPANY_CONFIG.positioning,
      telephone: COMPANY_CONFIG.contact.phoneDisplay,
      email: COMPANY_CONFIG.contact.email,
    },
  ];

  if (breadcrumbs && breadcrumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((b, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: b.label,
        item: `${COMPANY_CONFIG.domain}${normalizeTrailingSlash(b.path)}`,
      })),
    });
  }

  if (schema) {
    if (Array.isArray(schema)) {
      graph.push(...schema);
    } else {
      graph.push(schema);
    }
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': graph,
  };

  if (typeof window === 'undefined' && globalThis.__SSR_SEO__) {
    globalThis.__SSR_SEO__ = {
      title: fullTitle,
      description: safeDescription,
      canonicalUrl,
      ogImage,
      type,
      noindex,
      jsonLd,
    };
  }

  useEffect(() => {
    document.title = fullTitle;
    upsertMeta('name', 'description', safeDescription);
    if (noindex) {
      upsertMeta('name', 'robots', 'noindex, follow');
    } else {
      const robotsEl = document.head.querySelector('meta[name="robots"]');
      if (robotsEl) robotsEl.remove();
    }
    upsertLink('canonical', canonicalUrl);

    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', safeDescription);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', ogImage);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', safeDescription);
    upsertMeta('name', 'twitter:image', ogImage);

    const existingLd = document.getElementById('keralam-jsonld');
    if (existingLd) existingLd.remove();

    const script = document.createElement('script');
    script.id = 'keralam-jsonld';
    script.type = 'application/ld+json';
    script.text = JSON.stringify(jsonLd);
    document.head.appendChild(script);
  }, [fullTitle, safeDescription, canonicalUrl, ogImage, type, schema, breadcrumbs, noindex]);

  return null;
}
