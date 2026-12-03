import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import {
  getLayoutData,
  getHomePageData,
  getCategoryPageData,
  getArticlePageData,
  getSocialPageData,
} from '../services/page.service.js';

export const getLayoutPage = asyncHandler(async (_req, res) => {
  const data = getLayoutData();
  res.status(200).json(new ApiResponse(200, data, 'Layout page data fetched successfully'));
});

export const getHomePage = asyncHandler(async (_req, res) => {
  const data = getHomePageData();
  res.status(200).json(new ApiResponse(200, data, 'Home page data fetched successfully'));
});

export const getCategoryPage = asyncHandler(async (req, res) => {
  const data = getCategoryPageData({
    type: req.query.type,
    slug: req.params.slug || req.query.category,
    stateId: req.query.stateId,
  });
  res.status(200).json(new ApiResponse(200, data, 'Category page data fetched successfully'));
});

export const getArticlePage = asyncHandler(async (req, res) => {
  const data = getArticlePageData({
    type: req.query.type,
    slug: req.params.slug,
  });
  res.status(200).json(new ApiResponse(200, data, 'Article page data fetched successfully'));
});

export const getSocialPage = asyncHandler(async (req, res) => {
  const data = getSocialPageData(req.params.platform);
  res.status(200).json(new ApiResponse(200, data, 'Social redirect page data fetched successfully'));
});
