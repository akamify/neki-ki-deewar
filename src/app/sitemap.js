import { siteOrigin } from '../lib/site-url.mjs';
export default function sitemap() { return siteOrigin ? [{ url: siteOrigin, changeFrequency: 'monthly', priority: 1 }] : []; }
