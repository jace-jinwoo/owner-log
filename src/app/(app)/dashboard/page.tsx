import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requirePageUser } from "@/lib/session";
import { yearMonth } from "@/lib/utils";
import { StatusBadge } from "@/components/ui/card";
import { format } from "date-fns";

export default async function DashboardPage() {
  const user = await requirePageUser();
  const ym = yearMonth();
  const [shop, sub, usage, posts] = await Promise.all([
    prisma.shop.findUnique({ where: { userId: user.id } }),
    prisma.subscription.findUnique({ where: { userId: user.id } }),
    prisma.usageMonth.findUnique({ where: { userId_yearMonth: { userId: user.id, yearMonth: ym } } }),
    prisma.post.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" }, take: 4 }),
  ]);
  const quota = sub?.monthlyQuota ?? 5;
  const used = usage?.used ?? 0;
  const published = await prisma.post.count({ where: { userId: user.id, status: "PUBLISHED" } });
  const scheduled = await prisma.post.count({ where: { userId: user.id, status: "SCHEDULED" } });

  const stats = [
    { label: "이번 달 작성", value: String(used), color: "bg-primary-light" },
    { label: "발행 완료", value: String(published), color: "bg-[#DCFCE7]" },
    { label: "예약 발행", value: String(scheduled), color: "bg-[#FEF3C7]" },
    { label: "남은 작성량", value: String(Math.max(0, quota - used)), color: "bg-[#EEF2FF]" },
  ];

  return (
    <div className="mx-auto max-w-[860px] px-9 py-8">
      <h1 className="mb-1 font-display text-2xl font-extrabold">안녕하세요, {user.name || "사장님"} 👋</h1>
      <p className="mb-7 text-sm text-ink-muted">오늘도 블로그 운영을 간단하게 시작해보세요.</p>

      <div className="relative mb-6 overflow-hidden rounded-[20px] bg-linear-to-br from-sidebar via-[#2D2A6E] to-[#3A37A0] px-8 py-7">
        <div className="relative flex items-center justify-between gap-6">
          <div>
            <div className="mb-3 inline-flex rounded-full bg-primary/40 px-3 py-1 text-[11px] font-bold text-[#C7D2FE]">AI 글 작성</div>
            <h2 className="mb-1.5 font-display text-xl font-extrabold text-white">새로운 글 만들기</h2>
            <p className="text-[13px] leading-6 text-[#A5B4FC]">키워드를 입력하면 AI가 우리 가게에 맞는 글을 작성해드려요.</p>
          </div>
          <Link href="/write" className="shrink-0 rounded-[14px] bg-primary px-6 py-3 text-sm font-bold text-white shadow-[0_4px_20px_rgba(91,80,232,0.4)]">
            글 만들기
          </Link>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-4 gap-3.5">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-line bg-white p-5">
            <div className={`mb-3 h-9 w-9 rounded-[10px] ${s.color}`} />
            <p className="mb-1 text-[11px] font-semibold text-ink-muted">{s.label}</p>
            <p className="font-display text-[28px] leading-none font-extrabold">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-[20px] border border-line bg-white">
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <h3 className="text-[15px] font-bold">최근 작성한 글</h3>
          <Link href="/posts" className="text-[13px] font-semibold text-primary">전체 보기 →</Link>
        </div>
        {posts.length === 0 && <p className="px-6 py-8 text-sm text-ink-muted">아직 작성한 글이 없어요.</p>}
        {posts.map((post) => (
          <Link key={post.id} href={`/posts/${post.id}`} className="flex items-center justify-between border-b border-line-light px-6 py-3.5 last:border-0 hover:bg-canvas">
            <div>
              <p className="mb-0.5 text-sm font-semibold">{post.title ?? post.keyword}</p>
              <p className="text-xs text-ink-muted">{format(post.createdAt, "yyyy.MM.dd")}</p>
            </div>
            <StatusBadge status={post.status} />
          </Link>
        ))}
      </div>

      {!shop && (
        <div className="mt-6 rounded-2xl border border-primary/20 bg-primary-light px-5 py-4 text-sm">
          가게 정보가 아직 없어요.{" "}
          <Link href="/onboarding/1" className="font-bold text-primary underline">지금 등록하기</Link>
        </div>
      )}
    </div>
  );
}
