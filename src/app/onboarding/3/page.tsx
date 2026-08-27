"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { OnboardingFrame } from "@/components/onboarding-frame";
import { Button } from "@/components/ui/button";
import { Field, Textarea } from "@/components/ui/input";
import { useOnboardingStore } from "@/store/onboarding";
import { cn } from "@/lib/utils";

const VIBES = [
  { key: "friendly", label: "친근한", desc: "따뜻하고 편한 느낌" },
  { key: "pro", label: "전문적인", desc: "신뢰감 있는 정보 중심" },
  { key: "emotional", label: "감성적인", desc: "분위기 있는 감성 표현" },
  { key: "plain", label: "담백한", desc: "군더더기 없이 깔끔하게" },
];

export default function OnboardingStylePage() {
  const router = useRouter();
  const store = useOnboardingStore();
  const [loading, setLoading] = useState(false);

  async function finish() {
    setLoading(true);
    const res = await fetch("/api/onboarding", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(store),
    });
    setLoading(false);
    if (!res.ok) return;
    router.push("/onboarding/complete");
  }

  return (
    <OnboardingFrame current={2} title="어떤 느낌의 글을 원하시나요?" desc="앞으로 작성되는 모든 글에 기본적으로 적용됩니다.">
      <div className="flex flex-col gap-7">
        <div>
          <p className="mb-3 text-[13px] font-bold text-ink-sub">글의 분위기</p>
          <div className="grid grid-cols-2 gap-2.5">
            {VIBES.map((v) => (
              <button
                key={v.key}
                type="button"
                onClick={() => store.set({ vibe: v.key })}
                className={cn(
                  "rounded-[14px] border-[1.5px] p-4 text-left",
                  store.vibe === v.key ? "border-primary bg-primary-light" : "border-line",
                )}
              >
                <p className="font-bold">{v.label}</p>
                <p className="text-xs text-ink-muted">{v.desc}</p>
              </button>
            ))}
          </div>
        </div>
        <Field label="말투">
          <div className="flex gap-2">
            {["해요체", "합니다체"].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => store.set({ tone: t })}
                className={cn(
                  "flex-1 rounded-[10px] border-[1.5px] py-2 text-[13px]",
                  store.tone === t ? "border-primary bg-primary-light text-primary" : "border-line",
                )}
              >
                {t}
              </button>
            ))}
          </div>
        </Field>
        <Field label="글 길이">
          <div className="flex gap-2">
            {["짧게", "보통", "길게"].map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => store.set({ length: l })}
                className={cn(
                  "flex-1 rounded-[10px] border-[1.5px] py-2 text-[13px]",
                  store.length === l ? "border-primary bg-primary-light text-primary" : "border-line",
                )}
              >
                {l}
              </button>
            ))}
          </div>
        </Field>
        <Field label="쓰지 않았으면 하는 표현">
          <Textarea rows={2} value={store.forbidden} onChange={(e) => store.set({ forbidden: e.target.value })} placeholder="과장된 표현 금지, 없는 메뉴 생성 금지" />
        </Field>
        <div className="flex gap-2">
          <Button className="flex-1" onClick={() => router.push("/onboarding/2")}>이전</Button>
          <Button variant="primary" className="flex-1" size="lg" loading={loading} onClick={finish}>
            등록 완료
          </Button>
        </div>
      </div>
    </OnboardingFrame>
  );
}
