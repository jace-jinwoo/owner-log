import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";

const shopSchema = z.object({
  name: z.string().min(1),
  category: z.string().min(1),
  region: z.string().min(1),
  intro: z.string().optional(),
  story: z.string().optional(),
  menus: z.array(z.string()).optional(),
  wordpressUrl: z.string().optional(),
  wordpressUser: z.string().optional(),
  wordpressAppPass: z.string().optional(),
});

export async function GET() {
  try {
    const user = await requireUser();
    const shop = await prisma.shop.findUnique({
      where: { userId: user.id },
      include: { wordpress: true, writing: true },
    });
    return NextResponse.json({
      shop: shop
        ? {
            ...shop,
            wordpressUrl: shop.wordpress?.siteUrl ?? "",
            wordpressUser: shop.wordpress?.username ?? "",
          }
        : null,
    });
  } catch {
    return NextResponse.json({ error: "로그인이 필요합니다." }, { status: 401 });
  }
}

export async function PUT(req: Request) {
  try {
    const user = await requireUser();
    const data = shopSchema.parse(await req.json());
    const shop = await prisma.shop.upsert({
      where: { userId: user.id },
      update: {
        name: data.name,
        category: data.category,
        region: data.region,
        intro: data.intro,
        story: data.story,
        menusJson: data.menus ?? [],
      },
      create: {
        userId: user.id,
        name: data.name,
        category: data.category,
        region: data.region,
        intro: data.intro,
        story: data.story,
        menusJson: data.menus ?? [],
      },
    });

    if (data.wordpressUrl && data.wordpressUser && data.wordpressAppPass) {
      await prisma.wordpressSite.upsert({
        where: { shopId: shop.id },
        create: {
          shopId: shop.id,
          siteUrl: data.wordpressUrl,
          username: data.wordpressUser,
          appPassword: data.wordpressAppPass,
          connected: true,
        },
        update: {
          siteUrl: data.wordpressUrl,
          username: data.wordpressUser,
          appPassword: data.wordpressAppPass,
          connected: true,
        },
      });
    }

    return NextResponse.json({ shop });
  } catch {
    return NextResponse.json({ error: "저장 실패" }, { status: 400 });
  }
}
