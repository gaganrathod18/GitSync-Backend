import { supabase } from "../config/supabase.js";
import ApiError from "../utils/ApiError.js";

export const saveMedia = async ({
  repoId,
  fileUrl,
  fileName,
  userId
}) => {

  const { data, error } = await supabase
    .from("media")
    .insert([
      {
        repo_id: repoId,
        file_url: fileUrl,
        file_name: fileName,
        uploaded_by: userId
      }
    ])
    .select()
    .single();

  if (error) {
    throw new ApiError(500, error.message);
  }

  return data;

};


export const getRepoMedia = async (repoId) => {

  const { data, error } = await supabase
    .from("media")
    .select("*")
    .eq("repo_id", repoId)
    .order("created_at", { ascending: false });

  if (error) {
    throw new ApiError(500, error.message);
  }

  return data;

};