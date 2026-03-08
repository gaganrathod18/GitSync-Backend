import express from "express";

import authMiddleware from "../middlewares/auth.middleware.js";

import {
  getRepos,
  getCollaborators
} from "../controllers/repo.controller.js";

const router = express.Router();

router.get("/", authMiddleware, getRepos);

router.get("/:owner/:repo/collaborators", authMiddleware, getCollaborators);

export default router;