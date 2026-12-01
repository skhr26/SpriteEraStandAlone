import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { getCategoryFeedData } from '../services/category.service.js';

export const getAurPadhoFeed = asyncHandler(async (req, res) => {
  const data = getCategoryFeedData({ type: req.query.type });
  res.status(200).json(new ApiResponse(200, data, 'Category feed fetched successfully'));
});
