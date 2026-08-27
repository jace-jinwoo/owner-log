import { z } from "zod";

export const signupSchema = z.object({
  email: z.string().email("올바른 이메일을 입력해 주세요."),
  password: z.string().min(8, "비밀번호는 8자 이상이어야 해요."),
  confirm: z.string(),
}).refine((d) => d.password === d.confirm, {
  message: "비밀번호가 일치하지 않아요.",
  path: ["confirm"],
});

export const loginSchema = z.object({
  email: z.string().email("올바른 이메일을 입력해 주세요."),
  password: z.string().min(1, "비밀번호를 입력해 주세요."),
});

export const onboardingBasicSchema = z.object({
  name: z.string().min(1, "가게 이름을 입력해 주세요."),
  category: z.string().min(1, "업종을 선택해 주세요."),
  region: z.string().min(1, "지역을 입력해 주세요."),
  intro: z.string().optional(),
  menus: z.array(z.string()).optional(),
});

export const writePostSchema = z.object({
  keyword: z.string().min(1, "키워드를 입력해 주세요."),
  vibe: z.string().optional(),
  length: z.string().optional(),
  targetAudience: z.string().optional(),
  highlightMenu: z.string().optional(),
  extraNotes: z.string().optional(),
  publishMode: z.enum(["NOW", "SCHEDULE", "DRAFT"]).default("NOW"),
  scheduledAt: z.string().optional(),
});

export const wordpressSchema = z.object({
  siteUrl: z.string().url("사이트 주소를 확인해 주세요."),
  username: z.string().min(1),
  appPassword: z.string().min(1),
});
