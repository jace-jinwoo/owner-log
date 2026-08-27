"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export default function PostEditorPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const [id, setId] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [keyword, setKeyword] = useState("");
  const [mode, setMode] = useState<"now" | "schedule" | "draft">("now");
  const [when, setWhen] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    void params.then(async (p) => {
      setId(p.id);
      const res = await fetch(`/api/posts/${p.id}`);
      const json = await res.json();
      setTitle(json.post.title ?? "");
      setBody(json.post.body ?? json.post.bodyMarkdown ?? "");
      setKeyword(json.post.keyword ?? "");
    });
  }, [params]);

  async function save(nextMode: typeof mode) {
    setBusy(true);
    await fetch(`/api/posts/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, body }),
    });
    if (nextMode === "draft") {
      setBusy(false);
      router.push("/posts");
      return;
    }
    if (nextMode === "schedule") {
      await fetch(`/api/posts/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, body, publishMode: "SCHEDULE", scheduledAt: when }),
      });
      router.push("/scheduled");
      return;
    }
    await fetch(`/api/posts/${id}/publish`, { method: "POST" });
    router.push(`/publish-complete?postId=${id}`);
  }

  return (
    <div className="flex h-[calc(100vh-56px)]">
      <div className="flex-1 overflow-y-auto px-10 py-8">
        <div className="mb-4 flex items-center gap-2">
          <span className="text-xs text-muted">키워드:</span>
          <span className="rounded-full bg-primary-light px-2.5 py-1 text-xs font-bold text-primary">{keyword}</span>
        </div>
        <div className="mb-5 flex items-center gap-2 rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-[13px] font-bold text-green-800">
          글이 완성됐어요! 내용을 직접 수정할 수 있어요.
        </div>
        <input className="mb-4 w-full bg-transparent font-display text-[22px] font-extrabold outline-none" value={title} onChange={(e) => setTitle(e.target.value)} />
        <textarea className="min-h-[480px] w-full resize-y rounded-2xl border border-line bg-white p-5 text-sm leading-7 text-ink-sub outline-none" value={body} onChange={(e) => setBody(e.target.value)} />
      </div>
      <aside className="w-[280px] shrink-0 border-l border-line bg-white p-5">
        <p className="mb-3 text-[13px] font-bold">발행</p>
        {(["now", "schedule", "draft"] as const).map((m) => (
          <button key={m} onClick={() => setMode(m)} className={`mb-2 w-full rounded-xl border px-3 py-2 text-left text-[13px] ${mode === m ? "border-primary bg-primary-light text-primary" : "border-line"}`}>
            {m === "now" ? "지금 발행" : m === "schedule" ? "예약 발행" : "임시 저장"}
          </button>
        ))}
        {mode === "schedule" && (
          <input type="datetime-local" className="mb-3 w-full rounded-lg border border-line px-2 py-2 text-sm" value={when} onChange={(e) => setWhen(e.target.value)} />
        )}
        <Button className="mt-2 w-full" disabled={busy} onClick={() => void save(mode)}>
          {busy ? "처리 중..." : mode === "now" ? "발행하기" : mode === "schedule" ? "예약하기" : "저장"}
        </Button>
      </aside>
    </div>
  );
}
