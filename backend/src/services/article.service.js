import {
  cricketArticleData,
  relatedArticles,
  astroArticleData,
  astroRelatedArticles,
} from '../data/articles.data.js';

export function getArticleDetail({ type = 'cricket' } = {}) {
  const isAstro = String(type).toLowerCase() === 'astro';

  if (isAstro) {
    return {
      articleType: 'astro',
      article: astroArticleData,
      relatedArticles: astroRelatedArticles,
    };
  }

  return {
    articleType: 'cricket',
    article: cricketArticleData,
    relatedArticles,
  };
}
