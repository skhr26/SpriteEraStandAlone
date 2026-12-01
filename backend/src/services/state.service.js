import { contentStore } from '../data/contentStore.data.js';
import { ApiError } from '../utils/ApiError.js';

export function getAllStatesOverview() {
  return contentStore.states;
}

export function getStateNewsById(stateId) {
  const normalized = String(stateId || '').toLowerCase().trim();
  const stateContent = contentStore.states.stateNewsData[normalized];

  if (!stateContent) {
    throw new ApiError(404, `State '${stateId}' not found`);
  }

  return stateContent;
}
