import Link from "next/link";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { BrandMark } from "@/components/brand";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { C } from "@/lib/tokens";

export default async function CompletePage({ params }: { params: Promise<{ id: string }> }) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) redirect("/login");
  const { id } = await params;
  const post = await prisma.post.findFirst({ where: { id, userId: session.user.id } });
  if (!post) notFound();

  return (
    <div className="flex min-h-[calc(100vh-56px)] flex-col items-center justify-center px-6 py-12" style={{ background: "#F8F9FD" }}>
      <BrandMark />
      <div className="mt-10 w-full max-w-[480px] text-center">
        <div
          className="mx-auto mb-7 flex h-[88px] w-[88px] items-center justify-center rounded-full text-4xl text-white"
          style={{ background: "linear-gradient(135deg, #10B981, #059669)" }}
        >
          ✓
        </div>
        <h1 className="mb-2 text-[30px] font-extrabold">블로그 발행 완료!</h1>
        <p className="mb-9 text-sm" style={{ color: C.textMuted }}>
          “{post.title || post.keyword}” 글이 저장·발행 처리됐어요.
        </p>
        <div className="mb-7 overflow-hidden rounded-[20px] border bg-white text-left" style={{ borderColor: C.border }}>
          {[
            ["발행 채널", post.wordpressUrl ? "WordPress" : "사장로그"],
            ["발행 시간", post.publishedAt?.toLocaleString("ko-KR") ?? "-"],
            ["글 제목", post.title ?? post.keyword],
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between border-b px-6 py-3.5 last:border-0" style={{ borderColor: C.borderLight }}>
              <span className="text-[13px]" style={{ color: C.textMuted }}>
                {label}
              </span>
              <span className="max-w-[60%] text-right text-[13px] font-semibold">{value}</span>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-2.5">
          {post.wordpressUrl && (
            <a
              href={post.wordpressUrl}
              className="rounded-[14px] py-3 text-sm font-bold text-white"
              style={{ background: "#03C75A" }}
            >
              발행된 글 보기
            </a>
          )}
          <Link href="/write" className="rounded-[14px] py-3 text-sm font-bold" style={{ background: C.primaryLight, color: C.primary }}>
            새로운 글 만들기
          </Link>
          <Link href="/posts" className="py-2 text-sm" style={{ color: C.textMuted }}>
            게시물 관리
          </Link>
        </div>
      </div>
    </div>
  );
}
