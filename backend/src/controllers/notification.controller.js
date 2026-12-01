import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { getNotificationsList } from '../services/notification.service.js';

export const getNotifications = asyncHandler(async (_req, res) => {
  const data = getNotificationsList();
  res.status(200).json(new ApiResponse(200, data, 'Notifications fetched successfully'));
});
