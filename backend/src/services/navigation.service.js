import { contentStore } from '../data/contentStore.data.js';
import { ApiError } from '../utils/ApiError.js';

export function getAllNavigationData() {
  return {
    ...contentStore.navigation,
    socialLinks: contentStore.social,
  };
}

export function getSocialPlatformById(platformId) {
  if (!platformId) {
    throw new ApiError(400, 'Social platform identifier is required');
  }
  const clean = String(platformId).toLowerCase().trim();
  const match = contentStore.social.find(
    (s) =>
      s.id === clean ||
      s.key === clean ||
      s.name.toLowerCase() === clean ||
      (clean === 'twitter' && s.id === 'x') ||
      (clean === 'gnews' && s.id === 'googlenews')
  );

  if (!match) {
    throw new ApiError(404, `Social platform '${platformId}' not found`);
  }

  return match;
}
