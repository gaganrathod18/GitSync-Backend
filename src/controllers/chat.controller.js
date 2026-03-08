import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import { getRepoMessages, createMessage } from "../services/chat.service.js";
import { buildRepoId } from "../services/workspace.service.js";

export const fetchMessages = asyncHandler(async (req, res) => {

  const { owner, repo } = req.params;

  const repoId = buildRepoId(owner, repo);

  const messages = await getRepoMessages(repoId);

  res.status(200).json(
    new ApiResponse(200, messages, "Messages fetched")
  );

});


export const sendMessage = asyncHandler(async (req, res) => {

  const { owner, repo } = req.params;

  const repoId = buildRepoId(owner, repo);

  const { content, type } = req.body;

  const message = await createMessage({
    repoId,
    senderId: req.user.id,
    type,
    content
  });

  res.status(201).json(
    new ApiResponse(201, message)
  );

});