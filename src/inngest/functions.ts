import { inngest } from "./client";
import { runPublishPipeline } from "@/lib/pipeline/run";

export const generatePost = inngest.createFunction(
  { id: "generate-and-publish-post" },
  { event: "post/generate" },
  async ({ event, step }) => {
    const postId = event.data.postId as string;
    await step.run("run-12-step-pipeline", () => runPublishPipeline(postId, { skipPublish: true }));
    return { postId };
  },
);

export const scheduledPublish = inngest.createFunction(
  { id: "scheduled-publish" },
  { cron: "*/15 * * * *" },
  async ({ step }) => {
    return step.run("publish-due-posts", async () => {
      const { prisma } = await import("@/lib/prisma");
      const due = await prisma.post.findMany({
        where: { status: "SCHEDULED", scheduledAt: { lte: new Date() } },
        take: 10,
      });
        const { publishSavedPost } = await import("@/lib/pipeline/run");
        for (const post of due) {
          await publishSavedPost(post.id);
        }
      return { count: due.length };
    });
  },
);

export const functions = [generatePost, scheduledPublish];
