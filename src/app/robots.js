import { siteOrigin } from '../lib/site-url.mjs';
export default function robots() {
  return { rules: [{ userAgent: '*', ...(siteOrigin ? { allow: '/', disallow: '/api/' } : { disallow: '/' }) }], ...(siteOrigin ? { sitemap: `${siteOrigin}/sitemap.xml` } : {}) };
}
