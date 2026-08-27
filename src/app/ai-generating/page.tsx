"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { Logo } from "@/components/brand";
import { PIPELINE_STEPS } from "@/lib/utils";
import { cn } from "@/lib/utils";

function GeneratingInner() {
  const router = useRouter();
  const postId = useSearchParams().get("postId");
  const [steps, setSteps] = useState<{ key: string; status: string; label: string; message?: string | null }[]>([]);

  useEffect(() => {
    if (!postId) return;
    let stop = false;
    async function poll() {
      const res = await fetch(`/api/posts/${postId}`);
      if (!res.ok) return;
      const { post } = await res.json();
      if (stop) return;
      setSteps(post.pipelineSteps);
      const done = ["REVIEW", "SCHEDULED", "PUBLISHED", "FAILED"].includes(post.status);
      const allSettled = post.pipelineSteps.every((s: { status: string }) => s.status !== "PENDING" && s.status !== "RUNNING");
      if (done || allSettled) {
        if (post.status === "FAILED") return;
        router.replace(`/post-editor?postId=${postId}`);
        return;
      }
      setTimeout(poll, 900);
    }
    poll();
    return () => {
      stop = true;
    };
  }, [postId, router]);

  const display = PIPELINE_STEPS.map((def) => steps.find((s) => s.key === def.key) ?? { key: def.key, status: "PENDING", label: def.label, message: def.sub });
  const completed = display.filter((s) => s.status === "DONE" || s.status === "SKIPPED").length;
  const pct = Math.round((completed / PIPELINE_STEPS.length) * 100);
  const activeIndex = display.findIndex((s) => s.status === "RUNNING" || s.status === "PENDING");

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8F9FD] px-6 py-10">
      <div className="mb-14">
        <Logo />
      </div>
      <div className="w-full max-w-[480px]">
        <div className="mb-9 flex justify-center">
          <div className="flex h-20 w-20 animate-pulse items-center justify-center rounded-full bg-primary-light text-2xl">✦</div>
        </div>
        <h2 className="mb-1.5 text-center font-display text-[22px] font-extrabold">우리 가게 정보를 분석하고 있어요</h2>
        <p className="mb-10 text-center text-sm leading-6 text-ink-muted">
          12단계 발행 파이프라인으로
          <br />
          우리 가게에 맞는 글을 작성하고 있어요.
        </p>
        <div className="mb-8 h-1.5 overflow-hidden rounded-full bg-[#E5E7EB]">
          <div className="h-full rounded-full bg-linear-to-r from-primary to-[#818CF8] transition-all duration-700" style={{ width: `${pct}%` }} />
        </div>
        <div className="flex flex-col gap-2.5">
          {display.map((s, i) => {
            const done = s.status === "DONE" || s.status === "SKIPPED";
            const active = s.status === "RUNNING" || (!done && i === activeIndex);
            const failed = s.status === "FAILED";
            return (
              <div
                key={s.key}
                className={cn(
                  "flex items-center gap-3.5 rounded-xl px-4 py-3",
                  active && "border border-primary/20 bg-primary-light",
                )}
              >
                <div
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                    done && "bg-[#DCFCE7] text-[#16A34A]",
                    active && "bg-primary text-white",
                    failed && "bg-[#FEE2E2] text-danger",
                    !done && !active && !failed && "bg-[#E5E7EB] text-ink-muted",
                  )}
                >
                  {done ? "✓" : i + 1}
                </div>
                <div>
                  <p className={cn("text-[13px]", done ? "font-bold text-[#16A34A]" : active ? "font-bold text-primary" : "font-medium text-ink-muted")}>
                    {PIPELINE_STEPS[i].label}
                  </p>
                  {active && <p className="text-xs text-primary">{PIPELINE_STEPS[i].sub}</p>}
                  {failed && <p className="text-xs text-danger">{s.message}</p>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function AIGeneratingPage() {
  return (
    <Suspense>
      <GeneratingInner />
    </Suspense>
  );
}
