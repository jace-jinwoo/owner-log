"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function EditorInner() {
  const router = useRouter();
  const postId = useSearchParams().get("postId");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [keyword, setKeyword] = useState("");
  const [pubOption, setPubOption] = useState("지금 발행");
  const [scheduleDate, setScheduleDate] = useState("");
  const [scheduleTime, setScheduleTime] = useState("10:00");
  const [seo, setSeo] = useState({ keyword: 90, length: 75, readability: 85 });
  const [publishing, setPublishing] = useState(false);
  const [wpConnected, setWpConnected] = useState(false);

  useEffect(() => {
    if (!postId) return;
    fetch(`/api/posts/${postId}`)
      .then((r) => r.json())
      .then(({ post }) => {
        setTitle(post.title ?? "");
        setContent(post.body ?? "");
        setKeyword(post.keyword);
        const scores = post.seoScore as { keyword?: number; length?: number; readability?: number } | null;
        if (scores) setSeo({ keyword: scores.keyword ?? 90, length: scores.length ?? 75, readability: scores.readability ?? 85 });
      });
    fetch("/api/wordpress")
      .then((r) => r.json())
      .then((d) => setWpConnected(Boolean(d.wordpress?.connected)));
  }, [postId]);

  async function saveDraft() {
    await fetch(`/api/posts/${postId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, body: content, publishMode: "DRAFT" }),
    });
  }

  async function publish() {
    setPublishing(true);
    await fetch(`/api/posts/${postId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        body: content,
        publishMode: pubOption === "예약 발행" ? "SCHEDULE" : pubOption === "임시 저장" ? "DRAFT" : "NOW",
        scheduledAt:
          pubOption === "예약 발행" && scheduleDate ? `${scheduleDate}T${scheduleTime}:00` : undefined,
      }),
    });
    if (pubOption === "임시 저장") {
      await saveDraft();
      setPublishing(false);
      router.push("/posts");
      return;
    }
    if (pubOption === "지금 발행") {
      await fetch(`/api/posts/${postId}/publish`, { method: "POST" });
    }
    setPublishing(false);
    router.push(`/publish-complete?postId=${postId}`);
  }

  return (
    <div className="flex h-[calc(100vh-56px)]">
      <div className="flex-1 overflow-y-auto px-10 py-8">
        <div className="mb-4 flex items-center gap-2 text-xs">
          <span className="font-semibold text-ink-muted">키워드:</span>
          <span className="rounded-full bg-primary-light px-2.5 py-0.5 font-bold text-primary">{keyword}</span>
        </div>
        <div className="mb-5 flex items-center gap-2.5 rounded-2xl border border-[#BBF7D0] bg-[#DCFCE7] px-4 py-3 text-[13px] font-bold text-[#166534]">
          ✓ 글이 완성됐어요! <span className="font-normal text-[#16A34A]">내용을 직접 수정할 수 있어요.</span>
        </div>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="mb-4 w-full border-none bg-transparent font-display text-[22px] font-extrabold outline-none"
        />
        <div className="mb-6 h-px bg-line" />
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="min-h-[480px] w-full resize-none border-none bg-transparent text-[15px] leading-[1.9] outline-none"
        />
      </div>
      <aside className="flex w-[300px] shrink-0 flex-col overflow-y-auto border-l border-line bg-white">
        <div className="p-6">
          <h3 className="mb-5 text-sm font-bold">발행 설정</h3>
          <div className="mb-5 rounded-[14px] border border-line p-4">
            <p className="mb-2 text-[11px] font-bold tracking-wide text-ink-muted uppercase">발행 채널</p>
            <p className="text-[13px] font-bold">WordPress</p>
            <p className={cn("text-[11px] font-semibold", wpConnected ? "text-success" : "text-ink-muted")}>
              {wpConnected ? "● 연결됨" : "○ 미연결 (검토 저장)"}
            </p>
          </div>
          <p className="mb-2.5 text-[11px] font-bold tracking-wide text-ink-muted uppercase">발행 방식</p>
          <div className="mb-5 flex flex-col gap-2">
            {["지금 발행", "예약 발행", "임시 저장"].map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setPubOption(opt)}
                className={cn(
                  "rounded-[10px] border-[1.5px] px-3.5 py-2.5 text-left text-[13px] font-semibold",
                  pubOption === opt ? "border-primary bg-primary-light text-primary" : "border-line text-ink-sub",
                )}
              >
                {opt}
              </button>
            ))}
          </div>
          {pubOption === "예약 발행" && (
            <div className="mb-5 space-y-2 rounded-xl border border-line bg-canvas p-4">
              <input type="date" className="h-9 w-full rounded-lg border border-line px-2.5 text-[13px]" value={scheduleDate} onChange={(e) => setScheduleDate(e.target.value)} />
              <input type="time" className="h-9 w-full rounded-lg border border-line px-2.5 text-[13px]" value={scheduleTime} onChange={(e) => setScheduleTime(e.target.value)} />
            </div>
          )}
          <div className="rounded-[14px] border border-line p-4">
            <p className="mb-3 text-[11px] font-bold tracking-wide text-ink-muted uppercase">SEO 점수</p>
            {[
              ["키워드 최적화", seo.keyword, "#10B981"],
              ["글 길이", seo.length, "#F59E0B"],
              ["가독성", seo.readability, "#10B981"],
            ].map(([label, score, color]) => (
              <div key={String(label)} className="mb-2.5">
                <div className="mb-1 flex justify-between text-xs">
                  <span className="text-ink-sub">{label}</span>
                  <span className="font-bold" style={{ color: String(color) }}>{score}</span>
                </div>
                <div className="h-1 overflow-hidden rounded-full bg-[#E5E7EB]">
                  <div className="h-full rounded-full" style={{ width: `${score}%`, background: String(color) }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-auto p-6">
          <Button variant="primary" size="lg" className="w-full" loading={publishing} onClick={publish}>
            {pubOption === "예약 발행" ? "예약 발행하기" : pubOption === "임시 저장" ? "임시 저장하기" : "블로그에 발행하기"}
          </Button>
        </div>
      </aside>
    </div>
  );
}

export default function PostEditorPage() {
  return (
    <Suspense>
      <EditorInner />
    </Suspense>
  );
}
