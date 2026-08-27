import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("사장로그 seed: 앱에서 회원가입 후 온보딩으로 가게를 등록하세요.");
}

main().finally(() => prisma.$disconnect());
