import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { getAllNavigationData, getSocialPlatformById } from '../services/navigation.service.js';

export const getNavigation = asyncHandler(async (_req, res) => {
  const data = getAllNavigationData();
  res.status(200).json(new ApiResponse(200, data, 'Navigation data fetched successfully'));
});

export const getSocialRedirectTarget = asyncHandler(async (req, res) => {
  const platform = getSocialPlatformById(req.params.platform);
  res.status(200).json(new ApiResponse(200, platform, 'Social platform resolved successfully'));
});
