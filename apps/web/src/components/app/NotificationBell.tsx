"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppContext } from "@/app/(app)/app-context";

interface Notification {
  id: string;
  type: string;
  read: boolean;
  createdAt: string;
  payload: {
    issueId: string;
    issueTitle: string;
    actorName: string;
  };
}

function relativeTime(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  if (hours < 48) return "yesterday";
  return new Date(dateStr).toLocaleDateString();
}

function describeNotification(n: Notification): string {
  const actor = n.payload.actorName ?? "someone";
  if (n.type === "issue_assigned") return `${actor} assigned you to "${n.payload.issueTitle}"`;
  if (n.type === "mention") return `${actor} mentioned you in "${n.payload.issueTitle}"`;
  if (n.type === "comment_added") return `${actor} commented on "${n.payload.issueTitle}"`;
  return `new activity on "${n.payload.issueTitle}"`;
}

export default function NotificationBell({ collapsed }: { collapsed: boolean }) {
  const router = useRouter();
  const { activeWorkspace } = useAppContext();
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(0);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loadingFeed, setLoadingFeed] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    void pollCount();
    const id = setInterval(() => void pollCount(), 30000);
    return () => clearInterval(id);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  async function pollCount() {
    const res = await fetch("/api/notifications/unread-count").catch(() => null);
    if (res?.ok) {
      const data = (await res.json()) as { count: number };
      setCount(data.count);
    }
  }

  async function openFeed() {
    setOpen((v) => !v);
    if (!open) {
      setLoadingFeed(true);
      const res = await fetch("/api/notifications").catch(() => null);
      if (res?.ok) setNotifications((await res.json()) as Notification[]);
      setLoadingFeed(false);
    }
  }

  async function markRead(n: Notification) {
    setOpen(false);
    if (!n.read) {
      await fetch(`/api/notifications/${n.id}`, { method: "PATCH" }).catch(() => null);
      setCount((c) => Math.max(0, c - 1));
      setNotifications((prev) => prev.map((x) => (x.id === n.id ? { ...x, read: true } : x)));
    }
    const projectId = (n.payload as { projectId?: string }).projectId;
    if (projectId && activeWorkspace) {
      router.push(`/board?issue=${n.payload.issueId}`);
    }
  }

  async function markAllRead() {
    await fetch("/api/notifications/read-all", { method: "PATCH" }).catch(() => null);
    setCount(0);
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }

  return (
    <div ref={ref} style={{ position: "relative" }}>
      <button
        onClick={() => void openFeed()}
        title="notifications"
        style={{
          background: "transparent",
          border: "none",
          cursor: "pointer",
          color: "var(--fg-subtle)",
          display: "flex",
          alignItems: "center",
          padding: 2,
          position: "relative",
        }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
        {count > 0 && (
          <span
            style={{
              position: "absolute",
              top: -2,
              right: -2,
              background: "var(--brand-terracotta)",
              color: "#fff",
              borderRadius: 999,
              fontSize: 8,
              fontWeight: 700,
              minWidth: 13,
              height: 13,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 3px",
            }}
          >
            {count > 99 ? "99+" : count}
          </span>
        )}
      </button>

      {open && (
        <div
          style={{
            position: "absolute",
            bottom: "calc(100% + 8px)",
            left: collapsed ? 40 : 0,
            width: 320,
            background: "var(--bg-elevated)",
            border: "1px solid var(--border-strong)",
            borderRadius: 10,
            boxShadow: "var(--shadow-4)",
            zIndex: 50,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "10px 14px",
              borderBottom: "1px solid var(--border)",
            }}
          >
            <span style={{ fontSize: 13, fontWeight: 600 }}>notifications</span>
            {count > 0 && (
              <button
                onClick={() => void markAllRead()}
                style={{
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  fontSize: 11.5,
                  color: "var(--brand-terracotta)",
                  padding: 0,
                }}
              >
                mark all read
              </button>
            )}
          </div>

          <div style={{ maxHeight: 360, overflowY: "auto" }}>
            {loadingFeed ? (
              <p style={{ padding: 16, fontSize: 13, color: "var(--fg-muted)", margin: 0 }}>
                loading…
              </p>
            ) : notifications.length === 0 ? (
              <p style={{ padding: 16, fontSize: 13, color: "var(--fg-muted)", margin: 0 }}>
                no notifications yet
              </p>
            ) : (
              notifications.map((n) => (
                <button
                  key={n.id}
                  onClick={() => void markRead(n)}
                  style={{
                    display: "block",
                    width: "100%",
                    textAlign: "left",
                    background: n.read ? "transparent" : "var(--bg-selected)",
                    border: "none",
                    borderBottom: "1px solid var(--border)",
                    padding: "10px 14px",
                    cursor: "pointer",
                  }}
                >
                  <div style={{ fontSize: 12.5, color: "var(--fg)", lineHeight: 1.4 }}>
                    {describeNotification(n)}
                  </div>
                  <div style={{ fontSize: 11, color: "var(--fg-subtle)", marginTop: 3 }}>
                    {relativeTime(n.createdAt)}
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
