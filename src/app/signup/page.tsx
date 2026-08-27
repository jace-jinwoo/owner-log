"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";

export default function SignupPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (password !== confirm) {
      setError("비밀번호가 일치하지 않아요.");
      return;
    }
    setLoading(true);
    setError("");
    const { error } = await authClient.signUp.email({
      email,
      password,
      name: email.split("@")[0],
    });
    setLoading(false);
    if (error) {
      setError(error.message ?? "회원가입에 실패했어요.");
      return;
    }
    router.push("/onboarding/1");
  }

  return (
    <div className="flex min-h-screen">
      <div className="hidden w-[420px] shrink-0 flex-col justify-between bg-linear-to-br from-[#18163A] via-[#2D2A6E] to-[#3A37A0] p-10 lg:flex">
        <Logo light />
        <div className="space-y-4 text-[13px] text-[#C7D2FE]">
          <p>✦ 키워드 입력만으로 SEO 최적화 글 완성</p>
          <p>⊕ WordPress 자동 발행으로 시간 절약</p>
          <p>◷ 예약 발행으로 일정 관리까지</p>
        </div>
        <p className="text-[11px] text-[#6366F1]">© 2026 사장로그</p>
      </div>
      <div className="flex flex-1 items-center justify-center bg-canvas px-6 py-10">
        <div className="w-full max-w-[400px] rounded-[20px] border border-line bg-white px-8 py-9">
          <h1 className="mb-1.5 font-display text-2xl font-extrabold">회원가입</h1>
          <p className="mb-7 text-[13px] text-ink-muted">무료로 시작하세요. 신용카드 불필요.</p>
          <form onSubmit={onSubmit} className="flex flex-col gap-3.5">
            <Field label="이메일">
              <Input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="example@email.com" />
            </Field>
            <Field label="비밀번호">
              <Input type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="8자 이상 입력" />
            </Field>
            <Field label="비밀번호 확인">
              <Input type="password" required value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="비밀번호 재입력" />
            </Field>
            {error && <p className="text-xs text-danger">{error}</p>}
            <Button type="submit" variant="primary" size="lg" className="mt-1.5 w-full" loading={loading}>
              회원가입
            </Button>
          </form>
          <p className="mt-4 text-center text-[13px] text-ink-muted">
            이미 계정이 있으신가요?{" "}
            <Link href="/login" className="font-bold text-primary">로그인</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
