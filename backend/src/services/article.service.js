import { contentStore } from '../data/contentStore.data.js';

export function getArticleDetail({ type = 'cricket' } = {}) {
  const isAstro = String(type).toLowerCase() === 'astro';
  return isAstro ? contentStore.articles.astro : contentStore.articles.cricket;
}
