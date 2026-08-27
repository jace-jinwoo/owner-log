import OpenAI from "openai";

export function getOpenAI() {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return null;
  return new OpenAI({ apiKey: key });
}

export async function completeJson<T>(prompt: string, fallback: T): Promise<T> {
  const client = getOpenAI();
  if (!client) return fallback;
  const res = await client.chat.completions.create({
    model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
    temperature: 0.7,
    response_format: { type: "json_object" },
    messages: [
      {
        role: "system",
        content:
          "당신은 사장로그의 로컬 비즈니스 블로그 에디터입니다. 반드시 JSON만 반환하세요.",
      },
      { role: "user", content: prompt },
    ],
  });
  const text = res.choices[0]?.message?.content;
  if (!text) return fallback;
  return JSON.parse(text) as T;
}

export async function completeText(prompt: string, fallback: string): Promise<string> {
  const client = getOpenAI();
  if (!client) return fallback;
  const res = await client.chat.completions.create({
    model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
    temperature: 0.7,
    messages: [
      {
        role: "system",
        content:
          "당신은 사장로그의 로컬 비즈니스 블로그 에디터입니다. 한국어 마크다운으로 작성하세요.",
      },
      { role: "user", content: prompt },
    ],
  });
  return res.choices[0]?.message?.content ?? fallback;
}
