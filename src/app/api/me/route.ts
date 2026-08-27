import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { yearMonth } from "@/lib/utils";

export async function GET() {
  try {
    const user = await requireUser();
    const ym = yearMonth();
    const [shop, subscription, usage, posts] = await Promise.all([
      prisma.shop.findUnique({ where: { userId: user.id }, include: { writing: true } }),
      prisma.subscription.findUnique({ where: { userId: user.id } }),
      prisma.usageMonth.findUnique({ where: { userId_yearMonth: { userId: user.id, yearMonth: ym } } }),
      prisma.post.findMany({
        where: { userId: user.id },
        orderBy: { createdAt: "desc" },
        take: 5,
      }),
    ]);
    return NextResponse.json({
      user,
      shop,
      settings: shop?.writing,
      subscription,
      recentPosts: posts,
      counts: {
        used: usage?.used ?? 0,
        quota: subscription?.monthlyQuota ?? 5,
        published: await prisma.post.count({
          where: { userId: user.id, status: "PUBLISHED" },
        }),
        scheduled: await prisma.post.count({
          where: { userId: user.id, status: "SCHEDULED" },
        }),
      },
    });
  } catch {
    return NextResponse.json({ error: "로그인이 필요합니다." }, { status: 401 });
  }
}
