import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { publishSavedPost } from "@/lib/pipeline/run";

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const due = await prisma.post.findMany({
    where: { status: "SCHEDULED", scheduledAt: { lte: new Date() } },
    take: 20,
  });
  for (const post of due) {
    try {
      await publishSavedPost(post.id);
    } catch (e) {
      console.error(e);
    }
  }
  return NextResponse.json({ published: due.length });
}
