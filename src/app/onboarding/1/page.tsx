"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { OnboardingFrame } from "@/components/onboarding-frame";
import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/input";
import { useOnboardingStore } from "@/store/onboarding";

const CATEGORIES = ["카페", "음식점", "미용실", "병원", "학원", "쇼핑몰", "기타"];

export default function OnboardingBasicPage() {
  const router = useRouter();
  const store = useOnboardingStore();
  const [menus, setMenus] = useState(store.menus.length ? store.menus : [""]);

  return (
    <OnboardingFrame current={0} title="먼저, 가게 정보를 알려주세요." desc="한 번만 등록하면 앞으로 블로그 글을 작성할 때 자동으로 활용해요.">
      <div className="flex flex-col gap-5">
        <Field label="가게 이름">
          <Input value={store.name} onChange={(e) => store.set({ name: e.target.value })} placeholder="예: 위례 카페 OOO" />
        </Field>
        <Field label="업종">
          <select
            value={store.category}
            onChange={(e) => store.set({ category: e.target.value })}
            className="h-[42px] w-full rounded-[10px] border-[1.5px] border-line bg-white px-3.5 text-sm"
          >
            <option value="">업종을 선택하세요</option>
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </Field>
        <Field label="지역">
          <Input value={store.region} onChange={(e) => store.set({ region: e.target.value })} placeholder="예: 서울 송파구 위례" />
        </Field>
        <Field label="가게 소개">
          <Textarea rows={3} value={store.intro} onChange={(e) => store.set({ intro: e.target.value })} placeholder="우리 가게가 어떤 곳인지 자유롭게 소개해주세요." />
        </Field>
        <div>
          <p className="mb-1.5 text-[13px] font-medium text-ink-sub">대표 메뉴 / 상품</p>
          {menus.map((m, i) => (
            <Input
              key={i}
              className="mb-2"
              value={m}
              placeholder={i === 0 ? "예: 아메리카노" : "메뉴 추가..."}
              onChange={(e) => {
                const next = [...menus];
                next[i] = e.target.value;
                if (i === menus.length - 1 && e.target.value) next.push("");
                setMenus(next);
                store.set({ menus: next });
              }}
            />
          ))}
        </div>
        <Button
          variant="primary"
          size="lg"
          className="w-full"
          disabled={!store.name || !store.category || !store.region}
          onClick={() => router.push("/onboarding/2")}
        >
          다음
        </Button>
      </div>
    </OnboardingFrame>
  );
}
