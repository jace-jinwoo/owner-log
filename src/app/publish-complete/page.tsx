"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/brand";

function Inner() {
  const postId = useSearchParams().get("postId");
  const [post, setPost] = useState<{ title?: string; publishedAt?: string; wordpressUrl?: string; status?: string } | null>(null);

  useEffect(() => {
    if (!postId) return;
    fetch(`/api/posts/${postId}`)
      .then((r) => r.json())
      .then((d) => setPost(d.post));
  }, [postId]);

  const published = post?.status === "PUBLISHED";

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8F9FD] px-6 py-12">
      <div className="absolute top-7 left-8">
        <Logo />
      </div>
      <div className="mb-7 flex h-[88px] w-[88px] items-center justify-center rounded-full bg-linear-to-br from-[#10B981] to-[#059669] text-4xl text-white shadow-[0_16px_48px_rgba(16,185,129,0.35)]">
        ✓
      </div>
      <h1 className="mb-2.5 font-display text-[30px] font-extrabold">
        {published ? "블로그 발행 완료!" : "글이 준비됐어요!"}
      </h1>
      <p className="mb-9 text-center text-sm leading-6 text-ink-muted">
        {published ? "WordPress에 성공적으로 발행됐어요." : "WordPress가 연결되지 않아 검토 상태로 저장했어요."}
      </p>
      <div className="mb-7 w-full max-w-[480px] overflow-hidden rounded-[20px] border border-line bg-white text-left">
        {[
          ["발행 채널", "WordPress"],
          ["글 제목", post?.title ?? "-"],
          ["상태", published ? "발행 완료" : "검토 필요"],
        ].map(([l, v]) => (
          <div key={l} className="flex justify-between border-b border-line-light px-6 py-3.5 last:border-0">
            <span className="text-[13px] text-ink-muted">{l}</span>
            <span className="max-w-[60%] text-right text-[13px] font-semibold">{v}</span>
          </div>
        ))}
      </div>
      <div className="flex w-full max-w-[480px] flex-col gap-2.5">
        {post?.wordpressUrl && (
          <a href={post.wordpressUrl} target="_blank" className="flex items-center justify-center rounded-[14px] bg-[#03C75A] py-3 text-sm font-bold text-white">
            발행된 글 보기
          </a>
        )}
        <Link href="/write">
          <Button variant="primary" size="lg" className="w-full bg-primary-light text-primary shadow-none">
            새로운 글 만들기
          </Button>
        </Link>
        <Link href="/posts" className="text-center text-[13px] text-ink-muted">
          게시물 관리
        </Link>
      </div>
    </div>
  );
}

export default function PublishCompletePage() {
  return (
    <Suspense>
      <Inner />
    </Suspense>
  );
}
