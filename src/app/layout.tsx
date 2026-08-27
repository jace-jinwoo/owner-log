import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "사장로그 — 키워드 하나로 가게 블로그가 완성됩니다",
  description:
    "사장님을 위한 AI 블로그 작성·발행 서비스. 가게 정보를 바탕으로 SEO 글을 만들고 WordPress에 발행하세요.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full bg-canvas font-sans text-ink">{children}</body>
    </html>
  );
}
