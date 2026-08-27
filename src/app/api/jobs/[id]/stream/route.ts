import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const { id } = await params;
  const post = await prisma.post.findFirst({ where: { id, userId: user.id } });
  if (!post) return new Response("not found", { status: 404 });

  const encoder = new TextEncoder();
  let last = "";

  const stream = new ReadableStream({
    async start(controller) {
      const tick = async () => {
        const latest = await prisma.post.findUnique({ where: { id } });
        const payload = JSON.stringify({ post: latest });
        if (payload !== last) {
          last = payload;
          controller.enqueue(encoder.encode(`data: ${payload}\n\n`));
        }
        if (
          latest &&
          ["REVIEW", "PUBLISHED", "FAILED", "DRAFT", "SCHEDULED"].includes(latest.status)
        ) {
          controller.close();
          return false;
        }
        return true;
      };
      await tick();
      const timer = setInterval(async () => {
        try {
          const cont = await tick();
          if (!cont) clearInterval(timer);
        } catch {
          clearInterval(timer);
          controller.close();
        }
      }, 700);
      req.signal.addEventListener("abort", () => {
        clearInterval(timer);
        controller.close();
      });
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
