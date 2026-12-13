/**
 * Resolves an ordered array of non-empty project image URLs with full
 * backward compatibility for single-image `imageUrl` / `coverImage` records.
 */
export function getProjectImages(project) {
  if (!project || typeof project !== 'object') return [];

  if (Array.isArray(project.images) && project.images.length > 0) {
    const cleaned = project.images
      .filter((url) => typeof url === 'string' && url.trim().length > 0)
      .map((url) => url.trim());
    if (cleaned.length > 0) {
      return cleaned;
    }
  }

  const single =
    project.imageUrl || project.image || project.coverImage || '';
  if (typeof single === 'string' && single.trim().length > 0) {
    return [single.trim()];
  }

  return [];
}
