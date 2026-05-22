"use client";

import { useState, type FormEvent, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  return <Suspense><RegisterForm /></Suspense>;
}

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next") ?? "/board";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      if (!res.ok) {
        const body = (await res.json()) as { message?: string };
        setError(Array.isArray(body.message) ? body.message[0] : (body.message ?? "registration failed"));
        return;
      }
      router.push(next);
    } catch {
      setError("couldn't reach the server. retry?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        width: "100%",
        maxWidth: 400,
        background: "var(--bg-elevated)",
        border: "1px solid var(--border)",
        borderRadius: 14,
        padding: "32px",
        boxShadow: "var(--shadow-3)",
      }}
    >
      <div style={{ marginBottom: 28 }}>
        <span
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: 28,
            letterSpacing: "-0.02em",
            color: "var(--fg)",
          }}
        >
          OpenSprint
          <span
            style={{
              display: "inline-block",
              width: 5,
              height: 5,
              borderRadius: 999,
              background: "var(--brand-terracotta)",
              marginLeft: 5,
              verticalAlign: "middle",
            }}
          />
        </span>
        <p style={{ marginTop: 8, fontSize: 14, color: "var(--fg-muted)" }}>
          create your account
        </p>
      </div>

      <form onSubmit={onSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <Field label="name" type="text" value={name} onChange={setName} />
        <Field label="email" type="email" value={email} onChange={setEmail} />
        <Field label="password" type="password" value={password} onChange={setPassword} />

        {error && (
          <p style={{ fontSize: 13, color: "var(--danger)", margin: 0 }}>{error}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          style={{
            marginTop: 4,
            background: "var(--brand-terracotta)",
            color: "#fff",
            border: "1px solid #A8421F",
            borderRadius: 7,
            padding: "9px 16px",
            fontSize: 14,
            fontWeight: 500,
            cursor: loading ? "not-allowed" : "pointer",
            opacity: loading ? 0.7 : 1,
            transition: "opacity 120ms",
          }}
        >
          {loading ? "creating account…" : "create account"}
        </button>
      </form>

      <p
        style={{
          marginTop: 20,
          fontSize: 13,
          color: "var(--fg-muted)",
          textAlign: "center",
        }}
      >
        already have an account?{" "}
        <Link href="/login" style={{ color: "var(--brand-terracotta)" }}>
          sign in
        </Link>
      </p>
    </div>
  );
}

function Field({
  label,
  type,
  value,
  onChange,
}: {
  label: string;
  type: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const id = `field-${label}`;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <label
        htmlFor={id}
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 11,
          textTransform: "uppercase",
          letterSpacing: "0.06em",
          color: "var(--fg-muted)",
        }}
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required
        style={{
          background: "var(--bg-sunken)",
          border: "1px solid var(--border)",
          borderRadius: 5,
          padding: "8px 10px",
          fontSize: 14,
          color: "var(--fg)",
          outline: "none",
          transition: "border-color 120ms",
        }}
        onFocus={(e) => (e.currentTarget.style.borderColor = "var(--brand-terracotta)")}
        onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
      />
    </div>
  );
}
