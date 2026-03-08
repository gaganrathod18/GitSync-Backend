import axios from "axios";
import ApiError from "../utils/ApiError.js";

export const fetchUserRepos = async (githubToken) => {

  if (!githubToken) {
    throw new ApiError(401, "GitHub token missing");
  }

  const response = await axios.get(
    "https://api.github.com/user/repos",
    {
      headers: {
        Authorization: `Bearer ${githubToken}`
      }
    }
  );

  return response.data;

};


export const fetchRepoCollaborators = async (repo, githubToken) => {

  const response = await axios.get(
    `https://api.github.com/repos/${repo}/collaborators`,
    {
      headers: {
        Authorization: `Bearer ${githubToken}`
      }
    }
  );

  return response.data;

};