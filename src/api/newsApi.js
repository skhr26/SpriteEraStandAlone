import { apiGet } from './client';

export const newsApi = {
  // Navigation, Social & Notifications
  getNavigation: (options) => apiGet('/navigation', options),
  getSocialPlatform: (platform, options) =>
    apiGet(`/navigation/social/${encodeURIComponent(platform)}`, options),
  getNotifications: (options) => apiGet('/notifications', options),

  // Home Sections (individual REST endpoints)
  getHomeBundle: (options) => apiGet('/home', options),
  getLeadSection: (options) => apiGet('/home/lead', options),
  getLatestSection: (options) => apiGet('/home/latest', options),
  getViralSection: (options) => apiGet('/home/viral', options),
  getCategoryTrio: (options) => apiGet('/home/category-trio', options),
  getDharmSection: (options) => apiGet('/home/dharm', options),
  getVisheshSection: (options) => apiGet('/home/vishesh', options),
  getEntertainmentSection: (options) => apiGet('/home/entertainment', options),
  getCareerSection: (options) => apiGet('/home/career', options),
  getLifestyleSection: (options) => apiGet('/home/lifestyle', options),
  getTechnologySection: (options) => apiGet('/home/technology', options),
  getAds: (options) => apiGet('/home/ads', options),

  // States
  getStatesOverview: (options) => apiGet('/states', options),
  getStateById: (stateId, options) =>
    apiGet(`/states/${encodeURIComponent(stateId)}`, options),

  // Category Feeds & Articles
  getAurPadhoFeed: (type = 'news', options) =>
    apiGet(`/categories/aur-padho?type=${encodeURIComponent(type)}`, options),
  getArticleDetail: ({ slug = 'live', type = 'cricket' } = {}, options) =>
    apiGet(
      `/articles/${encodeURIComponent(slug || 'live')}?type=${encodeURIComponent(type)}`,
      options
    ),
};

export default newsApi;

