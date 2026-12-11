import { test, expect } from '@playwright/test';
import { buildListingStatusEmail } from '../lib/listings/status-notification';

test('status email links to owner listing and escapes seller data and actual rejection reason', () => {
  const row = { trackingCode: '<tracking>', title: '<img src=x>', name: '<script>bad</script>', rejectedReason: 'Müqavilə <b>çatışmır</b>' };
  const rejected = buildListingStatusEmail(41, 'rejected', row);
  expect(rejected.html).toContain('Müqavilə &lt;b&gt;çatışmır&lt;/b&gt;');
  expect(rejected.html).toContain('/b2b-panel/ilanlarim/41');
  expect(rejected.html).not.toContain('<script>bad</script>');
  expect(rejected.html).not.toContain('<tracking>');
  const approved = buildListingStatusEmail(41, 'showcase_ready', row);
  expect(approved.html).toContain('&lt;img src=x&gt;');
  expect(approved.html).not.toContain('Müqavilə');
});
