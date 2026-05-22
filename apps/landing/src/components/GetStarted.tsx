interface PillProps {
  children: React.ReactNode;
}

function Pill({ children }: PillProps) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 7,
        background: "var(--bg-elevated)",
        border: "1px solid var(--border)",
        borderRadius: 999,
        padding: "4px 11px",
        color: "var(--fg)",
      }}
    >
      {children}
    </span>
  );
}

const LINES = [
  { kind: "comment" as const, text: "# 1. grab the compose file" },
  { kind: "cmd"     as const, text: "curl -fsSL https://opensprint.dev/install | sh" },
  { kind: "comment" as const, text: "# 2. start the stack" },
  { kind: "cmd"     as const, text: "docker compose up -d" },
  { kind: "comment" as const, text: "# 3. that’s it. visit http://localhost:8421" },
];

export default function GetStarted() {
  return (
    <section id="get-started" className="section" style={{ paddingTop: 32 }}>
      <div className="container">
        <div className="eyebrow" style={{ marginBottom: 14 }}>get started.</div>
        <h2 style={{ fontSize: 32, fontWeight: 600, letterSpacing: "-0.015em", margin: "0 0 36px", maxWidth: 720, lineHeight: 1.2 }}>
          three commands. five minutes. one less saas subscription.
        </h2>

        <div
          style={{
            background: "var(--bg-sunken)",
            border: "1px solid var(--border)",
            borderRadius: 12,
            overflow: "hidden",
            boxShadow: "var(--shadow-2)",
          }}
        >
          {/* terminal chrome */}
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
            <span style={{ marginLeft: 14, fontFamily: "var(--font-mono)", fontSize: 11.5, color: "var(--fg-subtle)" }}>
              ~/opensprint — zsh
            </span>
          </div>
          <pre
            style={{
              margin: 0,
              padding: "22px 22px 24px",
              fontFamily: "var(--font-mono)",
              fontSize: 14,
              lineHeight: 1.7,
              color: "var(--fg)",
              overflow: "auto",
            }}
          >
            {LINES.map((l, i) => (
              <div key={i}>
                {l.kind === "comment" ? (
                  <span style={{ color: "var(--syntax-comment)", fontStyle: "italic" }}>{l.text}</span>
                ) : (
                  <>
                    <span style={{ color: "var(--fg-subtle)", userSelect: "none" }}>$ </span>
                    <span>{l.text}</span>
                  </>
                )}
              </div>
            ))}
          </pre>
        </div>

        {/* license + repo strip */}
        <div
          style={{
            marginTop: 24,
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 18,
            fontFamily: "var(--font-mono)",
            fontSize: 12.5,
            color: "var(--fg-muted)",
          }}
        >
          <Pill>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M9 12l2 2 4-4" />
              <path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
            </svg>
            gplv3
          </Pill>
          <Pill>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
            </svg>
            github · 2.4k★
          </Pill>
          <Pill>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            self-hosted · no telemetry
          </Pill>
          <span style={{ marginLeft: "auto" }}>
            <a href="#" style={{ color: "var(--brand-terracotta)", textDecoration: "none" }}>
              read the self-hosting guide →
            </a>
          </span>
        </div>
      </div>
    </section>
  );
}
