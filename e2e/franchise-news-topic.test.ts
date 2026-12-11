import assert from 'node:assert/strict';
import { isFranchiseNewsText, normalizeNewsTopic } from '../lib/news/topics';
for (const title of ['New franchise agreement', 'FRANCHISING opportunities', 'Françayz şəbəkəsi genişlənir', 'Francayz modeli', 'Франшиза ресторана', 'Развитие франчайзинга', 'Restoran françayzı', 'Franchisee investment']) assert.equal(isFranchiseNewsText(title), true, title);
for (const title of ['A restaurant chain opens a hotel', 'Network growth and investment', 'French cuisine in Baku', 'Restaurant expands its branches', 'enfranchisement debate']) assert.equal(isFranchiseNewsText(title), false, title);
assert.equal(normalizeNewsTopic('franchise'), 'franchise');
for (const input of ['unknown', '', undefined, 'Franchise', ['franchise']]) assert.equal(normalizeNewsTopic(input), 'all');
process.stdout.write('franchise news topic: PASS\n');
