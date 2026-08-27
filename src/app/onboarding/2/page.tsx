"use client";

import { useRouter } from "next/navigation";
import { OnboardingFrame } from "@/components/onboarding-frame";
import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/input";
import { useOnboardingStore } from "@/store/onboarding";
import { cn } from "@/lib/utils";

const TARGET_TAGS = ["20대", "30대", "40대", "직장인", "가족", "커플", "학생", "지역 주민"];

export default function OnboardingDetailPage() {
  const router = useRouter();
  const store = useOnboardingStore();

  return (
    <OnboardingFrame current={1} title="우리 가게를 조금 더 알려주세요." desc="정보가 많을수록 AI가 더 우리 가게다운 글을 작성할 수 있어요.">
      <div className="flex flex-col gap-5">
        <div>
          <p className="mb-2 text-[13px] font-semibold text-ink-sub">대표 고객</p>
          <div className="flex flex-wrap gap-2">
            {TARGET_TAGS.map((tag) => {
              const on = store.targets.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() =>
                    store.set({
                      targets: on ? store.targets.filter((t) => t !== tag) : [...store.targets, tag],
                    })
                  }
                  className={cn(
                    "rounded-full border-[1.5px] px-3.5 py-1.5 text-[13px]",
                    on ? "border-primary bg-primary-light text-primary" : "border-line text-ink-sub",
                  )}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>
        <Field label="강점">
          <Input value={store.strength} onChange={(e) => store.set({ strength: e.target.value })} placeholder="예: 직접 로스팅한 원두, 넓은 공간" />
        </Field>
        <Field label="브랜드 스토리">
          <Textarea rows={3} value={store.story} onChange={(e) => store.set({ story: e.target.value })} placeholder="가게를 열게 된 이야기" />
        </Field>
        <Field label="전화번호">
          <Input value={store.phone} onChange={(e) => store.set({ phone: e.target.value })} placeholder="02-1234-5678" />
        </Field>
        <Field label="주차">
          <div className="flex gap-2">
            {["가능", "불가능", "별도 문의"].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => store.set({ parking: p })}
                className={cn(
                  "flex-1 rounded-[10px] border-[1.5px] py-2 text-[13px]",
                  store.parking === p ? "border-primary bg-primary-light text-primary" : "border-line",
                )}
              >
                {p}
              </button>
            ))}
          </div>
        </Field>
        <div className="flex gap-2">
          <Button className="flex-1" onClick={() => router.push("/onboarding/1")}>이전</Button>
          <Button variant="primary" className="flex-1" size="lg" onClick={() => router.push("/onboarding/3")}>다음</Button>
        </div>
      </div>
    </OnboardingFrame>
  );
}
