import assert from 'node:assert/strict';
import { isListingPhoto } from '../lib/listings/listing-photos';

const image = (url: string) => ({ id: url, url, alt: 'Test image' });
const legacy = '/images/listings/placeholder-1.svg';
for (const url of [
  legacy, '/images/listings/placeholder-6.svg?version=2',
  'https://example.org/images/listings/PLACEHOLDER-3.SVG#preview',
  '', '   ', '//example.org/photo.jpg', 'javascript:void(0)',
]) {
  assert.equal(isListingPhoto(image(url)), false, url);
}

const local = image('/uploads/listings/restaurant.webp');
const remote = image('https://res.cloudinary.com/example/image/upload/kitchen.jpg');
const gallery = [image(legacy), local, image(' '), remote];
assert.equal(gallery.find(isListingPhoto), local);
assert.deepEqual(gallery.filter(isListingPhoto), [local, remote]);
assert.deepEqual([image(legacy)].filter(isListingPhoto), []);
process.stdout.write('Listing photo selection passed\n');
