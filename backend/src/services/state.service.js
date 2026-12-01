import { statesList, stateNewsData } from '../data/stateNews.data.js';
import { ApiError } from '../utils/ApiError.js';

export function getAllStatesOverview() {
  return {
    statesList,
    defaultState: 'maharashtra',
    stateNewsData,
  };
}

export function getStateNewsById(stateId) {
  const normalized = String(stateId || '').toLowerCase().trim();
  const stateContent = stateNewsData[normalized];

  if (!stateContent) {
    throw new ApiError(404, `State '${stateId}' not found`);
  }

  return stateContent;
}
