import type { PipelineStepKey, Post, Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { chatJson } from "@/lib/openai";
import { PLAN_QUOTA, PIPELINE_STEPS, yearMonth } from "@/lib/utils";
import { publishToWordpress } from "@/lib/wordpress";

type Ctx = {
  post: Post;
  shop?: Prisma.ShopGetPayload<{ include: { writing: true; wordpress: true } }>;
  analysis?: Record<string, unknown>;
  strategy?: Record<string, unknown>;
  quality?: { score: number; issues: string[]; rewriteNeeded: boolean };
};

async function mark(
  postId: string,
  key: PipelineStepKey,
  status: "RUNNING" | "DONE" | "FAILED" | "SKIPPED",
  message?: string,
  payload?: Prisma.InputJsonValue,
) {
  await prisma.pipelineStep.update({
    where: { postId_key: { postId, key } },
    data: {
      status,
      message,
      payload,
      startedAt: status === "RUNNING" ? new Date() : undefined,
      endedAt: status === "DONE" || status === "FAILED" || status === "SKIPPED" ? new Date() : undefined,
    },
  });
}

function mockBody(shopName: string, keyword: string, region: string, intro: string) {
  return `${shopName}에서 전하는 ${keyword}

안녕하세요, ${shopName}입니다.

오늘은 "${keyword}"를 찾고 계신 분들께 ${region}에 있는 저희 가게를 소개해드릴게요.

${intro || "방문해주신 손님이 편안하게 머물 수 있도록 공간을 가꾸고 있어요."}

대표 메뉴와 분위기를 직접 경험해보시면 좋겠어요. 근처를 지나실 때 편하게 들러주세요.

영업시간 정보는 가게 정보에 등록된 내용을 기준으로 안내드립니다.`;
}

export async function runPublishPipeline(postId: string, options?: { skipPublish?: boolean }) {
  const post = await prisma.post.findUniqueOrThrow({ where: { id: postId } });
  const ctx: Ctx = { post };

  try {
    // 1. 사용량 확인
    await mark(postId, "CHECK_USAGE", "RUNNING");
    const ym = yearMonth();
    const [sub, usage] = await Promise.all([
      prisma.subscription.findUnique({ where: { userId: post.userId } }),
      prisma.usageMonth.findUnique({ where: { userId_yearMonth: { userId: post.userId, yearMonth: ym } } }),
    ]);
    const quota = sub?.monthlyQuota ?? PLAN_QUOTA.FREE;
    const used = usage?.used ?? 0;
    if (used >= quota) {
      throw new Error("이번 달 작성 한도를 모두 사용했어요. 플랜을 업그레이드해 주세요.");
    }
    await mark(postId, "CHECK_USAGE", "DONE", `${used}/${quota} 사용`, { used, quota });

    // 2. 가게 정보 조회
    await mark(postId, "LOAD_SHOP", "RUNNING");
    const shop = await prisma.shop.findUnique({
      where: { userId: post.userId },
      include: { writing: true, wordpress: true },
    });
    if (!shop) throw new Error("가게 정보가 아직 등록되지 않았어요.");
    ctx.shop = shop;
    await mark(postId, "LOAD_SHOP", "DONE", shop.name, { name: shop.name, category: shop.category });

    // 3. 작성 설정 조회
    await mark(postId, "LOAD_SETTINGS", "RUNNING");
    const writing = shop.writing;
    await mark(postId, "LOAD_SETTINGS", "DONE", writing ? `${writing.vibe} / ${writing.tone}` : "기본 설정", writing ?? {});

    // 4. 키워드 분석
    await mark(postId, "ANALYZE_KEYWORD", "RUNNING");
    const analysis = await chatJson(
      [
        {
          role: "system",
          content: "당신은 지역 소상공인 블로그 SEO 분석가입니다. JSON만 반환하세요.",
        },
        {
          role: "user",
          content: JSON.stringify({
            keyword: post.keyword,
            shop: { name: shop.name, category: shop.category, region: shop.region, menus: shop.menusJson },
            instruction: "intent, relatedKeywords, localAngle, searchIntent를 한국어로 작성",
          }),
        },
      ],
      {
        intent: `${post.keyword}를 검색하는 지역 고객에게 가게를 소개`,
        relatedKeywords: [shop.region, shop.category, shop.name],
        localAngle: `${shop.region} ${shop.category} 방문 정보`,
        searchIntent: "정보형",
      },
    );
    ctx.analysis = analysis;
    await prisma.post.update({ where: { id: postId }, data: { analysisJson: analysis } });
    await mark(postId, "ANALYZE_KEYWORD", "DONE", "키워드 인텐트 분석 완료", analysis);

    // 5. 콘텐츠 전략
    await mark(postId, "CONTENT_STRATEGY", "RUNNING");
    const strategy = await chatJson(
      [
        { role: "system", content: "블로그 콘텐츠 전략가입니다. JSON만 반환하세요." },
        {
          role: "user",
          content: JSON.stringify({
            keyword: post.keyword,
            analysis,
            writing,
            extra: post.extraNotes,
            highlightMenu: post.highlightMenu,
            outlineRequest: "titleCandidates(3), outline(h2 배열), cta",
          }),
        },
      ],
      {
        titleCandidates: [
          `${shop.region}에서 ${post.keyword}`,
          `${shop.name} 방문 가이드`,
          `${post.keyword} 솔직 후기`,
        ],
        outline: ["가게 소개", "분위기와 위치", "대표 메뉴", "방문 팁"],
        cta: "근처를 지나실 때 편하게 들러주세요.",
      },
    );
    ctx.strategy = strategy;
    await prisma.post.update({
      where: { id: postId },
      data: {
        strategyJson: strategy,
        title: (strategy.titleCandidates as string[] | undefined)?.[0] ?? `${shop.name} ${post.keyword}`,
      },
    });
    await mark(postId, "CONTENT_STRATEGY", "DONE", "목차 생성 완료", strategy);

    // 6. 본문 생성
    await mark(postId, "GENERATE_BODY", "RUNNING");
    const bodyJson = await chatJson<{ title: string; body: string }>(
      [
        {
          role: "system",
          content:
            "사장님 블로그 작가입니다. 과장 광고 없이 실제 가게 정보만 사용하세요. JSON {title, body}만 반환.",
        },
        {
          role: "user",
          content: JSON.stringify({
            keyword: post.keyword,
            shop,
            writing,
            strategy,
            target: post.targetAudience,
            highlightMenu: post.highlightMenu,
            extra: post.extraNotes,
            forbidden: writing?.forbidden,
          }),
        },
      ],
      {
        title: `${shop.region}에서 조용하게 즐기기 좋은 ${shop.category}`,
        body: mockBody(shop.name, post.keyword, shop.region, shop.intro ?? ""),
      },
    );
    await prisma.post.update({
      where: { id: postId },
      data: { title: bodyJson.title, body: bodyJson.body },
    });
    await mark(postId, "GENERATE_BODY", "DONE", "본문 초안 완성");

    // 7. 품질 검증
    await mark(postId, "QUALITY_CHECK", "RUNNING");
    const quality = await chatJson<{ score: number; issues: string[]; rewriteNeeded: boolean }>(
      [
        { role: "system", content: "콘텐츠 QA입니다. JSON {score, issues[], rewriteNeeded}만 반환." },
        {
          role: "user",
          content: JSON.stringify({
            keyword: post.keyword,
            shopName: shop.name,
            forbidden: writing?.forbidden,
            body: bodyJson.body,
          }),
        },
      ],
      { score: 82, issues: ["지역 키워드를 본문 앞부분에 한 번 더 넣으면 좋아요"], rewriteNeeded: false },
    );
    ctx.quality = quality;
    await prisma.post.update({ where: { id: postId }, data: { qualityJson: quality } });
    await mark(postId, "QUALITY_CHECK", "DONE", `품질 점수 ${quality.score}`, quality);

    // 8. 재작성
    await mark(postId, "REWRITE_WEAK", "RUNNING");
    let finalBody = bodyJson.body;
    let finalTitle = bodyJson.title;
    if (quality.rewriteNeeded || (quality.issues?.length ?? 0) > 0) {
      const rewritten = await chatJson<{ title: string; body: string }>(
        [
          { role: "system", content: "부족한 부분만 보완해 JSON {title, body}로 반환하세요." },
          {
            role: "user",
            content: JSON.stringify({ title: bodyJson.title, body: bodyJson.body, issues: quality.issues }),
          },
        ],
        { title: bodyJson.title, body: `${bodyJson.body}\n\n${shop.region} ${post.keyword}를 찾는 분들께 도움이 되길 바라요.` },
      );
      finalBody = rewritten.body;
      finalTitle = rewritten.title;
      await prisma.post.update({ where: { id: postId }, data: { title: finalTitle, body: finalBody } });
      await mark(postId, "REWRITE_WEAK", "DONE", "보완 완료");
    } else {
      await mark(postId, "REWRITE_WEAK", "SKIPPED", "재작성 불필요");
    }

    // 9. 이미지
    await mark(postId, "SELECT_IMAGES", "RUNNING");
    const imagePrompt = `${shop.category} interior, ${shop.region}, warm natural light, photorealistic, no text`;
    await prisma.post.update({
      where: { id: postId },
      data: {
        imagePrompt,
        imageUrl: `https://placehold.co/1200x630/5B50E8/ffffff?text=${encodeURIComponent(shop.name)}`,
      },
    });
    await mark(postId, "SELECT_IMAGES", "DONE", "대표 이미지 준비", { imagePrompt });

    // 10. SEO
    await mark(postId, "SEO_METADATA", "RUNNING");
    const seo = await chatJson<{
      metaTitle: string;
      metaDescription: string;
      slug: string;
      tags: string[];
      scores: { keyword: number; length: number; readability: number };
    }>(
      [
        { role: "system", content: "SEO 에디터입니다. JSON만 반환하세요." },
        { role: "user", content: JSON.stringify({ title: finalTitle, body: finalBody, keyword: post.keyword, region: shop.region }) },
      ],
      {
        metaTitle: `${finalTitle}`.slice(0, 60),
        metaDescription: finalBody.replace(/\n+/g, " ").slice(0, 140),
        slug: post.keyword.replace(/\s+/g, "-").toLowerCase(),
        tags: [post.keyword, shop.region, shop.category],
        scores: { keyword: 90, length: 75, readability: 85 },
      },
    );
    await prisma.post.update({
      where: { id: postId },
      data: {
        metaTitle: seo.metaTitle,
        metaDescription: seo.metaDescription,
        slug: seo.slug,
        tags: seo.tags,
        seoScore: seo.scores,
        excerpt: seo.metaDescription,
      },
    });
    await mark(postId, "SEO_METADATA", "DONE", "메타데이터 생성", seo);

    // 11. DB 저장 (사용량 증가 + 상태)
    await mark(postId, "SAVE_DB", "RUNNING");
    await prisma.usageMonth.upsert({
      where: { userId_yearMonth: { userId: post.userId, yearMonth: ym } },
      update: { used: { increment: 1 } },
      create: { userId: post.userId, yearMonth: ym, used: 1 },
    });
    const shouldPublishNow = post.publishMode === "NOW" && !options?.skipPublish;
    await prisma.post.update({
      where: { id: postId },
      data: {
        status: shouldPublishNow ? "PUBLISHING" : post.publishMode === "SCHEDULE" ? "SCHEDULED" : "REVIEW",
      },
    });
    await mark(postId, "SAVE_DB", "DONE", "글 저장 완료");

    // 12. 발행
    await mark(postId, "PUBLISH", "RUNNING");
    if (options?.skipPublish || post.publishMode === "DRAFT") {
      await prisma.post.update({ where: { id: postId }, data: { status: "REVIEW" } });
      await mark(postId, "PUBLISH", "SKIPPED", "검토 필요 상태로 저장");
      return;
    }
    if (post.publishMode === "SCHEDULE") {
      await prisma.post.update({ where: { id: postId }, data: { status: "SCHEDULED" } });
      await mark(postId, "PUBLISH", "SKIPPED", "예약 발행 대기");
      return;
    }

    const wp = shop.wordpress;
    if (!wp?.connected) {
      await prisma.post.update({ where: { id: postId }, data: { status: "REVIEW" } });
      await mark(postId, "PUBLISH", "SKIPPED", "WordPress 미연결 — 검토 상태로 저장");
      return;
    }

    const result = await publishToWordpress({
      siteUrl: wp.siteUrl,
      username: wp.username,
      appPassword: wp.appPassword,
      title: finalTitle,
      content: finalBody.replace(/\n/g, "<br/>"),
      status: "publish",
    });
    await prisma.post.update({
      where: { id: postId },
      data: { status: "PUBLISHED", publishedAt: new Date(), wordpressUrl: result.link },
    });
    await mark(postId, "PUBLISH", "DONE", "WordPress 발행 완료", { link: result.link });
  } catch (error) {
    const message = error instanceof Error ? error.message : "알 수 없는 오류";
    await prisma.post.update({
      where: { id: postId },
      data: { status: "FAILED", errorMessage: message },
    });
    const running = await prisma.pipelineStep.findFirst({
      where: { postId, status: "RUNNING" },
    });
    if (running) {
      await mark(postId, running.key, "FAILED", message);
    }
    throw error;
  }
}

export async function publishSavedPost(postId: string) {
  const post = await prisma.post.findUniqueOrThrow({ where: { id: postId } });
  const shop = await prisma.shop.findUnique({
    where: { userId: post.userId },
    include: { wordpress: true },
  });

  if (post.publishMode === "SCHEDULE") {
    await prisma.post.update({ where: { id: postId }, data: { status: "SCHEDULED" } });
    return;
  }
  if (post.publishMode === "DRAFT") {
    await prisma.post.update({ where: { id: postId }, data: { status: "REVIEW" } });
    return;
  }

  const wp = shop?.wordpress;
  if (!wp?.connected) {
    await prisma.post.update({ where: { id: postId }, data: { status: "REVIEW" } });
    return;
  }

  const result = await publishToWordpress({
    siteUrl: wp.siteUrl,
    username: wp.username,
    appPassword: wp.appPassword,
    title: post.title ?? post.keyword,
    content: (post.body ?? "").replace(/\n/g, "<br/>"),
    status: "publish",
  });
  await prisma.post.update({
    where: { id: postId },
    data: { status: "PUBLISHED", publishedAt: new Date(), wordpressUrl: result.link },
  });
}

export async function seedPipelineSteps(postId: string) {
  await prisma.pipelineStep.createMany({
    data: PIPELINE_STEPS.map((s, i) => ({
      postId,
      key: s.key,
      order: i + 1,
      label: s.label,
      status: "PENDING",
    })),
  });
}

export const publishPostToChannel = publishSavedPost;
