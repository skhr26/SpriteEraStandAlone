const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api/v1';

async function request(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    let errorMessage = `API error (${response.status})`;
    try {
      const errBody = await response.json();
      if (errBody?.message) errorMessage = errBody.message;
    } catch {
      // Ignore JSON parse failures on error responses
    }
    throw new Error(errorMessage);
  }

  const payload = await response.json();
  return payload?.data ?? payload;
}

export const api = {
  // Unified category-based endpoints (e.g., categories = ['dharm', 'career'])
  getAvailableCategories: (signal) => request('/content/categories', { signal }),
  getContentByCategories: (categories = [], signal) => {
    const query = Array.isArray(categories) ? categories.join(',') : categories;
    return request(`/content?categories=${encodeURIComponent(query)}`, { signal });
  },
  getContentByCategory: (category, signal) =>
    request(`/content/${encodeURIComponent(category)}`, { signal }),

  // Domain-specific endpoints
  getNavigation: (signal) => request('/navigation', { signal }),
  getSocialPlatform: (platform, signal) =>
    request(`/navigation/social/${encodeURIComponent(platform)}`, { signal }),
  getNotifications: (signal) => request('/notifications', { signal }),
  getLeadSection: (signal) => request('/home/lead', { signal }),
  getLatestNews: (signal) => request('/home/latest', { signal }),
  getViralNews: (signal) => request('/home/viral', { signal }),
  getCategoryTrio: (signal) => request('/home/category-trio', { signal }),
  getDharmNews: (signal) => request('/home/dharm', { signal }),
  getVisheshNews: (signal) => request('/home/vishesh', { signal }),
  getEntertainmentNews: (signal) => request('/home/entertainment', { signal }),
  getCareerNews: (signal) => request('/home/career', { signal }),
  getLifestyleNews: (signal) => request('/home/lifestyle', { signal }),
  getTechnologyNews: (signal) => request('/home/technology', { signal }),
  getAds: (signal) => request('/home/ads', { signal }),
  getStatesOverview: (signal) => request('/states', { signal }),
  getStateNewsById: (stateId, signal) =>
    request(`/content/states?stateId=${encodeURIComponent(stateId)}`, { signal }),
  getAurPadhoFeed: (type = 'news', signal) =>
    request(`/categories/aur-padho?type=${encodeURIComponent(type)}`, { signal }),
  getArticleDetail: (type = 'cricket', slug = '', signal) => {
    const path = slug ? `/articles/${encodeURIComponent(slug)}` : '/articles';
    return request(`${path}?type=${encodeURIComponent(type)}`, { signal });
  },
};

export default api;
