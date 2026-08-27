"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { StatusBadge } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const FILTERS = ["전체", "GENERATING", "REVIEW", "SCHEDULED", "PUBLISHED", "FAILED"] as const;
const LABELS: Record<string, string> = {
  전체: "전체",
  GENERATING: "생성 중",
  REVIEW: "검토 필요",
  SCHEDULED: "예약됨",
  PUBLISHED: "발행 완료",
  FAILED: "발행 실패",
};

type Post = {
  id: string;
  title: string | null;
  keyword: string;
  status: string;
  createdAt: string;
  publishedAt: string | null;
};

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("전체");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("/api/posts")
      .then((r) => r.json())
      .then((d) => setPosts(d.posts ?? []));
  }, []);

  const filtered = posts.filter((p) => {
    const ok1 = filter === "전체" || p.status === filter;
    const t = (p.title ?? p.keyword).toLowerCase();
    return ok1 && t.includes(search.toLowerCase());
  });

  return (
    <div className="px-8 py-7">
      <div className="mb-5 flex items-center justify-between">
        <h1 className="font-display text-2xl font-extrabold">게시물</h1>
        <Link href="/write">
          <Button variant="primary">새 글 만들기</Button>
        </Link>
      </div>
      <div className="mb-4 flex flex-wrap items-center gap-2.5">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="제목 검색..."
          className="h-9 w-[220px] rounded-[10px] border-[1.5px] border-line px-3 text-[13px]"
        />
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`rounded-full px-3 py-1.5 text-[12px] font-semibold ${filter === f ? "bg-primary text-white" : "bg-white text-ink-sub border border-line"}`}
          >
            {LABELS[f]}
          </button>
        ))}
      </div>
      <div className="overflow-hidden rounded-[20px] border border-line bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-canvas text-[11px] font-bold tracking-wide text-ink-muted uppercase">
            <tr>
              <th className="px-4 py-3">제목</th>
              <th className="px-4 py-3">상태</th>
              <th className="px-4 py-3">생성일</th>
              <th className="px-4 py-3">발행일</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} className="border-t border-line-light">
                <td className="px-4 py-3 font-semibold">{p.title ?? p.keyword}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={p.status} />
                </td>
                <td className="px-4 py-3 text-ink-muted">{p.createdAt.slice(0, 10)}</td>
                <td className="px-4 py-3 text-ink-muted">{p.publishedAt?.slice(0, 10) ?? "—"}</td>
                <td className="px-4 py-3">
                  <Link href={`/posts/${p.id}`} className="text-[13px] font-semibold text-primary">
                    보기
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <p className="px-4 py-10 text-center text-sm text-ink-muted">게시물이 없어요.</p>}
      </div>
    </div>
  );
}
