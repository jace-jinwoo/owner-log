export async function publishToWordpress(input: {
  siteUrl: string;
  username: string;
  appPassword: string;
  title: string;
  content: string;
  status: "publish" | "draft" | "future";
  date?: string;
}) {
  const url = `${input.siteUrl.replace(/\/$/, "")}/wp-json/wp/v2/posts`;
  const auth = Buffer.from(`${input.username}:${input.appPassword}`).toString("base64");
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title: input.title,
      content: input.content,
      status: input.status,
      date: input.date,
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`WordPress 발행 실패: ${res.status} ${text.slice(0, 200)}`);
  }

  const json = (await res.json()) as { link?: string; id?: number };
  return json;
}
