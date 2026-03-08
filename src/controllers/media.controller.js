import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

import { buildRepoId } from "../services/workspace.service.js";

import {
  saveMedia,
  getRepoMedia
} from "../services/media.service.js";

export const uploadMedia = asyncHandler(async (req, res) => {

  const { owner, repo } = req.params;

  const repoId = buildRepoId(owner, repo);

  const file = req.file;

  const media = await saveMedia({
    repoId,
    fileUrl: file.path,
    fileName: file.originalname,
    userId: req.user.id
  });

  res.status(201).json(
    new ApiResponse(201, media, "Media uploaded")
  );

});


export const fetchMedia = asyncHandler(async (req, res) => {

  const { owner, repo } = req.params;

  const repoId = buildRepoId(owner, repo);

  const media = await getRepoMedia(repoId);

  res.status(200).json(
    new ApiResponse(200, media)
  );

});