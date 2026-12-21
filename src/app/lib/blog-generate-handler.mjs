const json = (body, status) => Response.json(body, {
  status,
  headers: { "Cache-Control": "no-store" },
});

export function createBlogGenerateHandler({
  isAuthorized,
  claimTopicForGeneration,
  runPipelineForTopic,
} = {}) {
  if (typeof isAuthorized !== "function"
    || typeof claimTopicForGeneration !== "function"
    || typeof runPipelineForTopic !== "function") {
    throw new TypeError("Blog generation dependencies are required.");
  }

  return async function POST(request) {
    if (!isAuthorized(request)) {
      return json({ ok: false, error: "Unauthorized" }, 401);
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return json({ ok: false, error: "Invalid JSON body." }, 400);
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return json({ ok: false, error: "A topicId is required." }, 400);
    }

    const topicId = typeof body.topicId === "string" ? body.topicId.trim() : "";
    if (!topicId || topicId.length > 128) {
      return json({ ok: false, error: "A valid topicId is required." }, 400);
    }

    let topic;
    try {
      // Claim in a Firestore transaction before generating. This prevents
      // concurrent requests from generating the same topic more than once.
      topic = await claimTopicForGeneration({ topicId });
    } catch (error) {
      const message = String(error?.message || "");
      if (/not found/i.test(message)) {
        return json({ ok: false, error: "Topic not found." }, 404);
      }
      if (/already|exhausted|cannot be regenerated/i.test(message)) {
        return json({ ok: false, error: "This topic is not eligible for generation." }, 409);
      }
      return json({ ok: false, error: "Unable to claim the topic right now." }, 503);
    }

    if (!topic) return json({ ok: false, error: "Topic not found." }, 404);

    try {
      const result = await runPipelineForTopic(topic);
      if (!result?.ok) {
        return json({
          ok: false,
          error: "Draft generation did not complete. The topic was marked for retry or review.",
          stage: result?.stage || "generation",
        }, 502);
      }

      return json({
        ok: true,
        articleId: result.articleId,
        status: "review",
        needsHumanReview: true,
        message: "Draft generated. Human editorial review is required before publication.",
      }, 200);
    } catch {
      // The pipeline owns topic error-state handling. Never expose provider or
      // internal exception text to the cron caller.
      return json({ ok: false, error: "Draft generation failed." }, 502);
    }
  };
}
