import express from "express";

import authMiddleware from "../middlewares/auth.middleware.js";
import repoPermission from "../middlewares/repoPermission.middleware.js";

import upload from "../middlewares/upload.middleware.js";

import {
  uploadMedia,
  fetchMedia
} from "../controllers/media.controller.js";

const router = express.Router();

router.post(
  "/:owner/:repo",
  authMiddleware,
  repoPermission,
  upload.single("file"),
  uploadMedia
);

router.get(
  "/:owner/:repo",
  authMiddleware,
  repoPermission,
  fetchMedia
);

export default router;