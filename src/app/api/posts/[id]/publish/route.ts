import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { publishSavedPost } from "@/lib/pipeline/run";

export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const { id } = await params;
  const post = await prisma.post.findFirst({ where: { id, userId: session.user.id } });
  if (!post) return NextResponse.json({ error: "not found" }, { status: 404 });

  await prisma.post.update({
    where: { id },
    data: { publishMode: "NOW", status: "PUBLISHING" },
  });

  try {
    await publishSavedPost(id);
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "publish failed" },
      { status: 500 },
    );
  }

  const updated = await prisma.post.findUnique({ where: { id } });
  return NextResponse.json({ post: updated });
}
