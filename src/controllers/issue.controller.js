import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import { buildRepoId } from "../services/workspace.service.js";
import { createNotification } from "../services/notification.service.js";

import {getRepoIssues,createIssue,updateIssueStatus} from "../services/issue.service.js";

export const fetchIssues = asyncHandler(async (req, res) => {

  const { owner, repo } = req.params;

  const repoId = buildRepoId(owner, repo);

  const issues = await getRepoIssues(repoId);

  res.status(200).json(
    new ApiResponse(200, issues, "Issues fetched")
  );

});


export const addIssue = asyncHandler(async (req, res) => {

  const { owner, repo } = req.params;

  const repoId = buildRepoId(owner, repo);

  const { title, description, filePath } = req.body;

  const issue = await createIssue({
    repoId,
    title,
    description,
    filePath,
    creatorId: req.user.id
  });

  await createNotification({
    userId: req.user.id,
    repoId,
    type: "issue_created",
    payload: {
      title
    }
  });

  res.status(201).json(
    new ApiResponse(201, issue, "Issue created")
  );

});





export const changeIssueStatus = asyncHandler(async (req, res) => {

  const { owner, repo, issueId } = req.params;
  const { status } = req.body;

  const repoId = buildRepoId(owner, repo);

  if (!status) {
    throw new Error("Status is required");
  }

  const issue = await updateIssueStatus(issueId, repoId, status);

  await createNotification({
    userId: req.user.id,
    repoId,
    type: "issue_status_changed",
    payload: {
      issueId,
      status
    }
  });

  res.status(200).json(
    new ApiResponse(200, issue, "Issue status updated")
  );

});