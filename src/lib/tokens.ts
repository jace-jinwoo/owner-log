export const C = {
  primary: "#5B50E8",
  primaryDark: "#4740C8",
  primaryLight: "#EEEDFD",
  sidebar: "#18163A",
  sidebarBorder: "rgba(255,255,255,0.06)",
  sidebarText: "#A5B4FC",
  bg: "#F2F3F8",
  surface: "#FFFFFF",
  text: "#0F1117",
  textSub: "#4B5563",
  textMuted: "#9CA3AF",
  border: "#E4E6EE",
  borderLight: "#F0F1F7",
  success: "#059669",
} as const;

export const BRAND = {
  name: "사장로그",
  nameEn: "Owner Log",
  mark: "사",
} as const;

export const PLAN_QUOTA: Record<"FREE" | "BASIC" | "PRO", number> = {
  FREE: 5,
  BASIC: 30,
  PRO: 100,
};

export const PIPELINE_STEPS = [
  { id: 1, label: "사용량 확인", sub: "이번 달 남은 작성량을 확인하고 있어요" },
  { id: 2, label: "가게 정보 조회", sub: "등록된 가게 정보를 불러오고 있어요" },
  { id: 3, label: "작성 설정 조회", sub: "글 스타일과 길이를 적용하고 있어요" },
  { id: 4, label: "키워드 분석", sub: "입력하신 키워드를 분석하고 있어요" },
  { id: 5, label: "콘텐츠 전략 생성", sub: "글의 구조와 목차를 만들고 있어요" },
  { id: 6, label: "본문 생성", sub: "우리 가게에 맞는 글을 작성하고 있어요" },
  { id: 7, label: "AI 품질 검증", sub: "문장과 SEO 품질을 확인하고 있어요" },
  { id: 8, label: "부족한 부분 재작성", sub: "부족한 문단을 다듬고 있어요" },
  { id: 9, label: "이미지 생성/선택", sub: "대표 이미지를 준비하고 있어요" },
  { id: 10, label: "SEO metadata 생성", sub: "제목·설명·태그를 만들고 있어요" },
  { id: 11, label: "DB 저장", sub: "작성한 글을 저장하고 있어요" },
  { id: 12, label: "발행", sub: "선택한 채널로 발행을 준비하고 있어요" },
] as const;
