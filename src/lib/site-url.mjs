// Set at build time to this campaign's origin, not the main NGO site's URL.
const value = (process.env.NEXT_PUBLIC_SITE_URL || process.env.APP_ORIGIN)?.trim();
let origin;
if (value) {
  const url = new URL(value);
  if (!['https:', 'http:'].includes(url.protocol) || url.origin !== value) throw new Error('NEXT_PUBLIC_SITE_URL / APP_ORIGIN must be an exact http(s) origin without a trailing slash or path.');
  origin = url.origin;
}
export const siteOrigin = origin;
