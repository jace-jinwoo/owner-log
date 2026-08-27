import Link from "next/link";
import { Logo } from "@/components/brand";
import { Button } from "@/components/ui/button";

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-line px-8 py-4">
        <Logo />
      </header>
      <div className="px-8 py-16 text-center">
        <h1 className="mb-3 font-display text-4xl font-extrabold">요금제</h1>
        <p className="mb-10 text-ink-muted">랜딩 페이지에서 플랜을 확인하고 가입하세요.</p>
        <Link href="/#pricing">
          <Button variant="primary" size="lg">
            플랜 보기
          </Button>
        </Link>
      </div>
    </div>
  );
}
