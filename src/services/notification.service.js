import { supabase } from "../config/supabase.js";
import ApiError from "../utils/ApiError.js";

export const createNotification = async ({
  userId,
  repoId,
  type,
  payload
}) => {

  const { data, error } = await supabase
    .from("notifications")
    .insert([
      {
        user_id: userId,
        repo_id: repoId,
        type,
        payload
      }
    ])
    .select()
    .single();

  if (error) {
    throw new ApiError(500, error.message);
  }

  const io = getIO();

  const room = `repo:${repoId}`;

  io.to(room).emit("notification", data);

  return data;
};


export const getUserNotifications = async (userId) => {

  const { data, error } = await supabase
    .from("notifications")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    throw new ApiError(500, error.message);
  }

  return data;
};


export const markNotificationRead = async (notificationId) => {

  const { data, error } = await supabase
    .from("notifications")
    .update({ read: true })
    .eq("id", notificationId)
    .select()
    .single();

  if (error) {
    throw new ApiError(500, error.message);
  }

  return data;
};