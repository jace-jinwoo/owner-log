import { cn } from "@/lib/utils";

export function Card({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("rounded-[20px] border border-line bg-white", className)}
      {...props}
    />
  );
}

export function Badge({
  children,
  tone = "neutral",
}: {
  children: React.ReactNode;
  tone?: "success" | "warn" | "danger" | "info" | "neutral" | "primary";
}) {
  const map = {
    success: "bg-[#DCFCE7] text-[#166534]",
    warn: "bg-[#FEF3C7] text-[#92400E]",
    danger: "bg-[#FEE2E2] text-[#991B1B]",
    info: "bg-[#E0E7FF] text-[#3730A3]",
    primary: "bg-primary-light text-primary",
    neutral: "bg-[#F3F4F6] text-[#374151]",
  } as const;
  return (
    <span className={cn("inline-flex rounded-full px-2.5 py-1 text-[11px] font-bold", map[tone])}>
      {children}
    </span>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const tone =
    status === "PUBLISHED" || status === "발행 완료"
      ? "success"
      : status === "SCHEDULED" || status === "예약됨"
        ? "warn"
        : status === "FAILED" || status === "발행 실패"
          ? "danger"
          : status === "REVIEW" || status === "검토 필요"
            ? "warn"
            : status === "GENERATING" || status === "생성 중"
              ? "neutral"
              : "info";
  const label: Record<string, string> = {
    PUBLISHED: "발행 완료",
    SCHEDULED: "예약됨",
    FAILED: "발행 실패",
    REVIEW: "검토 필요",
    GENERATING: "생성 중",
    PUBLISHING: "발행 중",
    DRAFT: "임시저장",
  };
  return <Badge tone={tone}>{label[status] ?? status}</Badge>;
}
