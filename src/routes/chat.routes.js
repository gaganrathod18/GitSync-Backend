import express from "express";

import authMiddleware from "../middlewares/auth.middleware.js";
import { fetchMessages, sendMessage } from "../controllers/chat.controller.js";
import repoPermission from "../middlewares/repoPermission.middleware.js";

const router = express.Router();

router.post("/:owner/:repo/messages", authMiddleware, repoPermission, sendMessage);

router.get("/:owner/:repo/messages", authMiddleware, repoPermission, fetchMessages);

export default router;