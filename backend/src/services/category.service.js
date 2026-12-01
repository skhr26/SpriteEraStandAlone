import {
  aurPadhoLeadFeatured,
  aurPadhoLeadCol1List,
  aurPadhoLeadCol2List,
  aurPadhoLeadCol3List,
  aurPadhoGridArticles,
  astroLeadFeatured,
  astroLeadCol1List,
  astroLeadCol2List,
  astroLeadCol3List,
  astroGridArticles,
} from '../data/aurPadho.data.js';

export function getCategoryFeedData({ type = 'news' } = {}) {
  const isAstro = String(type).toLowerCase() === 'astro';

  if (isAstro) {
    return {
      feedType: 'astro',
      leadFeatured: astroLeadFeatured,
      leadCol1List: astroLeadCol1List,
      leadCol2List: astroLeadCol2List,
      leadCol3List: astroLeadCol3List,
      gridArticles: astroGridArticles,
    };
  }

  return {
    feedType: 'news',
    leadFeatured: aurPadhoLeadFeatured,
    leadCol1List: aurPadhoLeadCol1List,
    leadCol2List: aurPadhoLeadCol2List,
    leadCol3List: aurPadhoLeadCol3List,
    gridArticles: aurPadhoGridArticles,
  };
}
