import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { getAllStatesOverview, getStateNewsById } from '../services/state.service.js';

export const getStates = asyncHandler(async (_req, res) => {
  const data = getAllStatesOverview();
  res.status(200).json(new ApiResponse(200, data, 'States overview fetched successfully'));
});

export const getStateNews = asyncHandler(async (req, res) => {
  const data = getStateNewsById(req.params.stateId);
  res.status(200).json(new ApiResponse(200, data, 'State news fetched successfully'));
});
