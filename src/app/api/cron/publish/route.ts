import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { publishPostToChannel } from "@/lib/pipeline/run";

export async function GET(req: Request) {
  const authHeader = req.headers.get("authorization");
  if (process.env.CRON_SECRET && authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const due = await prisma.post.findMany({
    where: { status: "SCHEDULED", scheduledAt: { lte: new Date() } },
    take: 20,
  });
  for (const post of due) {
    await publishPostToChannel(post.id);
  }
  return NextResponse.json({ published: due.length });
}
