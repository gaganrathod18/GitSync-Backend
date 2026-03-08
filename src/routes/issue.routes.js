import express from "express";

import authMiddleware from "../middlewares/auth.middleware.js";
import repoPermission from "../middlewares/repoPermission.middleware.js";

import {
  fetchIssues,
  addIssue,
  changeIssueStatus
} from "../controllers/issue.controller.js";

const router = express.Router();

router.get("/:owner/:repo", authMiddleware, repoPermission, fetchIssues);


router.post("/:owner/:repo", authMiddleware,repoPermission, addIssue);

router.patch("/:owner/:repo/:issueId/status", authMiddleware, repoPermission, changeIssueStatus);

export default router;