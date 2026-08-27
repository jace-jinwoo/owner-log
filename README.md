# 사장로그 (owner-log)

사장님을 위한 AI 블로그 작성·발행 서비스입니다. Figma UI 플로우를 참고해 Next.js 16 + PostgreSQL로 구현했습니다.

## 스택

Next.js 16, TypeScript, Tailwind CSS, shadcn 스타일 UI, React Hook Form/Zod(유효성), Zustand, Prisma, PostgreSQL, Better Auth, OpenAI, Inngest(옵션), Vercel Cron

## 게시글 발행 파이프라인

1. 사용량 확인 → 2. 가게 정보 조회 → 3. 작성 설정 조회 → 4. 키워드 분석 → 5. 콘텐츠 전략 생성 → 6. 본문 생성 → 7. AI 품질 검증 → 8. 부족한 부분 재작성 → 9. 이미지 생성/선택 → 10. SEO metadata 생성 → 11. DB 저장 → 12. 발행

`OPENAI_API_KEY`가 없으면 단계별 폴백 초안으로 동작합니다.

## 로컬 실행

```bash
cp .env.example .env
docker compose up -d
npx prisma db push
npm run dev
```

브라우저에서 http://localhost:3000 을 연 뒤 회원가입 → 온보딩 → 글 작성 순으로 확인하세요.

## 환경 변수

| 키 | 설명 |
| --- | --- |
| DATABASE_URL | PostgreSQL 연결 |
| BETTER_AUTH_SECRET | 인증 시크릿 |
| OPENAI_API_KEY | 실제 AI 생성 (없으면 목업) |
| INNGEST_EVENT_KEY | 있으면 파이프라인을 Inngest로 실행 |
| CRON_SECRET | 예약 발행 cron 인증 |
