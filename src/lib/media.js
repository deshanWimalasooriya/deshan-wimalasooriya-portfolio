const SINGLE_IMAGE_KEYS = [
  'imageUrl',
  'image',
  'coverImage',
  'thumbnailUrl',
  'photoUrl',
  'bannerUrl',
  'logoUrl',
];

/**
 * Collects all valid, trimmed, deduplicated image URLs from a Firestore or
 * starter item across `images` arrays and common single-image keys.
 */
export function getItemImages(item) {
  if (!item || typeof item !== 'object') return [];

  const urls = [];
  const seen = new Set();

  const pushUrl = (raw) => {
    if (typeof raw !== 'string') return;
    const trimmed = raw.trim();
    if (!trimmed || seen.has(trimmed)) return;
    seen.add(trimmed);
    urls.push(trimmed);
  };

  if (Array.isArray(item.images)) {
    item.images.forEach(pushUrl);
  }

  SINGLE_IMAGE_KEYS.forEach((key) => {
    pushUrl(item[key]);
  });

  return urls;
}

/**
 * Returns the primary cover image URL for an item, or `''` if none exists.
 */
export function getPrimaryImage(item) {
  return getItemImages(item)[0] || '';
}
