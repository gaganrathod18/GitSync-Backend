import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

import {
  fetchUserRepos,
  fetchRepoCollaborators
} from "../services/repo.service.js";


export const getRepos = asyncHandler(async (req, res) => {

  const githubToken = req.headers["x-github-token"];

  const repos = await fetchUserRepos(githubToken);

  res.status(200).json(
    new ApiResponse(200, repos, "Repos fetched")
  );

});


export const getCollaborators = asyncHandler(async (req, res) => {

  const { owner, repo } = req.params;

  const fullRepo = `${owner}/${repo}`;

  const githubToken = req.headers["x-github-token"];

  const collaborators = await fetchRepoCollaborators(
    fullRepo,
    githubToken
  );

  res.status(200).json(
    new ApiResponse(200, collaborators, "Collaborators fetched")
  );

});