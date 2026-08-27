import Link from "next/link";
import { Logo } from "@/components/brand";
import { Button } from "@/components/ui/button";

const PLANS = [
  {
    name: "FREE",
    price: "무료",
    sub: "시작하기에 딱 좋아요",
    features: ["월 5개 글 생성", "기본 AI 글 생성"],
    disabled: ["WordPress 자동 발행", "예약 발행"],
    cta: "무료로 시작",
    href: "/signup",
    highlight: false,
  },
  {
    name: "BASIC",
    price: "19,900",
    sub: "대부분의 사장님께 추천",
    features: ["월 30개 글 생성", "AI 글 생성", "WordPress 자동 발행", "게시물 관리"],
    disabled: ["예약 발행", "이미지 생성"],
    cta: "구독하기",
    href: "/signup",
    highlight: true,
  },
  {
    name: "PRO",
    price: "49,900",
    sub: "본격적인 블로그 운영",
    features: ["월 100개 글 생성", "AI 글 생성", "자동 발행", "예약 발행", "AI 이미지 생성"],
    disabled: [] as string[],
    cta: "구독하기",
    href: "/signup",
    highlight: false,
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-[60px] max-w-[1040px] items-center justify-between px-8">
          <Logo size="sm" />
          <nav className="flex items-center gap-1.5 text-[13px]">
            <a href="#features" className="rounded-lg px-3 py-1.5 text-ink-sub hover:bg-canvas">기능</a>
            <a href="#how" className="rounded-lg px-3 py-1.5 text-ink-sub hover:bg-canvas">이용방법</a>
            <a href="#pricing" className="rounded-lg px-3 py-1.5 text-ink-sub hover:bg-canvas">요금제</a>
            <span className="mx-1.5 h-5 w-px bg-line" />
            <Link href="/login" className="rounded-[10px] px-3.5 py-1.5 font-semibold text-ink-sub hover:bg-canvas">로그인</Link>
            <Link href="/signup" className="rounded-[10px] bg-primary px-[18px] py-1.5 font-bold text-white">무료로 시작하기</Link>
          </nav>
        </div>
      </header>

      <section className="relative overflow-hidden bg-linear-to-br from-[#18163A] via-[#2D2A6E] to-[#3D3A9E]">
        <div className="relative mx-auto max-w-[1040px] px-8 pt-20 pb-16">
          <div className="mb-10 max-w-[600px]">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/8 px-3.5 py-1.5 text-xs font-semibold text-[#C7D2FE]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#818CF8]" />
              사장님을 위한 AI 블로그 발행
            </div>
            <h1 className="mb-5 font-display text-[52px] leading-[1.1] font-extrabold tracking-tight text-white">
              키워드 하나로<br />
              <span className="text-[#A5B4FC]">가게 블로그 글이<br />완성됩니다</span>
            </h1>
            <p className="mb-8 text-base leading-7 text-[#C7D2FE]">
              가게 정보를 바탕으로 AI가 SEO 최적화 글을 작성하고<br />
              WordPress에 자동으로 발행합니다.
            </p>
            <div className="flex gap-2.5">
              <Link href="/signup" className="inline-flex items-center rounded-xl bg-primary px-7 py-3 text-sm font-bold text-white shadow-[0_8px_24px_rgba(91,80,232,0.4)]">
                무료로 시작하기
              </Link>
              <a href="#pricing" className="inline-flex items-center rounded-xl border border-white/16 px-6 py-3 text-sm font-semibold text-white/80">
                요금제 보기
              </a>
            </div>
          </div>
          <div className="max-w-[700px] overflow-hidden rounded-2xl border border-white/8 shadow-[0_32px_80px_rgba(0,0,0,0.4)]">
            <div className="flex items-center gap-3 bg-[#1A1A2E] px-4 py-2.5">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
              </div>
              <div className="flex-1 rounded-md bg-white/6 py-1 text-center text-[11px] text-white/35">
                app.sajanglog.kr/dashboard
              </div>
            </div>
            <div className="flex h-[200px] bg-canvas">
              <div className="w-[140px] bg-sidebar p-2 text-[11px] font-semibold">
                {["대시보드", "글 작성", "게시물", "WordPress", "설정"].map((item, i) => (
                  <div key={item} className={`rounded-lg px-2.5 py-1.5 ${i === 0 ? "bg-primary text-white" : "text-[#A5B4FC]"}`}>
                    {item}
                  </div>
                ))}
              </div>
              <div className="grid flex-1 grid-cols-2 gap-2 p-3.5">
                {[
                  ["이번 달 작성", "12"],
                  ["남은 글", "18"],
                  ["발행 완료", "10"],
                  ["예약된 글", "3"],
                ].map(([l, v]) => (
                  <div key={l} className="rounded-[10px] border border-line bg-white px-2.5 py-2">
                    <p className="text-[9px] text-ink-muted">{l}</p>
                    <p className="font-display text-base font-extrabold">{v}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="how" className="px-8 py-24">
        <div className="mx-auto max-w-[1040px] text-center">
          <p className="mb-3 text-[11px] font-extrabold tracking-[0.1em] text-primary uppercase">이용 방법</p>
          <h2 className="mb-16 font-display text-[38px] font-extrabold">3단계로 끝나는<br />블로그 자동화</h2>
          <div className="grid grid-cols-3 gap-8">
            {[
              ["01", "키워드 입력", "블로그에 올리고 싶은 주제나 키워드를 입력하세요."],
              ["02", "AI가 글 생성", "12단계 파이프라인으로 SEO 글을 자동 작성합니다."],
              ["03", "WordPress 발행", "확인 후 버튼 하나로 WordPress에 바로 발행됩니다."],
            ].map(([n, t, d]) => (
              <div key={n}>
                <div className="mx-auto mb-5 flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-primary-light font-display text-lg font-extrabold text-primary">
                  {n}
                </div>
                <h3 className="mb-2.5 font-display text-[17px] font-bold">{t}</h3>
                <p className="text-sm leading-7 text-ink-sub">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="bg-canvas px-8 py-20">
        <div className="mx-auto max-w-[1040px]">
          <div className="mb-14 text-center">
            <p className="mb-3 text-[11px] font-extrabold tracking-[0.1em] text-primary uppercase">주요 기능</p>
            <h2 className="font-display text-4xl font-extrabold">사장님에게 꼭 필요한 기능만</h2>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              ["AI 글 생성", "키워드만 입력하면 가게 정보에 맞는 SEO 글을 자동으로 작성합니다."],
              ["WordPress 자동 발행", "생성된 글을 WordPress 사이트에 버튼 하나로 바로 발행합니다."],
              ["예약 발행", "원하는 날짜와 시간에 자동으로 발행되도록 예약 설정이 가능합니다."],
              ["게시물 관리", "생성한 모든 콘텐츠를 한곳에서 쉽게 확인하고 관리합니다."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-[18px] border border-line bg-white p-7">
                <h3 className="mb-2 font-display text-base font-bold">{t}</h3>
                <p className="text-sm leading-7 text-ink-sub">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="px-8 py-24">
        <div className="mx-auto max-w-[1040px]">
          <div className="mb-14 text-center">
            <p className="mb-3 text-[11px] font-extrabold tracking-[0.1em] text-primary uppercase">요금제</p>
            <h2 className="font-display text-4xl font-extrabold">합리적인 가격으로 시작하세요</h2>
          </div>
          <div className="mx-auto grid max-w-[860px] grid-cols-3 gap-4">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`relative flex flex-col rounded-[20px] p-7 ${plan.highlight ? "border-2 border-primary bg-[#EEEDFD] shadow-[0_16px_48px_rgba(91,80,232,0.12)]" : "border border-line bg-white"}`}
              >
                {plan.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-[11px] font-bold text-white">
                    가장 인기
                  </div>
                )}
                <p className="mb-2 text-[11px] font-extrabold tracking-wider text-ink-muted">{plan.name}</p>
                <p className="font-display text-[34px] leading-none font-extrabold">
                  {plan.price === "무료" ? "무료" : `₩${plan.price}`}
                </p>
                <p className="mt-2 mb-5 text-xs text-ink-muted">{plan.sub}</p>
                <div className="mb-6 flex flex-1 flex-col gap-2 text-[13px] text-ink-sub">
                  {plan.features.map((f) => (
                    <div key={f}>✓ {f}</div>
                  ))}
                  {plan.disabled.map((f) => (
                    <div key={f} className="text-ink-muted/40">
                      ✕ {f}
                    </div>
                  ))}
                </div>
                <Link href={plan.href} className="block">
                  <Button variant={plan.highlight ? "primary" : "secondary"} className="w-full">
                    {plan.cta}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-line px-8 py-10">
        <div className="mx-auto flex max-w-[1040px] justify-between">
          <div>
            <Logo size="sm" />
            <p className="mt-2.5 max-w-[220px] text-xs leading-6 text-ink-muted">
              키워드 하나로 가게 블로그 글을 자동 생성·발행하는 사장로그입니다.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-6 max-w-[1040px] border-t border-line-light pt-5 text-xs text-ink-muted">
          © 2026 사장로그. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
