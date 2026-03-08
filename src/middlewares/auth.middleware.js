import { supabase } from "../config/supabase.js";
import ApiError from "../utils/ApiError.js";

const authMiddleware = async (req, res, next) => {

  try {

    const authHeader = req.headers.authorization;

    if (!authHeader) {
      throw new ApiError(401, "Authorization header missing");
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      throw new ApiError(401, "Token missing");
    }

    const { data, error } = await supabase.auth.getUser(token);

    if (error || !data?.user) {
      throw new ApiError(401, "Invalid or expired token");
    }

    req.user = data.user;

    next();

  } catch (err) {
    next(err);
  }

};

export default authMiddleware;