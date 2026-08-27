"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/brand";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/dashboard", label: "대시보드" },
  { href: "/write", label: "글 작성" },
  { href: "/posts", label: "작성한 글" },
  { href: "/scheduled", label: "예약 발행" },
  { href: "/shop-info", label: "가게 정보" },
  { href: "/wordpress", label: "WordPress" },
  { href: "/settings", label: "결제 및 설정" },
];

export function AppShell({
  children,
  shopName,
  userName,
  email,
  used,
  quota,
  plan,
}: {
  children: React.ReactNode;
  shopName?: string;
  userName?: string;
  email?: string;
  used?: number;
  quota?: number;
  plan?: string;
}) {
  const pathname = usePathname();
  const initial = (userName ?? "사").slice(0, 1);
  const pct = quota ? Math.min(100, Math.round(((used ?? 0) / quota) * 100)) : 0;

  return (
    <div className="flex h-screen overflow-hidden bg-canvas">
      <aside className="flex w-[220px] shrink-0 flex-col border-r border-white/10 bg-sidebar">
        <div className="border-b border-white/10 px-5 py-[18px]">
          <Logo light />
        </div>
        <nav className="flex flex-1 flex-col gap-0.5 overflow-y-auto p-2.5">
          {NAV.map((item) => {
            const active =
              item.href === "/dashboard" ? pathname === item.href : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-[10px] px-3 py-2.5 text-[13px] font-medium",
                  active ? "bg-primary font-semibold text-white" : "text-sidebar-text hover:bg-white/6",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-white/10 p-2.5">
          <div className="mb-2.5 rounded-[10px] bg-primary/20 px-3 py-2.5">
            <div className="mb-1.5 flex items-center justify-between">
              <p className="text-[10px] font-bold tracking-wide text-sidebar-text uppercase">
                {plan ?? "FREE"} 플랜
              </p>
              <p className="text-[11px] font-semibold text-white">
                {used ?? 0}/{quota ?? 5}개
              </p>
            </div>
            <div className="h-1 overflow-hidden rounded-full bg-white/12">
              <div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} />
            </div>
          </div>
          <Link href="/settings" className="flex items-center gap-2.5 rounded-[10px] px-3 py-2 hover:bg-white/6">
            <div className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full bg-linear-to-br from-[#818CF8] to-[#6366F1] text-xs font-bold text-white">
              {initial}
            </div>
            <div className="min-w-0">
              <p className="truncate text-[13px] font-semibold text-white">{userName ?? "사장님"}</p>
              <p className="truncate text-[11px] text-sidebar-text">{email}</p>
            </div>
          </Link>
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <header className="flex h-14 shrink-0 items-center justify-end gap-2.5 border-b border-line bg-white px-7">
          <div className="mr-auto flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-success" />
            <span className="text-[13px] font-medium text-ink-sub">{shopName ?? "가게 정보를 등록해 주세요"}</span>
          </div>
          <Link
            href="/settings"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-linear-to-br from-primary to-[#818CF8] text-xs font-bold text-white"
          >
            {initial}
          </Link>
        </header>
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
