"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { C } from "@/lib/tokens";

const STEPS = ["글 생성 완료", "콘텐츠 검증 완료", "발행 채널 연결", "게시물 생성", "발행 완료"];

export default function PublishingPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    let idx = 0;
    const tick = async () => {
      if (idx === 2) {
        await fetch(`/api/posts/${id}/publish`, { method: "POST" });
      }
      if (idx >= STEPS.length) {
        router.push(`/posts/${id}/complete`);
        return;
      }
      setCurrent(idx);
      idx += 1;
      setTimeout(tick, 700);
    };
    tick();
  }, [id, router]);

  return (
    <div className="flex min-h-[calc(100vh-56px)] items-center justify-center p-8">
      <div className="w-full max-w-md">
        <h2 className="mb-2 text-center text-2xl font-extrabold">글을 발행하고 있습니다.</h2>
        <p className="mb-10 text-center text-sm" style={{ color: C.textMuted }}>
          잠시만 기다려주세요
        </p>
        <div className="space-y-4 rounded-2xl border bg-white p-6" style={{ borderColor: C.border }}>
          {STEPS.map((label, idx) => {
            const done = idx < current;
            const active = idx === current;
            return (
              <div key={label} className="flex items-center gap-4">
                <div
                  className="flex h-7 w-7 items-center justify-center rounded-full text-xs"
                  style={{
                    background: done ? "#D1FAE5" : active ? "#EEF2FF" : "transparent",
                    border: done || active ? "none" : "2px solid #E5E7EB",
                    color: done ? "#059669" : C.primary,
                  }}
                >
                  {done ? "✓" : active ? "●" : ""}
                </div>
                <span
                  className="text-sm font-medium"
                  style={{ color: done ? "#059669" : active ? C.primary : "#D1D5DB" }}
                >
                  {label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
