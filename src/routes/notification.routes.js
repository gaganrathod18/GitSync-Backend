import express from "express";

import authMiddleware from "../middlewares/auth.middleware.js";

import {
  fetchNotifications,
  readNotification
} from "../controllers/notification.controller.js";

const router = express.Router();

router.get("/", authMiddleware, fetchNotifications);

router.patch("/:notificationId/read", authMiddleware, readNotification);

export default router;