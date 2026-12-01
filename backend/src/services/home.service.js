import { contentStore } from '../data/contentStore.data.js';

export function getLeadSectionData() {
  return contentStore.lead;
}

export function getLatestNewsData() {
  return contentStore.latest;
}

export function getViralNewsData() {
  return contentStore.viral;
}

export function getCategoryTrioData() {
  return contentStore['category-trio'];
}

export function getDharmSectionData() {
  return contentStore.dharm;
}

export function getVisheshSectionData() {
  return contentStore.vishesh;
}

export function getEntertainmentSectionData() {
  return contentStore.entertainment;
}

export function getCareerSectionData() {
  return contentStore.career;
}

export function getLifestyleSectionData() {
  return contentStore.lifestyle;
}

export function getTechnologySectionData() {
  return contentStore.technology;
}

export function getAdsData() {
  return contentStore.ads;
}

export function getHomeFeedBundle() {
  return {
    lead: contentStore.lead,
    latest: contentStore.latest,
    viral: contentStore.viral,
    categoryTrio: contentStore['category-trio'],
    dharm: contentStore.dharm,
    vishesh: contentStore.vishesh,
    entertainment: contentStore.entertainment,
    career: contentStore.career,
    lifestyle: contentStore.lifestyle,
    technology: contentStore.technology,
    ads: contentStore.ads,
  };
}
