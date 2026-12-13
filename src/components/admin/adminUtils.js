export function parseCommaList(text) {
  return String(text ?? '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

export function parseLineList(text) {
  return String(text ?? '')
    .split('\n')
    .map((item) => item.trim())
    .filter(Boolean);
}

export function slugify(text) {
  return String(text ?? '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
