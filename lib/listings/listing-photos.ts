import type { ListingImage } from '@/lib/data/mockListings';

// Older records can contain a branded sample SVG in place of an uploaded photo.
export function isListingPhoto(image: ListingImage): boolean {
  const src = image?.url?.trim();
  return Boolean(src && /^(?:\/(?!\/)|https:\/\/)/i.test(src)
    && !/\/images\/listings\/placeholder-\d+\.svg(?:[?#]|$)/i.test(src));
}
