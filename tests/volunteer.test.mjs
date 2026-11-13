import test from 'node:test';
import assert from 'node:assert/strict';
import { volunteerDraft } from '../src/lib/contact.mjs';
test('volunteer draft preserves Hindi and encodes user input into a fixed recipient URL', () => {
  const url = new URL(volunteerDraft({ name: 'सीता & राम', city: 'बहराइच', interest: 'Donation Collection' }));
  assert.equal(url.origin + url.pathname, 'https://wa.me/918052195204');
  assert.equal([...url.searchParams.keys()].join(','), 'text');
  assert.ok(url.searchParams.get('text').includes('सीता & राम'));
});
test('volunteer draft rejects blank, oversized, multiline and unknown interests', () => {
  const valid = { name: 'Test User', city: 'Bahraich', interest: 'Sorting & Packing' };
  for (const invalid of [{ name: ' ' }, { name: 'a'.repeat(81) }, { city: 'x\nnew message' }, { interest: 'unknown' }]) assert.throws(() => volunteerDraft({ ...valid, ...invalid }));
});
