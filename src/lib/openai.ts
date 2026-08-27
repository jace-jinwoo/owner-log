type ChatMessage = { role: "system" | "user" | "assistant"; content: string };

export async function chatJson<T>(messages: ChatMessage[], fallback: T): Promise<T> {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return fallback;

  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL ?? "gpt-4.1-mini",
      temperature: 0.7,
      response_format: { type: "json_object" },
      messages,
    }),
  });

  if (!res.ok) {
    console.error("OpenAI error", await res.text());
    return fallback;
  }

  const data = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const content = data.choices?.[0]?.message?.content;
  if (!content) return fallback;
  try {
    return JSON.parse(content) as T;
  } catch {
    return fallback;
  }
}
