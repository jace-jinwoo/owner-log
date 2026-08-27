import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { StatusBadge } from "@/components/ui/card";
import Link from "next/link";
import { format } from "date-fns";

export default async function ScheduledPage() {
  const user = await requireUser();
  const posts = await prisma.post.findMany({
    where: { userId: user.id, status: "SCHEDULED" },
    orderBy: { scheduledAt: "asc" },
  });

  return (
    <div className="px-9 py-8">
      <h1 className="mb-1 font-display text-2xl font-extrabold">예약 발행</h1>
      <p className="mb-6 text-sm text-ink-muted">예약된 글은 설정한 시간에 자동으로 발행됩니다.</p>
      <div className="overflow-hidden rounded-[20px] border border-line bg-white">
        {posts.length === 0 && <p className="px-6 py-10 text-sm text-ink-muted">예약된 글이 없어요.</p>}
        {posts.map((p) => (
          <Link key={p.id} href={`/posts/${p.id}`} className="flex items-center justify-between border-b border-line-light px-6 py-4 last:border-0 hover:bg-canvas">
            <div>
              <p className="font-semibold">{p.title ?? p.keyword}</p>
              <p className="text-xs text-ink-muted">
                {p.scheduledAt ? format(p.scheduledAt, "yyyy.MM.dd HH:mm") : "시간 미정"}
              </p>
            </div>
            <StatusBadge status={p.status} />
          </Link>
        ))}
      </div>
    </div>
  );
}
