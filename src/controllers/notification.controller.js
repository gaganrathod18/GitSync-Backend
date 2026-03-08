import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

import {
  getUserNotifications,
  markNotificationRead
} from "../services/notification.service.js";

export const fetchNotifications = asyncHandler(async (req, res) => {

  const notifications = await getUserNotifications(req.user.id);

  res.status(200).json(
    new ApiResponse(200, notifications)
  );

});


export const readNotification = asyncHandler(async (req, res) => {

  const { notificationId } = req.params;

  const notification = await markNotificationRead(notificationId);

  res.status(200).json(
    new ApiResponse(200, notification, "Notification marked as read")
  );

});