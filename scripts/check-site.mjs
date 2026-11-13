import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

assert.ok(existsSync('.next/server/app/index.html'), 'Run npm run build first.');
const html = readFileSync('.next/server/app/index.html', 'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '');
assert.equal((html.match(/<h1\b/g) || []).length, 1, 'Exactly one hero heading must render.');
assert.ok(html.includes('lang="hi"'), 'The document must retain Hindi language metadata.');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
assert.equal(new Set(ids).size, ids.length, 'Rendered IDs must be unique.');
for (const id of ['home', 'about', 'credibility', 'mission', 'how', 'items', 'donate', 'contribute-form', 'gallery', 'volunteer', 'faq', 'volForm']) {
  assert.ok(ids.includes(id), `Missing campaign section/control: ${id}`);
}
for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(id), `Broken anchor: #${id}`);
for (const [, asset] of html.matchAll(/src="(\/assets\/[^"?]+)"/g)) assert.ok(existsSync(`public${asset}`), `Missing asset: ${asset}`);
assert.ok(html.includes('Donate securely with Razorpay'), 'Razorpay donation checkout must render.');
assert.ok(!html.includes('&lt;&lt;&lt;&lt;&lt;&lt;&lt;'), 'Merge markers must not reach the page.');

// Check the actual local secret without logging it, including on failure.
const secrets = new Set([
  process.env.RAZORPAY_KEY_SECRET,
  ...['.env', '.env.local', '.env.production', '.env.production.local']
    .filter(existsSync)
    .map(path => readFileSync(path, 'utf8').match(/^RAZORPAY_KEY_SECRET=(.+)$/m)?.[1].trim()),
].filter(Boolean));
if (secrets.size) {
  const publicFiles = ['.next/server/app/index.html', '.next/server/app/index.rsc'];
  function collect(directory) {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      const path = join(directory, entry.name);
      if (entry.isDirectory()) collect(path);
      else publicFiles.push(path);
    }
  }
  collect('.next/static');
  collect('public');
  for (const path of publicFiles) {
    const contents = readFileSync(path);
    for (const secret of secrets) {
      assert.ok(!contents.includes(Buffer.from(secret)), 'Server secret must not appear in public output.');
    }
  }
}
console.log('Passed: rendered sections, unique IDs, anchor targets, images, Hindi metadata, Razorpay checkout and public-output secret check.');
