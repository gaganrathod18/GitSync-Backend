import { supabase } from "../config/supabase.js";
import ApiError from "../utils/ApiError.js";
import { createNotification }from "../services/notification.service.js";


export const getRepoIssues = async (repoId) => {

  const { data, error } = await supabase
    .from("issues")
    .select("*")
    .eq("repo_id", repoId)
    .order("created_at", { ascending: false });

  if (error) {
    throw new ApiError(500, error.message);
  }

  return data;
};


export const createIssue = async ({
  repoId,
  title,
  description,
  filePath,
  creatorId
}) => {

  const { data, error } = await supabase
    .from("issues")
    .insert([
      {
        repo_id: repoId,
        title,
        description,
        file_path: filePath,
        creator_id: creatorId
      }
    ])
    .select()
    .single();

  if (error) {
    throw new ApiError(500, error.message);
  }

  // CREATE NOTIFICATION
  await createNotification({
    userId: creatorId,
    repoId,
    type: "issue_created",
    payload: { title }
  });

  return data;
};


export const updateIssueStatus = async (issueId, repoId, status) => {

  const { data, error } = await supabase
    .from("issues")
    .update({
      status,
      updated_at: new Date()
    })
    .eq("id", issueId)
    .eq("repo_id", repoId)
    .select()
    .single();

  if (error) {
    throw new ApiError(500, error.message);
  }

  if (!data) {
    throw new ApiError(404, "Issue not found");
  }

  return data;

};