import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const body = await req.json();

  const shop = await prisma.shop.upsert({
    where: { userId: session.user.id },
    create: {
      userId: session.user.id,
      name: body.name,
      category: body.category,
      region: body.region,
      intro: body.intro,
      story: body.story,
      phone: body.phone,
      menusJson: (body.menus ?? []).filter(Boolean),
      onboardingDone: true,
      writing: {
        create: {
          vibe: body.vibe ?? "friendly",
          tone: body.tone ?? "해요체",
          length: body.length ?? "보통",
          useEmoji: Boolean(body.useEmoji),
          forbidden: body.forbidden,
        },
      },
    },
    update: {
      name: body.name,
      category: body.category,
      region: body.region,
      intro: body.intro,
      story: body.story,
      phone: body.phone,
      menusJson: (body.menus ?? []).filter(Boolean),
      onboardingDone: true,
    },
  });

  await prisma.writingSettings.upsert({
    where: { shopId: shop.id },
    create: {
      shopId: shop.id,
      vibe: body.vibe ?? "friendly",
      tone: body.tone ?? "해요체",
      length: body.length ?? "보통",
      useEmoji: Boolean(body.useEmoji),
      forbidden: body.forbidden,
    },
    update: {
      vibe: body.vibe ?? "friendly",
      tone: body.tone ?? "해요체",
      length: body.length ?? "보통",
      useEmoji: Boolean(body.useEmoji),
      forbidden: body.forbidden,
    },
  });

  await prisma.user.update({
    where: { id: session.user.id },
    data: { name: body.name ? `${body.name} 사장님` : session.user.name },
  });

  await prisma.subscription.upsert({
    where: { userId: session.user.id },
    create: { userId: session.user.id, plan: "FREE", monthlyQuota: 5 },
    update: {},
  });

  return NextResponse.json({ ok: true });
}
