type MiniStatus = "todo" | "prog" | "done";
type MiniWho = "jl" | "mt" | "ki" | "ra";

interface MiniIssueProps {
  id: string;
  title: string;
  status: MiniStatus;
  who: MiniWho;
}

interface SidebarItemProps {
  label: string;
  n?: string;
  active?: boolean;
}

interface ColumnProps {
  title: string;
  count: number;
  children: React.ReactNode;
}

function SidebarItem({ label, n, active = false }: SidebarItemProps) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: active ? "5px 8px 5px 6px" : "5px 8px",
        borderRadius: 5,
        fontSize: 13,
        color: active ? "var(--fg)" : "var(--fg-muted)",
        fontWeight: active ? 500 : 400,
        background: active ? "var(--bg-selected)" : "transparent",
        borderLeft: active ? "2px solid var(--brand-terracotta)" : "2px solid transparent",
      }}
    >
      <span>{label}</span>
      {n && (
        <span style={{ marginLeft: "auto", fontFamily: "var(--font-mono)", fontSize: 10.5, color: "var(--fg-subtle)" }}>{n}</span>
      )}
    </div>
  );
}

function Column({ title, count, children }: ColumnProps) {
  return (
    <div
      style={{
        background: "var(--bg-panel)",
        border: "1px solid var(--border)",
        borderRadius: 8,
        padding: 10,
        display: "flex",
        flexDirection: "column",
        gap: 8,
        minHeight: 0,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          fontFamily: "var(--font-mono)",
          fontSize: 11,
          color: "var(--fg-muted)",
          textTransform: "uppercase",
          letterSpacing: "0.05em",
        }}
      >
        <span>{title}</span>
        <span style={{ color: "var(--fg-subtle)" }}>{count}</span>
      </div>
      {children}
    </div>
  );
}

function MiniIssue({ id, title, status, who }: MiniIssueProps) {
  const colors: Record<MiniStatus, { bg: string; fg: string; dot: string }> = {
    todo: { bg: "#EDE5D6", fg: "#6B6155", dot: "#97897a" },
    prog: { bg: "#F4E8C8", fg: "#8a6320", dot: "#B78534" },
    done: { bg: "#E8ECD9", fg: "#4a6843", dot: "#5D8054" },
  };
  const avBg: Record<MiniWho, string> = {
    jl: "#C2522D",
    mt: "#4D6F8F",
    ki: "#5D8054",
    ra: "#8A5A9A",
  };
  const c = colors[status];

  return (
    <div
      style={{
        background: "var(--bg-elevated)",
        border: "1px solid var(--border)",
        borderRadius: 7,
        padding: "8px 10px",
        display: "flex",
        flexDirection: "column",
        gap: 6,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          fontFamily: "var(--font-mono)",
          fontSize: 10.5,
          color: "var(--fg-muted)",
        }}
      >
        <span>{id}</span>
        <span
          style={{
            marginLeft: "auto",
            background: c.bg,
            color: c.fg,
            padding: "1px 6px",
            borderRadius: 3,
            display: "inline-flex",
            alignItems: "center",
            gap: 4,
          }}
        >
          <span style={{ width: 5, height: 5, borderRadius: 999, background: c.dot, display: "inline-block" }} />
          {status === "prog" ? "in progress" : status}
        </span>
      </div>
      <div style={{ fontSize: 12.5, color: "var(--fg)", lineHeight: 1.35 }}>{title}</div>
      <div
        style={{
          marginTop: 2,
          width: 18,
          height: 18,
          borderRadius: 999,
          background: avBg[who],
          color: "#fff",
          fontSize: 9.5,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 600,
        }}
      >
        {who}
      </div>
    </div>
  );
}

export default function AppPreview() {
  return (
    <section className="section" style={{ paddingTop: 24 }}>
      <div className="container">
        <div className="eyebrow" style={{ marginBottom: 14 }}>a glimpse of the app.</div>
        <h2 style={{ fontSize: 32, fontWeight: 600, letterSpacing: "-0.015em", margin: "0 0 36px", maxWidth: 640, lineHeight: 1.2 }}>
          dense by design. designed for focus.
        </h2>

        <div
          style={{
            background: "var(--bg-elevated)",
            border: "1px solid var(--border)",
            borderRadius: 14,
            overflow: "hidden",
            boxShadow: "var(--shadow-3)",
          }}
        >
          {/* fake titlebar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "10px 14px",
              borderBottom: "1px solid var(--border)",
              background: "var(--bg-panel)",
            }}
          >
            <span style={{ width: 11, height: 11, borderRadius: 999, background: "#d97a6c", display: "inline-block" }} />
            <span style={{ width: 11, height: 11, borderRadius: 999, background: "#d4a35b", display: "inline-block" }} />
            <span style={{ width: 11, height: 11, borderRadius: 999, background: "#8aa97e", display: "inline-block" }} />
            <span style={{ marginLeft: 16, fontFamily: "var(--font-mono)", fontSize: 11.5, color: "var(--fg-subtle)" }}>
              opensprint · core · iteration 14
            </span>
          </div>

          <div style={{ display: "flex", minHeight: 360 }}>
            {/* sidebar */}
            <aside
              style={{
                width: 220,
                borderRight: "1px solid var(--border)",
                background: "var(--bg-panel)",
                padding: "14px 10px",
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              <div className="eyebrow" style={{ fontSize: 10.5, padding: "0 6px" }}>workspace</div>
              {[
                { label: "inbox", n: "3" },
                { label: "my issues", n: "12" },
                { label: "active" },
              ].map((it) => (
                <SidebarItem key={it.label} {...it} />
              ))}

              <div className="eyebrow" style={{ fontSize: 10.5, padding: "0 6px", marginTop: 6 }}>projects</div>
              <SidebarItem label="opensprint-core" active />
              <SidebarItem label="docs" />
              <SidebarItem label="landing-site" />
            </aside>

            {/* main */}
            <main
              style={{
                flex: 1,
                padding: "14px 16px",
                background: "var(--bg)",
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>iteration 14</h3>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--fg-muted)" }}>· may 14 → may 28</span>
                <span style={{ marginLeft: "auto", fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--fg-subtle)" }}>
                  ⌘K
                </span>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, flex: 1, minHeight: 0 }}>
                <Column title="todo" count={4}>
                  <MiniIssue id="OS-1284" title="palette: prefix-weighted fuzzy match" status="todo" who="jl" />
                  <MiniIssue id="OS-1291" title="webhook payloads truncated above 64kb" status="todo" who="mt" />
                </Column>
                <Column title="in progress" count={3}>
                  <MiniIssue id="OS-1267" title="rewrite the issue inspector with shadcn dialog" status="prog" who="ki" />
                  <MiniIssue id="OS-1278" title="postgres migration: nullable assignees" status="prog" who="jl" />
                </Column>
                <Column title="done" count={6}>
                  <MiniIssue id="OS-1254" title="dark theme: tune sidebar contrast" status="done" who="ra" />
                </Column>
              </div>
            </main>
          </div>

          {/* status bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              height: 28,
              padding: "0 14px",
              borderTop: "1px solid var(--border)",
              background: "var(--bg-panel)",
              fontFamily: "var(--font-mono)",
              fontSize: 11,
              color: "var(--fg-muted)",
            }}
          >
            <span>main</span>
            <span style={{ color: "var(--fg-subtle)" }}>·</span>
            <span>↑ 2 ↓ 0</span>
            <span style={{ color: "var(--fg-subtle)" }}>·</span>
            <span>0 issues failing</span>
            <span style={{ marginLeft: "auto" }}>v0.14.2</span>
          </div>
        </div>
      </div>
    </section>
  );
}
