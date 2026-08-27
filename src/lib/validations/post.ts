import { z } from "zod";

export const writePostSchema = z.object({
  keyword: z.string().min(1, "키워드를 입력해 주세요."),
  tone: z.string().default("친근한"),
  length: z.string().default("보통"),
  targetAudience: z.string().optional(),
  featuredMenu: z.string().optional(),
  extraPrompt: z.string().optional(),
});

export type WritePostInput = z.infer<typeof writePostSchema>;
