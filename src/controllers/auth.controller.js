import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import { getUserProfile } from "../services/auth.service.js";

export const getMe = asyncHandler(async (req, res) => {

  const user = await getUserProfile(req.user);

  res.status(200).json(
    new ApiResponse(200, user, "User fetched successfully")
  );

});


