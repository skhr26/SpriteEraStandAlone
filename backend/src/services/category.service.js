import { contentStore } from '../data/contentStore.data.js';

export function getCategoryFeedData({ type = 'news' } = {}) {
  const isAstro = String(type).toLowerCase() === 'astro';
  return isAstro ? contentStore['astro-feed'] : contentStore['aur-padho'];
}
