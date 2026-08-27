import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import Link from "next/link";

export default async function ShopInfoPage() {
  const user = await requireUser();
  const shop = await prisma.shop.findUnique({
    where: { userId: user.id },
    include: { writing: true },
  });

  if (!shop) {
    return (
      <div className="px-9 py-8">
        <h1 className="mb-2 font-display text-2xl font-extrabold">가게 정보</h1>
        <p className="text-sm text-ink-muted">아직 가게 정보가 없어요.</p>
        <Link href="/onboarding/1" className="mt-4 inline-block font-bold text-primary">
          지금 등록하기 →
        </Link>
      </div>
    );
  }

  const menus = Array.isArray(shop.menusJson) ? (shop.menusJson as string[]) : [];
  const sections = [
    {
      title: "기본 정보",
      items: [
        ["가게명", shop.name],
        ["업종", shop.category],
        ["지역", shop.region],
        ["전화번호", shop.phone ?? "-"],
      ],
    },
    {
      title: "브랜드 정보",
      items: [
        ["가게 소개", shop.intro ?? "-"],
        ["브랜드 스토리", shop.story ?? "-"],
      ],
    },
    {
      title: "메뉴 / 상품",
      items: menus.filter(Boolean).map((m) => [m, ""]),
    },
    {
      title: "콘텐츠 설정",
      items: [
        ["말투", shop.writing?.tone ?? "-"],
        ["분위기", shop.writing?.vibe ?? "-"],
        ["글 길이", shop.writing?.length ?? "-"],
        ["금지사항", shop.writing?.forbidden ?? "-"],
      ],
    },
  ];

  return (
    <div className="max-w-[700px] px-9 py-8">
      <h1 className="mb-1 font-display text-2xl font-extrabold">가게 정보</h1>
      <p className="mb-7 text-sm text-ink-muted">AI가 블로그 글을 작성할 때 사용하는 정보입니다.</p>
      <div className="flex flex-col gap-4">
        {sections.map((s) => (
          <div key={s.title} className="overflow-hidden rounded-[20px] border border-line bg-white">
            <div className="flex items-center justify-between border-b border-line px-6 py-4">
              <h2 className="text-sm font-bold">{s.title}</h2>
              <Link href="/onboarding/1" className="rounded-lg bg-primary-light px-3 py-1 text-xs font-bold text-primary">
                수정
              </Link>
            </div>
            {s.items.map(([l, v]) => (
              <div key={l} className="flex justify-between border-b border-line-light px-6 py-3 last:border-0">
                <span className="w-[120px] shrink-0 text-[13px] text-ink-muted">{l}</span>
                <span className="text-right text-[13px] font-medium">{v || " "}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
