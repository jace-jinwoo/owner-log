"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

export default function WordpressPage() {
  const [siteUrl, setSiteUrl] = useState("");
  const [username, setUsername] = useState("");
  const [appPassword, setAppPassword] = useState("");
  const [connected, setConnected] = useState<boolean | null>(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/api/wordpress")
      .then((r) => r.json())
      .then((d) => {
        if (d.wordpress) {
          setSiteUrl(d.wordpress.siteUrl);
          setUsername(d.wordpress.username);
          setConnected(d.wordpress.connected);
        }
      });
  }, []);

  async function connect() {
    setLoading(true);
    setMessage("");
    const res = await fetch("/api/wordpress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ siteUrl, username, appPassword }),
    });
    const data = await res.json();
    setLoading(false);
    setConnected(data.connected);
    setMessage(data.connected ? "WordPress 연결 완료" : "연결을 확인하지 못했어요. 주소를 확인해 주세요.");
  }

  return (
    <div className="max-w-[560px] px-9 py-8">
      <h1 className="mb-1 font-display text-2xl font-extrabold">WordPress 연결</h1>
      <p className="mb-7 text-sm text-ink-muted">
        AI가 생성한 글을 자동으로 발행하려면 WordPress 사이트를 연결해주세요.
      </p>
      <Card className="px-7 py-6">
        {connected && (
          <p className="mb-4 text-sm font-semibold text-success">✓ WordPress 연결 완료</p>
        )}
        <div className="flex flex-col gap-4">
          <Field label="WordPress 사이트 주소">
            <Input value={siteUrl} onChange={(e) => setSiteUrl(e.target.value)} placeholder="https://myblog.com" />
          </Field>
          <Field label="WordPress 사용자명">
            <Input value={username} onChange={(e) => setUsername(e.target.value)} />
          </Field>
          <Field label="Application Password">
            <Input type="password" value={appPassword} onChange={(e) => setAppPassword(e.target.value)} />
          </Field>
          <p className="text-xs text-ink-muted">Application Password는 WordPress 관리자 화면에서 생성할 수 있습니다.</p>
          {message && <p className="text-sm">{message}</p>}
          <Button variant="primary" size="lg" loading={loading} onClick={connect}>
            WordPress 연결하기
          </Button>
        </div>
      </Card>
    </div>
  );
}
