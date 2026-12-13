import { useEffect } from 'react';

const SITE_URL = 'https://deshan-wimalasooriya.web.app';
const DEFAULT_DESCRIPTION =
  'Official portfolio of Deshan Wimalasooriya — Computer Engineering undergraduate in Sri Lanka specializing in DevOps, CI/CD pipelines, full-stack React web systems, and Flutter mobile apps.';

function upsertMeta(selector, attributes) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    document.head.appendChild(element);
  }
  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value);
  });
}

function upsertLink(rel, href) {
  let element = document.head.querySelector(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

/**
 * Updates per-route <title>, description, canonical URL, robots directive,
 * and Open Graph / Twitter metadata without external dependencies.
 */
export default function PageSEO({
  title,
  description = DEFAULT_DESCRIPTION,
  path = '/',
  robots = 'index, follow',
}) {
  useEffect(() => {
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    const canonicalUrl = `${SITE_URL}${normalizedPath}`;

    if (title) {
      document.title = title;
      upsertMeta('meta[property="og:title"]', { property: 'og:title', content: title });
      upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: title });
    }

    if (description) {
      upsertMeta('meta[name="description"]', { name: 'description', content: description });
      upsertMeta('meta[property="og:description"]', {
        property: 'og:description',
        content: description,
      });
      upsertMeta('meta[name="twitter:description"]', {
        name: 'twitter:description',
        content: description,
      });
    }

    upsertMeta('meta[name="robots"]', { name: 'robots', content: robots });
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl });
    upsertLink('canonical', canonicalUrl);
  }, [description, path, robots, title]);

  return null;
}
