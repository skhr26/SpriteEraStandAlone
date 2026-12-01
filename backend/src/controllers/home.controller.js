import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import {
  getHomeFeedBundle,
  getLeadSectionData,
  getLatestNewsData,
  getViralNewsData,
  getCategoryTrioData,
  getDharmSectionData,
  getVisheshSectionData,
  getEntertainmentSectionData,
  getCareerSectionData,
  getLifestyleSectionData,
  getTechnologySectionData,
  getAdsData,
} from '../services/home.service.js';

export const getHomeFeed = asyncHandler(async (_req, res) => {
  res.status(200).json(new ApiResponse(200, getHomeFeedBundle(), 'Home feed fetched successfully'));
});

export const getLeadSection = asyncHandler(async (_req, res) => {
  res.status(200).json(new ApiResponse(200, getLeadSectionData(), 'Lead stories fetched successfully'));
});

export const getLatestSection = asyncHandler(async (_req, res) => {
  res.status(200).json(new ApiResponse(200, getLatestNewsData(), 'Latest news fetched successfully'));
});

export const getViralSection = asyncHandler(async (_req, res) => {
  res.status(200).json(new ApiResponse(200, getViralNewsData(), 'Viral stories fetched successfully'));
});

export const getCategoryTrioSection = asyncHandler(async (_req, res) => {
  res.status(200).json(new ApiResponse(200, getCategoryTrioData(), 'Category trio fetched successfully'));
});

export const getDharmSection = asyncHandler(async (_req, res) => {
  res.status(200).json(new ApiResponse(200, getDharmSectionData(), 'Dharm news fetched successfully'));
});

export const getVisheshSection = asyncHandler(async (_req, res) => {
  res.status(200).json(new ApiResponse(200, getVisheshSectionData(), 'Vishesh news fetched successfully'));
});

export const getEntertainmentSection = asyncHandler(async (_req, res) => {
  res.status(200).json(new ApiResponse(200, getEntertainmentSectionData(), 'Entertainment news fetched successfully'));
});

export const getCareerSection = asyncHandler(async (_req, res) => {
  res.status(200).json(new ApiResponse(200, getCareerSectionData(), 'Career news fetched successfully'));
});

export const getLifestyleSection = asyncHandler(async (_req, res) => {
  res.status(200).json(new ApiResponse(200, getLifestyleSectionData(), 'Lifestyle news fetched successfully'));
});

export const getTechnologySection = asyncHandler(async (_req, res) => {
  res.status(200).json(new ApiResponse(200, getTechnologySectionData(), 'Technology news fetched successfully'));
});

export const getAds = asyncHandler(async (_req, res) => {
  res.status(200).json(new ApiResponse(200, getAdsData(), 'Ads configuration fetched successfully'));
});
