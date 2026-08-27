"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const { error } = await authClient.signIn.email({ email, password });
    setLoading(false);
    if (error) {
      setError(error.message ?? "로그인에 실패했어요.");
      return;
    }
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen">
      <div className="hidden w-[420px] shrink-0 flex-col justify-between bg-linear-to-br from-[#18163A] via-[#2D2A6E] to-[#3A37A0] p-10 lg:flex">
        <Logo light />
        <div>
          <p className="mb-3 font-display text-2xl leading-snug font-extrabold text-white">
            &quot;키워드 하나로<br />가게 블로그가 자동으로<br />채워집니다.&quot;
          </p>
          <p className="text-[13px] text-[#A5B4FC]">사장님을 위한 AI 블로그 발행</p>
        </div>
        <p className="text-xs text-[#C7D2FE]">1,200+ 사장님이 이미 사용 중</p>
      </div>
      <div className="flex flex-1 items-center justify-center bg-canvas px-6 py-10">
        <div className="w-full max-w-[400px] rounded-[20px] border border-line bg-white px-8 py-9">
          <h1 className="mb-1.5 font-display text-2xl font-extrabold">로그인</h1>
          <p className="mb-7 text-[13px] text-ink-muted">계정에 로그인하세요</p>
          <form onSubmit={onSubmit} className="flex flex-col gap-3.5">
            <Field label="이메일">
              <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="example@email.com" />
            </Field>
            <Field label="비밀번호">
              <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="••••••••" />
            </Field>
            {error && <p className="text-xs text-danger">{error}</p>}
            <Button type="submit" variant="primary" size="lg" loading={loading} className="mt-1.5 w-full">
              로그인
            </Button>
          </form>
          <p className="mt-5 text-center text-[13px] text-ink-muted">
            계정이 없으신가요?{" "}
            <Link href="/signup" className="font-bold text-primary">회원가입</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
