"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";

const RECOMMENDED = ["위례 카페", "남위례역 카페", "위례 데이트", "위례 디저트 맛집", "위례 소금빵"];

export default function WritePage() {
  const router = useRouter();
  const [keyword, setKeyword] = useState("");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [vibe, setVibe] = useState("친근한");
  const [length, setLength] = useState("보통");
  const [target, setTarget] = useState("");
  const [menu, setMenu] = useState("");
  const [extra, setExtra] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit() {
    if (!keyword.trim()) return;
    setLoading(true);
    setError("");
    const res = await fetch("/api/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        keyword,
        vibe,
        length,
        targetAudience: target,
        highlightMenu: menu,
        extraNotes: extra,
        publishMode: "DRAFT",
      }),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) {
      setError(data.error ?? "생성 요청에 실패했어요.");
      return;
    }
    router.push(`/ai-generating?postId=${data.postId}`);
  }

  return (
    <div className="mx-auto max-w-[720px] px-9 py-10">
      <h1 className="mb-1.5 font-display text-[26px] font-extrabold tracking-tight">어떤 글을 작성할까요?</h1>
      <p className="mb-9 text-sm text-ink-muted">키워드만 입력하면 AI가 우리 가게에 맞는 글을 작성해드려요.</p>

      <div className="mb-4 rounded-[20px] border-[1.5px] border-line bg-white px-8 py-7 shadow-[0_4px_32px_rgba(0,0,0,0.06)]">
        <label className="mb-2.5 block text-[13px] font-bold text-ink-sub">키워드를 입력해주세요.</label>
        <input
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
          placeholder="예: 위례 카페 추천"
          className={cn(
            "h-[60px] w-full rounded-[14px] border-2 px-5 text-lg font-medium outline-none",
            keyword ? "border-primary shadow-[0_0_0_4px_#EEEDFD]" : "border-line",
          )}
        />
        <p className="mt-4 mb-2 text-xs font-medium text-ink-muted">추천 키워드</p>
        <div className="flex flex-wrap gap-2">
          {RECOMMENDED.map((kw) => (
            <button
              key={kw}
              type="button"
              onClick={() => setKeyword(kw)}
              className={cn(
                "rounded-full border-[1.5px] px-3.5 py-1.5 text-[13px]",
                keyword === kw ? "border-primary bg-primary-light text-primary" : "border-line bg-[#F9FAFB] text-ink-sub",
              )}
            >
              {kw}
            </button>
          ))}
        </div>
        <div className="mt-4.5 flex items-center gap-2.5 rounded-xl border border-line-light bg-[#F8F9FD] px-4 py-3 text-xs text-ink-sub">
          가게 정보가 자동으로 적용돼요.{" "}
          <Link href="/shop-info" className="font-semibold text-primary">수정하기</Link>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setShowAdvanced(!showAdvanced)}
        className="mb-4 flex w-full items-center justify-between rounded-xl border border-line bg-white px-5 py-3 text-[13px] font-semibold text-ink-sub"
      >
        상세 설정 (선택사항)
        <span>{showAdvanced ? "▲" : "▼"}</span>
      </button>

      {showAdvanced && (
        <div className="mb-5 flex flex-col gap-5 rounded-2xl border border-line bg-white px-7 py-6">
          <div>
            <p className="mb-2 text-[13px] font-semibold text-ink-sub">글 스타일</p>
            <div className="flex flex-wrap gap-2">
              {["친근한", "전문적인", "감성적인", "담백한"].map((v) => (
                <button key={v} type="button" onClick={() => setVibe(v)} className={cn("rounded-full border-[1.5px] px-4 py-1.5 text-[13px]", vibe === v ? "border-primary bg-primary-light text-primary" : "border-line")}>
                  {v}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-2 text-[13px] font-semibold text-ink-sub">글 길이</p>
            <div className="flex gap-2">
              {["짧게", "보통", "길게"].map((l) => (
                <button key={l} type="button" onClick={() => setLength(l)} className={cn("flex-1 rounded-[10px] border-[1.5px] py-2 text-[13px]", length === l ? "border-primary bg-primary-light text-primary" : "border-line")}>
                  {l}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3.5">
            <div>
              <p className="mb-1.5 text-[13px] font-semibold text-ink-sub">타겟 고객</p>
              <input className="h-[38px] w-full rounded-lg border-[1.5px] border-line px-3 text-[13px]" value={target} onChange={(e) => setTarget(e.target.value)} placeholder="예: 30대 직장인" />
            </div>
            <div>
              <p className="mb-1.5 text-[13px] font-semibold text-ink-sub">강조할 메뉴</p>
              <input className="h-[38px] w-full rounded-lg border-[1.5px] border-line px-3 text-[13px]" value={menu} onChange={(e) => setMenu(e.target.value)} placeholder="예: 크림라떼" />
            </div>
          </div>
          <div>
            <p className="mb-1.5 text-[13px] font-semibold text-ink-sub">추가 요청사항</p>
            <textarea className="w-full rounded-lg border-[1.5px] border-line p-3 text-[13px]" rows={2} value={extra} onChange={(e) => setExtra(e.target.value)} placeholder="특별히 강조하거나 포함하고 싶은 내용" />
          </div>
        </div>
      )}

      {error && <p className="mb-3 text-sm text-danger">{typeof error === "string" ? error : "요청을 확인해 주세요."}</p>}
      <Button variant="primary" size="lg" className="w-full text-[15px]" disabled={!keyword.trim()} loading={loading} onClick={submit}>
        AI로 글 만들기 ✦
      </Button>
    </div>
  );
}
