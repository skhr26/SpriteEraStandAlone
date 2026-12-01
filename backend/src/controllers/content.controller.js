import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import {
  getAvailableCategories,
  getContentByCategories,
  getContentByCategory,
} from '../services/content.service.js';

export const listCategories = asyncHandler(async (_req, res) => {
  const categories = getAvailableCategories();
  res.status(200).json(new ApiResponse(200, { categories }, 'Available content categories fetched successfully'));
});

export const getContentByCategoryQuery = asyncHandler(async (req, res) => {
  const rawCategories = req.query.categories || req.query.category;
  const data = getContentByCategories(rawCategories);
  res.status(200).json(new ApiResponse(200, data, 'Content fetched successfully'));
});

export const getSingleCategoryContent = asyncHandler(async (req, res) => {
  const data = getContentByCategory(req.params.category, req.query);
  res.status(200).json(new ApiResponse(200, data, `Category '${req.params.category}' fetched successfully`));
});
