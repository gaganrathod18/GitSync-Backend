import axios from "axios";
import ApiError from "../utils/ApiError.js";

const repoPermission = async (req, res, next) => {
  try {

    const { owner, repo } = req.params;

    const repoId = `${owner}/${repo}`;

    const githubToken = req.headers["x-github-token"];

    if (!githubToken) {
      throw new ApiError(401, "GitHub token missing");
    }

    const response = await axios.get(
      `https://api.github.com/repos/${repoId}/collaborators`,
      {
        headers: {
          Authorization: `Bearer ${githubToken}`
        }
      }
    );

    const collaborators = response.data;

    const userLogin = req.user.user_metadata?.user_name;

    const allowed = collaborators.some(
      (c) => c.login === userLogin
    );

    if (!allowed) {
      throw new ApiError(403, "Access denied for this repo");
    }

    next();

  } catch (error) {
    next(error);
  }
};

export default repoPermission;