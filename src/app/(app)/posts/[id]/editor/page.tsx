"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { C } from "@/lib/tokens";

type Post = {
  id: string;
  title?: string;
  keyword: string;
  body?: string;
  bodyMarkdown?: string;
  seoTitle?: string;
  seoDescription?: string;
  tags: string[];
  status: string;
};

export default function EditorPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [post, setPost] = useState<Post | null>(null);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch(`/api/posts/${id}`)
      .then((r) => r.json())
      .then(({ post }) => {
        setPost(post);
        setTitle(post.title ?? post.keyword);
        setBody(post.body ?? post.bodyMarkdown ?? "");
      });
  }, [id]);

  async function save() {
    setSaving(true);
    await fetch(`/api/posts/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, body }),
    });
    setSaving(false);
  }

  async function publish() {
    await save();
    router.push(`/posts/${id}/publishing`);
  }

  if (!post) return <p className="p-10 text-sm">불러오는 중...</p>;

  return (
    <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-6 px-8 py-8 lg:grid-cols-[1fr_280px]">
      <div>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="mb-4 w-full border-0 bg-transparent text-[28px] font-extrabold outline-none"
        />
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          className="article-body min-h-[520px] w-full rounded-2xl border bg-white p-6 text-sm leading-7"
          style={{ borderColor: C.border }}
        />
      </div>
      <aside className="rounded-2xl border bg-white p-5" style={{ borderColor: C.border }}>
        <p className="mb-3 text-[11px] font-bold tracking-wide uppercase" style={{ color: C.textMuted }}>
          발행 정보
        </p>
        <p className="mb-2 text-sm">
          키워드 · {post.keyword}
        </p>
        <p className="mb-4 text-sm" style={{ color: C.textSub }}>
          {(post.tags ?? []).join(", ") || "태그 생성됨"}
        </p>
        <p className="mb-6 text-xs" style={{ color: C.textMuted }}>
          {post.seoDescription}
        </p>
        <div className="flex flex-col gap-2">
          <button onClick={save} className="rounded-xl border py-2.5 text-sm font-semibold" style={{ borderColor: C.border }}>
            {saving ? "저장 중" : "임시 저장"}
          </button>
          <button onClick={publish} className="rounded-xl py-2.5 text-sm font-bold text-white" style={{ background: C.primary }}>
            발행하기
          </button>
          <button onClick={() => router.push("/write")} className="py-2 text-sm" style={{ color: C.textMuted }}>
            다시 생성
          </button>
        </div>
      </aside>
    </div>
  );
}
