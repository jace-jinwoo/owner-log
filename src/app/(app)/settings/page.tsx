"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { useRouter } from "next/navigation";

const TABS = ["계정", "구독", "알림"] as const;

export default function SettingsPage() {
  const router = useRouter();
  const { data } = authClient.useSession();
  const [tab, setTab] = useState<(typeof TABS)[number]>("계정");
  const [notif, setNotif] = useState({ generateDone: true, publishDone: true, publishFail: true });

  return (
    <div className="max-w-[640px] px-8 py-7">
      <h1 className="mb-6 font-display text-2xl font-extrabold">설정</h1>
      <div className="mb-6 inline-flex gap-1 rounded-xl border border-line bg-canvas p-1">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`rounded-[9px] px-5 py-1.5 text-[13px] font-semibold ${tab === t ? "bg-white shadow-sm" : "text-ink-muted"}`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "계정" && (
        <Card className="px-7 py-6">
          <h2 className="mb-5 font-display text-[15px] font-bold">계정 설정</h2>
          <div className="flex flex-col gap-3.5">
            <Field label="이메일">
              <Input defaultValue={data?.user.email} readOnly />
            </Field>
            <Field label="사용자 이름">
              <Input defaultValue={data?.user.name ?? ""} />
            </Field>
            <Button
              variant="outline"
              onClick={async () => {
                await authClient.signOut();
                router.push("/login");
              }}
            >
              로그아웃
            </Button>
          </div>
        </Card>
      )}

      {tab === "구독" && (
        <Card className="px-7 py-6">
          <h2 className="mb-4 font-display text-[15px] font-bold">구독 설정</h2>
          <p className="text-sm text-ink-sub">현재 플랜: FREE (월 5개)</p>
          <p className="mt-2 text-sm text-ink-muted">Stripe 연동 후 BASIC/PRO 결제가 활성화됩니다.</p>
          <a href="/#pricing">
            <Button variant="primary" className="mt-4">
              플랜 변경
            </Button>
          </a>
        </Card>
      )}

      {tab === "알림" && (
        <Card className="px-7 py-6">
          <h2 className="mb-4 font-display text-[15px] font-bold">알림 설정</h2>
          {(
            [
              ["generateDone", "AI 생성 완료"],
              ["publishDone", "발행 완료"],
              ["publishFail", "발행 실패"],
            ] as const
          ).map(([key, label]) => (
            <div key={key} className="flex items-center justify-between border-b border-line-light py-3.5">
              <span className="text-[13px] text-ink-sub">{label}</span>
              <button
                type="button"
                onClick={() => setNotif((n) => ({ ...n, [key]: !n[key] }))}
                className={`h-[22px] w-10 rounded-full ${notif[key] ? "bg-primary" : "bg-[#D1D5DB]"}`}
              />
            </div>
          ))}
        </Card>
      )}
    </div>
  );
}
