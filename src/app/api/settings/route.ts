import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";

const schema = z.object({
  vibe: z.string().optional(),
  tone: z.string().optional(),
  length: z.string().optional(),
  autoPublish: z.boolean().optional(),
});

export async function PUT(req: Request) {
  try {
    const user = await requireUser();
    const data = schema.parse(await req.json());
    const shop = await prisma.shop.findUnique({ where: { userId: user.id } });
    if (!shop) return NextResponse.json({ error: "가게 정보가 없습니다." }, { status: 400 });
    const settings = await prisma.writingSettings.upsert({
      where: { shopId: shop.id },
      create: {
        shopId: shop.id,
        vibe: data.vibe ?? "친근한",
        tone: data.tone ?? "해요체",
        length: data.length ?? "보통",
      },
      update: {
        vibe: data.vibe,
        tone: data.tone,
        length: data.length,
      },
    });
    return NextResponse.json({ settings });
  } catch {
    return NextResponse.json({ error: "저장 실패" }, { status: 400 });
  }
}
