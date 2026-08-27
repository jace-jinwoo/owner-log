"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useOnboardingStore } from "@/store/onboarding";

export default function OnboardingCompletePage() {
  const store = useOnboardingStore();
  const info = [
    ["가게명", store.name],
    ["업종", store.category],
    ["지역", store.region],
    ["대표 메뉴", store.menus.filter(Boolean).join(", ")],
    ["콘텐츠 스타일", `${store.vibe} / ${store.tone} / ${store.length}`],
  ];

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8F9FD] px-6 py-12">
      <div className="mb-7 flex h-20 w-20 items-center justify-center rounded-full bg-linear-to-br from-[#10B981] to-[#059669] text-3xl text-white shadow-[0_12px_40px_rgba(16,185,129,0.3)]">
        ✓
      </div>
      <h1 className="mb-3 text-center font-display text-[30px] font-extrabold">가게 정보 등록 완료!</h1>
      <p className="mb-9 text-center text-[15px] leading-6 text-ink-muted">
        이제 키워드 하나만 입력하면
        <br />
        우리 가게에 맞는 블로그 글을 만들 수 있어요.
      </p>
      <div className="mb-6 w-full max-w-[500px] overflow-hidden rounded-[20px] border border-line bg-white">
        <div className="bg-primary-light px-6 py-3.5 text-xs font-bold tracking-wide text-primary uppercase">
          등록된 가게 정보
        </div>
        {info.map(([l, v]) => (
          <div key={l} className="flex justify-between border-b border-line-light px-6 py-3 last:border-0">
            <span className="text-[13px] text-ink-muted">{l}</span>
            <span className="text-right text-[13px] font-semibold">{v || "-"}</span>
          </div>
        ))}
      </div>
      <Link href="/write" className="w-full max-w-[500px]">
        <Button variant="primary" size="lg" className="w-full">
          첫 글 만들어보기 →
        </Button>
      </Link>
    </div>
  );
}
