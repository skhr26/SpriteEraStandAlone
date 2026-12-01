import {
  heroLeadStory,
  col1CompactStories,
  col2Stories,
  col3Stories,
  latestStories,
  viralStories,
  categoryTrioData,
  dharmData,
  visheshData,
  entertainmentData,
  careerData,
  lifestyleData,
  technologyData,
  adsData,
} from '../data/sections.data.js';

export function getLeadSectionData() {
  return {
    heroLeadStory,
    col1CompactStories,
    col2Stories,
    col3Stories,
  };
}

export function getLatestNewsData() {
  return latestStories;
}

export function getViralNewsData() {
  return viralStories;
}

export function getCategoryTrioData() {
  return categoryTrioData;
}

export function getDharmSectionData() {
  return dharmData;
}

export function getVisheshSectionData() {
  return visheshData;
}

export function getEntertainmentSectionData() {
  return entertainmentData;
}

export function getCareerSectionData() {
  return careerData;
}

export function getLifestyleSectionData() {
  return lifestyleData;
}

export function getTechnologySectionData() {
  return technologyData;
}

export function getAdsData() {
  return adsData;
}

export function getHomeFeedBundle() {
  return {
    lead: getLeadSectionData(),
    latest: latestStories,
    viral: viralStories,
    categoryTrio: categoryTrioData,
    dharm: dharmData,
    vishesh: visheshData,
    entertainment: entertainmentData,
    career: careerData,
    lifestyle: lifestyleData,
    technology: technologyData,
    ads: adsData,
  };
}
