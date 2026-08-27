import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { StatusBadge } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default async function PostDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const { id } = await params;
  const post = await prisma.post.findFirst({
    where: { id, userId: user.id },
    include: { pipelineSteps: { orderBy: { order: "asc" } } },
  });
  if (!post) notFound();

  return (
    <div className="mx-auto max-w-[720px] px-8 py-8">
      <div className="mb-4 flex items-center gap-3">
        <StatusBadge status={post.status} />
        <span className="text-xs text-ink-muted">키워드: {post.keyword}</span>
      </div>
      <h1 className="mb-6 font-display text-2xl font-extrabold">{post.title ?? post.keyword}</h1>
      <article className="mb-8 whitespace-pre-wrap text-[15px] leading-8 text-ink-sub">{post.body}</article>
      <div className="mb-8 rounded-2xl border border-line bg-white p-5">
        <p className="mb-3 text-sm font-bold">발행 파이프라인</p>
        <ol className="space-y-1.5 text-[13px]">
          {post.pipelineSteps.map((s) => (
            <li key={s.key} className="flex justify-between">
              <span>
                {s.order}. {s.label}
              </span>
              <span className="text-ink-muted">{s.status}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="flex gap-2">
        <Link href={`/post-editor?postId=${post.id}`}>
          <Button variant="primary">수정</Button>
        </Link>
        {post.wordpressUrl && (
          <a href={post.wordpressUrl} target="_blank">
            <Button>WordPress에서 보기</Button>
          </a>
        )}
      </div>
    </div>
  );
}
