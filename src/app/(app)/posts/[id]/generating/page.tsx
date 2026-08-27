"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandMark } from "@/components/brand";
import { PIPELINE_STEPS } from "@/lib/utils";
import { C } from "@/lib/tokens";

type Step = { key: string; label: string; status: string; message?: string | null };

export default function GeneratingPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [steps, setSteps] = useState<Step[]>(
    PIPELINE_STEPS.map((s) => ({ key: s.key, label: s.label, status: "PENDING" })),
  );
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    async function poll() {
      const res = await fetch(`/api/posts/${id}`);
      if (!res.ok) return;
      const { post } = await res.json();
      if (cancelled) return;
      if (Array.isArray(post.pipelineSteps) && post.pipelineSteps.length) {
        setSteps(post.pipelineSteps);
      }
      if (post.status === "FAILED") {
        setError(post.errorMessage ?? "생성에 실패했습니다.");
        return;
      }
      if (["REVIEW", "PUBLISHED", "SCHEDULED", "DRAFT"].includes(post.status)) {
        router.push(`/posts/${id}/edit`);
        return;
      }
      setTimeout(poll, 900);
    }
    poll();
    return () => {
      cancelled = true;
    };
  }, [id, router]);

  const doneCount = steps.filter((l) => l.status === "DONE" || l.status === "SKIPPED").length;
  const pct = Math.round((doneCount / PIPELINE_STEPS.length) * 100);

  return (
    <div className="flex min-h-[calc(100vh-56px)] flex-col items-center justify-center px-6 py-10" style={{ background: "#F8F9FD" }}>
      <BrandMark />
      <div className="mt-12 w-full max-w-[480px]">
        <h2 className="mb-1.5 text-center text-[22px] font-extrabold">우리 가게 정보를 분석하고 있어요</h2>
        <p className="mb-10 text-center text-sm leading-relaxed" style={{ color: C.textMuted }}>
          12단계 발행 파이프라인으로 글을 만들고 있어요.
        </p>
        <div className="mb-8 h-1.5 overflow-hidden rounded-full bg-gray-200">
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${C.primary}, #818CF8)` }}
          />
        </div>
        <div className="flex flex-col gap-2.5">
          {steps.map((s, i) => {
            const done = s.status === "DONE" || s.status === "SKIPPED";
            const active = s.status === "RUNNING";
            const failed = s.status === "FAILED";
            return (
              <div
                key={s.key}
                className="flex items-center gap-3.5 rounded-xl px-4 py-3"
                style={{
                  background: active ? C.primaryLight : "transparent",
                  border: active ? "1px solid rgba(91,80,232,0.2)" : "1px solid transparent",
                }}
              >
                <div
                  className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold"
                  style={{
                    background: failed ? "#DC2626" : done ? "#16A34A" : active ? C.primary : "#E5E7EB",
                    color: done || active || failed ? "#fff" : "#9CA3AF",
                  }}
                >
                  {done ? "✓" : i + 1}
                </div>
                <div>
                  <p
                    className="text-[13px] font-semibold"
                    style={{ color: failed ? "#DC2626" : done ? "#16A34A" : active ? C.primary : C.textMuted }}
                  >
                    {s.label}
                  </p>
                  {(active || s.message) && (
                    <p className="text-xs" style={{ color: C.primary }}>
                      {s.message || PIPELINE_STEPS[i]?.sub}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        {error && <p className="mt-6 text-center text-sm text-red-600">{error}</p>}
      </div>
    </div>
  );
}
