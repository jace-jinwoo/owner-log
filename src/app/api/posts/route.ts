import { NextResponse } from "next/server";
import { writePostSchema } from "@/lib/validators";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { seedPipelineSteps, runPublishPipeline } from "@/lib/pipeline/run";
import { inngest } from "@/inngest/client";

async function userId() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) return null;
  return session.user.id;
}

export async function GET() {
  const id = await userId();
  if (!id) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const posts = await prisma.post.findMany({
    where: { userId: id },
    orderBy: { createdAt: "desc" },
    take: 50,
  });
  return NextResponse.json({ posts });
}

export async function POST(req: Request) {
  const id = await userId();
  if (!id) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const json = await req.json();
  const parsed = writePostSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const post = await prisma.post.create({
    data: {
      userId: id,
      keyword: parsed.data.keyword,
      vibe: parsed.data.vibe,
      length: parsed.data.length,
      targetAudience: parsed.data.targetAudience,
      highlightMenu: parsed.data.highlightMenu,
      extraNotes: parsed.data.extraNotes,
      publishMode: parsed.data.publishMode,
      scheduledAt: parsed.data.scheduledAt ? new Date(parsed.data.scheduledAt) : null,
      status: "GENERATING",
    },
  });
  await seedPipelineSteps(post.id);

  const useInngest = Boolean(process.env.INNGEST_EVENT_KEY);
  if (useInngest) {
    await inngest.send({ name: "post/generate", data: { postId: post.id } });
  } else {
    void runPublishPipeline(post.id, { skipPublish: true }).catch((err) => {
      console.error(err);
    });
  }

  return NextResponse.json({ postId: post.id });
}
