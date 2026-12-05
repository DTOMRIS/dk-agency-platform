import assert from 'node:assert/strict';
import { applyClusters, parseClusters } from '../lib/news/event-clusters';
import type { Signal } from '../lib/news/story-policy';

// TASK-0571: same event in other words / languages → one group before drafting (La Quzu fire, 05.12.2026).
const at = (day: number) => new Date(Date.UTC(2026, 11, day, 8));
const s = (id: number, title: string, day = 3): Signal => ({
  id, title, summary: null, externalUrl: `https://x.az/${id}`, publishedAt: at(day), status: 'fetched',
  origin: 'rss', contentAz: null, relevanceScore: 18,
});
const groups = [
  [s(5565, 'Bakıda "La Quzu" restoranında yanğın: bir ölü')],
  [s(5567, 'Bakıda restoranda yanğın: bir nəfər ölüb')],
  [s(5587, 'Ночной пожар в бакинском ресторане: погиб 65-летний сторож')],
  [s(5785, 'Azərbaycan turizm imkanları Özbəkistanın dörd şəhərində təqdim olunub')],
  [s(5796, 'Azerbaijan showcases its tourism potential at seminars in Uzbekistan')],
  [s(5800, 'Lənkəranda yeni otel açılıb')],
  [s(4000, 'Bakıda restoranda yanğın', 1)], // not in any cluster → stays alone
];
const known = new Set(groups.map((g) => g[0].id));

const parsed = parseClusters({
  clusters: [
    { event: 'Bakıda La Quzu restoranında yanğın', ids: [5567, 5565, 5587, 999] },
    { event: 'Özbəkistanda turizm seminarları', ids: [5796, 5785] },
    { event: 'x', ids: [5800, 5785] }, // no concrete event text → ignored
    { event: 'Lənkəran oteli və La Quzu', ids: [5800, 5565] }, // 5565 already used → only 1 id → ignored
    'junk',
  ],
}, known);
assert.equal(parsed.length, 2, 'invalid clusters dropped');
assert.deepEqual(parsed[0].ids, [5567, 5565, 5587], 'unknown id 999 dropped');

const applied = applyClusters(groups, parsed);
assert.equal(applied.merged, 3);
assert.equal(applied.groups.length, 4);
assert.deepEqual(applied.groups[0].map((x) => x.id), [5565, 5567, 5587], 'earliest group in run order keeps the lead');
assert.deepEqual(applied.groups[1].map((x) => x.id), [5785, 5796]);

// Reports more than 3 days apart are never merged, whatever the model says.
const far = applyClusters([[s(1, 'A', 1)], [s(2, 'B', 9)]], [{ ids: [1, 2], event: 'eyni hadisə A/B' }]);
assert.equal(far.merged, 0);
assert.equal(far.groups.length, 2);

assert.deepEqual(parseClusters({}, known), [], 'missing field → no clusters (fail-open)');
console.log('news-event-clusters: OK (parse guards, merge order, 3-day gap)');
