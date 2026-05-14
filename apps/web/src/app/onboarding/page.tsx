"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

interface Workspace {
  id: string;
  name: string;
}

export default function OnboardingPage() {
  const router = useRouter();
  const [workspaceName, setWorkspaceName] = useState("");
  const [projectName, setProjectName] = useState("");
  const [step, setStep] = useState<1 | 2>(1);
  const [workspace, setWorkspace] = useState<Workspace | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleWorkspaceSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!workspaceName.trim()) return;
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/workspaces", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: workspaceName.trim() }),
      });
      if (!res.ok) {
        const body = (await res.json()) as { message?: string };
        setError(body.message ?? "failed to create workspace");
        return;
      }
      const ws = (await res.json()) as Workspace;
      setWorkspace(ws);
      setStep(2);
    } catch {
      setError("couldn't reach the server. retry?");
    } finally {
      setLoading(false);
    }
  };

  const handleProjectSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!projectName.trim() || !workspace) return;
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`/api/workspaces/${workspace.id}/projects`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: projectName.trim() }),
      });
      if (!res.ok) {
        const body = (await res.json()) as { message?: string };
        setError(body.message ?? "failed to create project");
        return;
      }
      router.push("/board");
    } catch {
      setError("couldn't reach the server. retry?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--bg)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 420,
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
              fontSize: 26,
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
          <div style={{ marginTop: 4, display: "flex", gap: 6, alignItems: "center" }}>
            <StepDot active={step >= 1} />
            <StepDot active={step >= 2} />
          </div>
          <p style={{ marginTop: 10, fontSize: 14, color: "var(--fg-muted)" }}>
            {step === 1 ? "name your workspace" : `create your first project in ${workspace?.name}`}
          </p>
        </div>

        {step === 1 ? (
          <form onSubmit={handleWorkspaceSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <Field
              label="workspace name"
              type="text"
              value={workspaceName}
              onChange={setWorkspaceName}
              placeholder="acme corp"
            />
            {error && <p style={{ fontSize: 13, color: "var(--danger)", margin: 0 }}>{error}</p>}
            <SubmitButton loading={loading} disabled={!workspaceName.trim()}>
              {loading ? "creating…" : "continue →"}
            </SubmitButton>
          </form>
        ) : (
          <form onSubmit={handleProjectSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <Field
              label="project name"
              type="text"
              value={projectName}
              onChange={setProjectName}
              placeholder="my first project"
            />
            {error && <p style={{ fontSize: 13, color: "var(--danger)", margin: 0 }}>{error}</p>}
            <SubmitButton loading={loading} disabled={!projectName.trim()}>
              {loading ? "creating…" : "launch workspace →"}
            </SubmitButton>
          </form>
        )}
      </div>
    </div>
  );
}

function StepDot({ active }: { active: boolean }) {
  return (
    <span
      style={{
        width: 6,
        height: 6,
        borderRadius: 999,
        background: active ? "var(--brand-terracotta)" : "var(--border-strong)",
        transition: "background 180ms",
      }}
    />
  );
}

function Field({
  label,
  type,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  type: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  const id = `field-${label.replace(/\s+/g, "-")}`;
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
        placeholder={placeholder}
        required
        autoFocus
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

function SubmitButton({
  children,
  loading,
  disabled,
}: {
  children: React.ReactNode;
  loading: boolean;
  disabled: boolean;
}) {
  return (
    <button
      type="submit"
      disabled={loading || disabled}
      style={{
        marginTop: 4,
        background: "var(--brand-terracotta)",
        color: "#fff",
        border: "1px solid #A8421F",
        borderRadius: 7,
        padding: "9px 16px",
        fontSize: 14,
        fontWeight: 500,
        cursor: loading || disabled ? "not-allowed" : "pointer",
        opacity: loading || disabled ? 0.65 : 1,
        transition: "opacity 120ms",
      }}
    >
      {children}
    </button>
  );
}
