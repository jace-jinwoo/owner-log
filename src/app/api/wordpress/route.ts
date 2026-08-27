import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { wordpressSchema } from "@/lib/validators";

export async function GET() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const shop = await prisma.shop.findUnique({
    where: { userId: session.user.id },
    include: { wordpress: true },
  });
  return NextResponse.json({ wordpress: shop?.wordpress ?? null });
}

export async function POST(req: Request) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const parsed = wordpressSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const shop = await prisma.shop.findUnique({ where: { userId: session.user.id } });
  if (!shop) return NextResponse.json({ error: "가게 정보를 먼저 등록해 주세요." }, { status: 400 });

  const siteUrl = parsed.data.siteUrl.replace(/\/$/, "");
  const authHeader = Buffer.from(`${parsed.data.username}:${parsed.data.appPassword}`).toString("base64");
  const test = await fetch(`${siteUrl}/wp-json/wp/v2/users/me`, {
    headers: { Authorization: `Basic ${authHeader}` },
  });
  const connected = test.ok;

  const wp = await prisma.wordpressSite.upsert({
    where: { shopId: shop.id },
    create: {
      shopId: shop.id,
      siteUrl,
      username: parsed.data.username,
      appPassword: parsed.data.appPassword,
      connected,
      lastTestAt: new Date(),
    },
    update: {
      siteUrl,
      username: parsed.data.username,
      appPassword: parsed.data.appPassword,
      connected,
      lastTestAt: new Date(),
    },
  });

  return NextResponse.json({ connected, wordpress: { ...wp, appPassword: undefined } });
}

export async function DELETE() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const shop = await prisma.shop.findUnique({ where: { userId: session.user.id } });
  if (shop) await prisma.wordpressSite.deleteMany({ where: { shopId: shop.id } });
  return NextResponse.json({ ok: true });
}
