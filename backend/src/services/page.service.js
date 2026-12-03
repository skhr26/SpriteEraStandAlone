import { contentStore } from '../data/contentStore.data.js';
import { ApiError } from '../utils/ApiError.js';

const ASTRO_SLUGS = new Set([
  'astro',
  'aaj-ka-rashifal',
  'daily-horoscope',
  'saptahik-rashifal',
  'weekly-horoscope',
  'panchang',
  'ank-jyotish',
  'numerology',
  'rashifal',
]);

function isAstroIdentifier(value = '') {
  const normalized = String(value).toLowerCase().trim();
  if (!normalized) return false;
  if (ASTRO_SLUGS.has(normalized)) return true;
  return (
    normalized.includes('astro') ||
    normalized.includes('rashifal') ||
    normalized.includes('panchang') ||
    normalized.includes('jyotish') ||
    normalized.includes('numerology')
  );
}

/**
 * Shared site layout payload (Header, Breaking Ticker, Footer, Notifications)
 */
export function getLayoutData() {
  return {
    ...contentStore.navigation,
    socialLinks: contentStore.social,
    notifications: contentStore.notifications,
    leaderboardAd: contentStore.ads.leaderboard,
  };
}

/**
 * Complete Home Page payload in a single API call
 * (Leaves Video, Web Stories, and Photo to remain local on frontend)
 */
export function getHomePageData() {
  return {
    lead: contentStore.lead,
    latest: contentStore.latest,
    viral: contentStore.viral,
    categoryTrio: contentStore['category-trio'],
    states: contentStore.states,
    dharm: contentStore.dharm,
    vishesh: contentStore.vishesh,
    entertainment: contentStore.entertainment,
    career: contentStore.career,
    lifestyle: contentStore.lifestyle,
    technology: contentStore.technology,
    ads: contentStore.ads,
  };
}

/**
 * Complete Category / Aur Padho / State Listing Page payload in a single API call
 */
export function getCategoryPageData({ type, slug, stateId } = {}) {
  const useAstro =
    String(type || '').toLowerCase().trim() === 'astro' || isAstroIdentifier(slug);

  const feed = useAstro ? contentStore['astro-feed'] : contentStore['aur-padho'];

  if (stateId) {
    const normalizedState = String(stateId).toLowerCase().trim();
    const stateData = contentStore.states.stateNewsData[normalizedState];
    if (!stateData) {
      throw new ApiError(404, `State '${stateId}' not found`);
    }
    return {
      ...feed,
      state: stateData,
    };
  }

  return feed;
}

/**
 * Complete Article Detail Page payload in a single API call
 */
export function getArticlePageData({ type, slug } = {}) {
  const useAstro =
    String(type || '').toLowerCase().trim() === 'astro' || isAstroIdentifier(slug);

  return useAstro ? contentStore.articles.astro : contentStore.articles.cricket;
}

/**
 * Social Redirect Page payload
 */
export function getSocialPageData(platformId) {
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
