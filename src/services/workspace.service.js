import ApiError from "../utils/ApiError.js";

export const buildRepoId = (owner, repo) => {

  if (!owner || !repo) {
    throw new ApiError(400, "Invalid repo format. Use owner/repo");
  }

  return `${owner}/${repo}`;
};


export const buildRepoRoom = (owner, repo) => {

  const repoId = buildRepoId(owner, repo);

  return `repo:${repoId}`;
};


export const parseRepo = (repoId) => {

  if (!repoId.includes("/")) {
    throw new ApiError(400, "Invalid repo format. Use owner/repo");
  }

  const [owner, repo] = repoId.split("/");

  return { owner, repo };

};