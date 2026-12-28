import { claimTopicForGeneration } from "../../../lib/blog";
import { runPipelineForTopic } from "../../../lib/blog-pipeline";
import { isAuthorizedCronRequest } from "../../../lib/blog-admin-auth";
import { createBlogGenerateHandler } from "../../../lib/blog-generate-handler.mjs";

export const runtime = "nodejs";

export const POST = createBlogGenerateHandler({
  isAuthorized: isAuthorizedCronRequest,
  claimTopicForGeneration,
  runPipelineForTopic,
});
