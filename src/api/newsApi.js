import { apiGet } from './client';

export const newsApi = {
  // Page-Wise Endpoints (One API call per page)
  getLayoutPage: (options) => apiGet('/pages/layout', options),
  getHomePage: (options) => apiGet('/pages/home', options),
  getCategoryPage: ({ slug, type = 'news', stateId } = {}, options) => {
    const params = new URLSearchParams();
    if (type) params.set('type', type);
    if (stateId) params.set('stateId', stateId);
    const qs = params.toString();
    const path = slug
      ? `/pages/category/${encodeURIComponent(slug)}${qs ? `?${qs}` : ''}`
      : `/pages/category${qs ? `?${qs}` : ''}`;
    return apiGet(path, options);
  },
  getArticlePage: ({ slug = 'live', type = 'cricket' } = {}, options) => {
    const params = new URLSearchParams();
    if (type) params.set('type', type);
    const qs = params.toString();
    const path = slug
      ? `/pages/article/${encodeURIComponent(slug)}${qs ? `?${qs}` : ''}`
      : `/pages/article${qs ? `?${qs}` : ''}`;
    return apiGet(path, options);
  },
  getSocialPage: (platform, options) =>
    apiGet(`/pages/social/${encodeURIComponent(platform)}`, options),

  // Selective Content API
  getContentCategory: (category, options) =>
    apiGet(`/content/${encodeURIComponent(category)}`, options),
};

export default newsApi;
