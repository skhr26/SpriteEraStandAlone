import { CONTENT_CATEGORIES, contentStore } from '../data/contentStore.data.js';
import { ApiError } from '../utils/ApiError.js';

const CATEGORY_ALIASES = {
  categorytrio: 'category-trio',
  aurpadho: 'aur-padho',
  astrofeed: 'astro-feed',
};

function resolveCategoryKey(rawKey) {
  const normalized = String(rawKey || '').trim().toLowerCase();
  const mapped = CATEGORY_ALIASES[normalized.replace(/[-_]/g, '')] || normalized;
  if (!CONTENT_CATEGORIES.includes(mapped)) {
    throw new ApiError(
      400,
      `Invalid category '${rawKey}'. Valid categories are: ${CONTENT_CATEGORIES.join(', ')}`
    );
  }
  return mapped;
}

export function getAvailableCategories() {
  return CONTENT_CATEGORIES;
}

export function getContentByCategories(categoriesInput) {
  if (!categoriesInput || (Array.isArray(categoriesInput) && categoriesInput.length === 0)) {
    return {
      categories: CONTENT_CATEGORIES,
      items: contentStore,
    };
  }

  const rawList = Array.isArray(categoriesInput)
    ? categoriesInput
    : String(categoriesInput).split(',');

  const requestedKeys = [...new Set(rawList.map((item) => item.trim()).filter(Boolean))];
  if (requestedKeys.length === 0) {
    return {
      categories: CONTENT_CATEGORIES,
      items: contentStore,
    };
  }

  const resolvedKeys = requestedKeys.map(resolveCategoryKey);
  const result = {};

  for (const key of resolvedKeys) {
    result[key] = contentStore[key];
  }

  return result;
}

export function getContentByCategory(categoryKey, query = {}) {
  const key = resolveCategoryKey(categoryKey);

  if (key === 'states' && query.stateId) {
    const stateId = String(query.stateId).toLowerCase().trim();
    const stateContent = contentStore.states.stateNewsData[stateId];
    if (!stateContent) {
      throw new ApiError(404, `State '${query.stateId}' not found`);
    }
    return stateContent;
  }

  if (key === 'articles' && query.type) {
    const type = String(query.type).toLowerCase().trim() === 'astro' ? 'astro' : 'cricket';
    return contentStore.articles[type];
  }

  if (key === 'aur-padho' && String(query.type || '').toLowerCase() === 'astro') {
    return contentStore['astro-feed'];
  }

  return contentStore[key];
}
