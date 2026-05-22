"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";

interface InvitePreview {
  workspaceName: string;
  inviterName: string;
  role: string;
}

type State = "loading" | "valid" | "error" | "expired" | "joining";

export default function InvitePage() {
  const { token } = useParams<{ token: string }>();
  const router = useRouter();
  const [state, setState] = useState<State>("loading");
  const [preview, setPreview] = useState<InvitePreview | null>(null);
  const [hasSession, setHasSession] = useState(false);

  useEffect(() => {
    void (async () => {
      // Check if user is logged in
      const me = await fetch("/api/auth/me");
      setHasSession(me.ok);

      const res = await fetch(`/api/invites/${token}`);
      if (res.status === 410 || res.status === 404) {
        setState("expired");
        return;
      }
      if (!res.ok) {
        setState("error");
        return;
      }
      setPreview((await res.json()) as InvitePreview);
      setState("valid");
    })();
  }, [token]);

  async function accept() {
    setState("joining");
    const res = await fetch(`/api/invites/${token}`, { method: "POST" });
    if (res.ok) {
      router.push("/board");
    } else {
      setState("error");
    }
  }

  const containerStyle: React.CSSProperties = {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "var(--bg)",
    padding: 24,
  };

  const cardStyle: React.CSSProperties = {
    background: "var(--bg-elevated)",
    border: "1px solid var(--border)",
    borderRadius: 14,
    padding: "40px 48px",
    maxWidth: 440,
    width: "100%",
    textAlign: "center",
    boxShadow: "var(--shadow-3)",
  };

  if (state === "loading") {
    return (
      <div style={containerStyle}>
        <div style={cardStyle}>
          <p style={{ color: "var(--fg-muted)", fontSize: 14 }}>loading invite…</p>
        </div>
      </div>
    );
  }

  if (state === "expired") {
    return (
      <div style={containerStyle}>
        <div style={cardStyle}>
          <div style={{ fontSize: 32, marginBottom: 16 }}>⏰</div>
          <h1 style={{ margin: "0 0 8px", fontSize: 20, fontWeight: 600 }}>
            invite expired
          </h1>
          <p style={{ color: "var(--fg-muted)", fontSize: 14, margin: "0 0 24px" }}>
            this invite link has already been used or has expired. ask the workspace owner to generate a new one.
          </p>
          <a
            href="/login"
            style={{ fontSize: 13, color: "var(--brand-terracotta)", textDecoration: "none" }}
          >
            go to login →
          </a>
        </div>
      </div>
    );
  }

  if (state === "error") {
    return (
      <div style={containerStyle}>
        <div style={cardStyle}>
          <p style={{ color: "var(--danger)", fontSize: 14 }}>
            something went wrong. please try again.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 14,
            background: "var(--bg-selected)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 20px",
            fontSize: 24,
          }}
        >
          🚀
        </div>
        <h1 style={{ margin: "0 0 8px", fontSize: 22, fontWeight: 600 }}>
          join {preview?.workspaceName}
        </h1>
        <p style={{ color: "var(--fg-muted)", fontSize: 14, margin: "0 0 28px", lineHeight: 1.55 }}>
          {preview?.inviterName} invited you to join this workspace as a{" "}
          <strong style={{ color: "var(--fg)" }}>{preview?.role?.toLowerCase()}</strong>.
        </p>

        {hasSession ? (
          <button
            onClick={() => void accept()}
            disabled={state === "joining"}
            style={{
              background: "var(--brand-terracotta)",
              color: "#fff",
              border: "1px solid #A8421F",
              borderRadius: 7,
              padding: "10px 24px",
              fontSize: 14,
              fontWeight: 500,
              cursor: state === "joining" ? "default" : "pointer",
              width: "100%",
              opacity: state === "joining" ? 0.7 : 1,
            }}
          >
            {state === "joining" ? "joining…" : `join ${preview?.workspaceName}`}
          </button>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <a
              href={`/register?next=/invite/${token}`}
              style={{
                background: "var(--brand-terracotta)",
                color: "#fff",
                border: "1px solid #A8421F",
                borderRadius: 7,
                padding: "10px 24px",
                fontSize: 14,
                fontWeight: 500,
                textDecoration: "none",
                display: "block",
              }}
            >
              create account to join
            </a>
            <a
              href={`/login?next=/invite/${token}`}
              style={{
                background: "var(--bg-elevated)",
                color: "var(--fg)",
                border: "1px solid var(--border-strong)",
                borderRadius: 7,
                padding: "10px 24px",
                fontSize: 14,
                fontWeight: 500,
                textDecoration: "none",
                display: "block",
              }}
            >
              log in to join
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
