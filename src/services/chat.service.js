import { supabase } from "../config/supabase.js";
import ApiError from "../utils/ApiError.js";

export const getRepoMessages = async (repoId) => {

  const { data, error } = await supabase
    .from("messages")
    .select("*")
    .eq("repo_id", repoId)
    .order("created_at", { ascending: true });

  if (error) {
    throw new ApiError(500, error.message);
  }

  return data;
};


export const createMessage = async ({ repoId, senderId, type, content }) => {

  const { data, error } = await supabase
    .from("messages")
    .insert([
      {
        repo_id: repoId,
        sender_id: senderId,
        type,
        content
      }
    ])
    .select()
    .single();

  if (error) {
    throw new ApiError(500, error.message);
  }

  return data;
};