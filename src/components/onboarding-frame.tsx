import { Logo } from "@/components/brand";
import { cn } from "@/lib/utils";

const STEPS = ["가게 기본정보", "우리 가게 이야기", "콘텐츠 설정"];

export function OnboardingFrame({
  current,
  title,
  desc,
  children,
}: {
  current: number;
  title: string;
  desc: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center bg-[#F8F9FD] px-6 py-12">
      <div className="mb-12">
        <Logo />
      </div>
      <div className="w-full max-w-[560px]">
        <div className="mb-12 flex items-center justify-center">
          {STEPS.map((label, i) => (
            <div key={label} className="flex items-center">
              <div className="flex flex-col items-center gap-2">
                <div
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-full text-[13px] font-bold",
                    i <= current ? "bg-primary text-white" : "bg-[#E5E7EB] text-ink-muted",
                  )}
                >
                  {i < current ? "✓" : i + 1}
                </div>
                <span className={cn("text-[11px] whitespace-nowrap", i === current ? "font-bold text-primary" : "text-ink-muted")}>
                  {label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={cn("mb-6 mx-1 h-0.5 w-20", i < current ? "bg-primary" : "bg-[#E5E7EB]")} />
              )}
            </div>
          ))}
        </div>
        <div className="rounded-3xl border border-line bg-white px-11 py-10 shadow-[0_4px_24px_rgba(0,0,0,0.06)]">
          <h1 className="mb-2 font-display text-[26px] font-extrabold tracking-tight">{title}</h1>
          <p className="mb-8 text-sm leading-6 text-ink-muted">{desc}</p>
          {children}
        </div>
      </div>
    </div>
  );
}
