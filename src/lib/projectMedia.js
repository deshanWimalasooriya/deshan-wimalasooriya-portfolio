import { getItemImages } from './media';

/**
 * Resolves an ordered array of non-empty project image URLs with full
 * backward compatibility for single-image records.
 */
export function getProjectImages(project) {
  return getItemImages(project);
}
