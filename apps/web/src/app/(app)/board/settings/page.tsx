"use client";

import { useEffect, useState } from "react";
import { useAppContext } from "../../app-context";

interface Member {
  id: string;
  userId: string;
  role: "OWNER" | "MEMBER";
  joinedAt: string;
  user: { id: string; name: string; email: string; avatarColor: string };
}

function Avatar({ name, color }: { name: string; color: string }) {
  return (
    <div
      style={{
        width: 32,
        height: 32,
        borderRadius: 999,
        background: color,
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 12,
        fontWeight: 600,
        flexShrink: 0,
      }}
    >
      {name[0]?.toUpperCase()}
    </div>
  );
}

export default function SettingsPage() {
  const { activeWorkspace, currentUser } = useAppContext();
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState("");
  const [removing, setRemoving] = useState<string | null>(null);

  const myRole = members.find((m) => m.userId === currentUser?.id)?.role;
  const isOwner = myRole === "OWNER";

  useEffect(() => {
    if (!activeWorkspace) return;
    setLoading(true);
    void fetch(`/api/workspaces/${activeWorkspace.id}/members`)
      .then(async (r) => {
        if (r.ok) setMembers((await r.json()) as Member[]);
      })
      .finally(() => setLoading(false));
  }, [activeWorkspace]);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  }

  async function generateInvite() {
    if (!activeWorkspace) return;
    const res = await fetch(`/api/workspaces/${activeWorkspace.id}/invites`, { method: "POST" });
    if (!res.ok) { showToast("failed to generate invite"); return; }
    const { url } = (await res.json()) as { url: string };
    await navigator.clipboard.writeText(url);
    showToast("invite link copied to clipboard");
  }

  async function removeMember(userId: string) {
    if (!activeWorkspace) return;
    setRemoving(userId);
    const res = await fetch(`/api/workspaces/${activeWorkspace.id}/members/${userId}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setMembers((prev) => prev.filter((m) => m.userId !== userId));
    } else {
      showToast("failed to remove member");
    }
    setRemoving(null);
  }

  const rowStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: "12px 0",
    borderBottom: "1px solid var(--border)",
  };

  return (
    <div style={{ flex: 1, overflowY: "auto", padding: 32 }}>
      <div style={{ maxWidth: 640 }}>
        <h1 style={{ margin: "0 0 4px", fontSize: 20, fontWeight: 600 }}>members</h1>
        <p style={{ margin: "0 0 28px", fontSize: 13, color: "var(--fg-muted)" }}>
          {activeWorkspace?.name ?? "—"}
        </p>

        {isOwner && (
          <button
            onClick={() => void generateInvite()}
            style={{
              background: "var(--brand-terracotta)",
              color: "#fff",
              border: "1px solid #A8421F",
              borderRadius: 7,
              padding: "8px 14px",
              fontSize: 13,
              fontWeight: 500,
              cursor: "pointer",
              marginBottom: 24,
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
              <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
            </svg>
            generate invite link
          </button>
        )}

        {loading ? (
          <p style={{ fontSize: 13, color: "var(--fg-muted)" }}>loading…</p>
        ) : (
          <div>
            {members.map((m) => (
              <div key={m.id} style={rowStyle}>
                <Avatar name={m.user.name} color={m.user.avatarColor} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 500, color: "var(--fg)" }}>
                    {m.user.name}
                  </div>
                  <div style={{ fontSize: 12, color: "var(--fg-muted)" }}>{m.user.email}</div>
                </div>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 10.5,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    color: m.role === "OWNER" ? "var(--brand-terracotta)" : "var(--fg-muted)",
                    background: m.role === "OWNER" ? "var(--bg-selected)" : "var(--bg-sunken)",
                    padding: "2px 7px",
                    borderRadius: 4,
                  }}
                >
                  {m.role.toLowerCase()}
                </span>
                {isOwner && m.userId !== currentUser?.id && m.role !== "OWNER" && (
                  <button
                    onClick={() => void removeMember(m.userId)}
                    disabled={removing === m.userId}
                    style={{
                      background: "transparent",
                      border: "1px solid var(--border)",
                      borderRadius: 5,
                      padding: "3px 8px",
                      fontSize: 12,
                      color: "var(--danger)",
                      cursor: removing === m.userId ? "default" : "pointer",
                      opacity: removing === m.userId ? 0.5 : 1,
                    }}
                  >
                    remove
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {toast && (
        <div
          style={{
            position: "fixed",
            bottom: 24,
            left: "50%",
            transform: "translateX(-50%)",
            background: "var(--fg)",
            color: "var(--bg)",
            borderRadius: 7,
            padding: "8px 16px",
            fontSize: 13,
            fontWeight: 500,
            pointerEvents: "none",
            zIndex: 100,
          }}
        >
          {toast}
        </div>
      )}
    </div>
  );
}
