import axios from "axios";
import ApiError from "../utils/ApiError.js";

export const getUserProfile = async (user) => {

  if (!user) {
    throw new ApiError(401, "User not authenticated");
  }

  return {
    id: user.id,
    email: user.email
  };
};


