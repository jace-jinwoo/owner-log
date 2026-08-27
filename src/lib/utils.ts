import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9가-힣]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}

export function yearMonth(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

export const PLAN_QUOTA = { FREE: 5, BASIC: 30, PRO: 100 } as const;

export const PIPELINE_STEPS = [
  { key: "CHECK_USAGE", label: "사용량 확인", sub: "이번 달 남은 작성 횟수를 확인하고 있어요" },
  { key: "LOAD_SHOP", label: "가게 정보 조회", sub: "등록된 가게 정보를 불러오고 있어요" },
  { key: "LOAD_SETTINGS", label: "작성 설정 조회", sub: "말투와 글 스타일 설정을 적용하고 있어요" },
  { key: "ANALYZE_KEYWORD", label: "키워드 분석", sub: "입력하신 키워드를 분석하고 있어요" },
  { key: "CONTENT_STRATEGY", label: "콘텐츠 전략 생성", sub: "글의 구조와 목차를 만들고 있어요" },
  { key: "GENERATE_BODY", label: "본문 생성", sub: "우리 가게에 맞는 글을 작성하고 있어요" },
  { key: "QUALITY_CHECK", label: "AI 품질 검증", sub: "품질을 확인하고 부족한 점을 찾고 있어요" },
  { key: "REWRITE_WEAK", label: "부족한 부분 재작성", sub: "약한 문단을 다듬고 있어요" },
  { key: "SELECT_IMAGES", label: "이미지 생성/선택", sub: "글에 맞는 이미지를 준비하고 있어요" },
  { key: "SEO_METADATA", label: "SEO metadata 생성", sub: "검색에 잘 보이도록 메타데이터를 만들고 있어요" },
  { key: "SAVE_DB", label: "DB 저장", sub: "완성된 글을 저장하고 있어요" },
  { key: "PUBLISH", label: "발행", sub: "블로그에 발행하거나 검토 상태로 넘기고 있어요" },
] as const;
