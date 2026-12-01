import {
  navCategories,
  moreMenuItems,
  breakingNewsTicker,
  trendingTags,
  footerNavSections,
  footerLegalLinks,
} from '../data/navigation.data.js';
import { socialMediaLinks } from '../data/social.data.js';
import { ApiError } from '../utils/ApiError.js';

export function getAllNavigationData() {
  return {
    navCategories,
    moreMenuItems,
    breakingNewsTicker,
    trendingTags,
    footerNavSections,
    footerLegalLinks,
    socialLinks: socialMediaLinks,
  };
}

export function getSocialPlatformById(platformId) {
  if (!platformId) {
    throw new ApiError(400, 'Social platform identifier is required');
  }
  const clean = String(platformId).toLowerCase().trim();
  const match = socialMediaLinks.find(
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
