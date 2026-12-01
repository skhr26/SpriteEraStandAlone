import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { getArticleDetail } from '../services/article.service.js';

export const getArticle = asyncHandler(async (req, res) => {
  const data = getArticleDetail({
    type: req.query.type,
    slug: req.params.slug,
  });
  res.status(200).json(new ApiResponse(200, data, 'Article fetched successfully'));
});
