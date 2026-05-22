"use client";

const COLS = [
  { head: "product",    links: ["features", "changelog", "roadmap", "self-hosting guide"] },
  { head: "developers", links: ["docs", "api reference", "github", "discord"] },
  { head: "project",    links: ["about", "blog", "license · gplv3", "contact"] },
];

export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid var(--border)", padding: "56px 0 40px", background: "var(--bg-panel)" }}>
      <div className="container" style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr", gap: 32 }}>
        <div>
          <a href="/" style={{ display: "inline-flex", alignItems: "baseline", color: "var(--fg)", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: 24, letterSpacing: "-0.02em" }}>OpenSprint</span>
            <span style={{ width: 5, height: 5, borderRadius: 999, background: "var(--brand-terracotta)", marginLeft: 5, alignSelf: "center", display: "inline-block" }} />
          </a>
          <p style={{ margin: "14px 0 0", fontSize: 13.5, color: "var(--fg-muted)", maxWidth: 280, lineHeight: 1.55 }}>
            the open-source jira alternative. self-host it. fork it. own it.
          </p>
        </div>
        {COLS.map((c) => (
          <div key={c.head}>
            <div className="eyebrow" style={{ marginBottom: 14 }}>{c.head}</div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8 }}>
              {c.links.map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    style={{ fontSize: 13.5, color: "var(--fg-muted)", textDecoration: "none" }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "var(--fg)")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "var(--fg-muted)")}
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div
        className="container"
        style={{ marginTop: 40, display: "flex", alignItems: "center", borderTop: "1px solid var(--border)", paddingTop: 20 }}
      >
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 11.5, color: "var(--fg-subtle)" }}>
          © 2026 opensprint contributors · gplv3
        </span>
        <span style={{ marginLeft: "auto", fontFamily: "var(--font-mono)", fontSize: 11.5, color: "var(--fg-subtle)" }}>
          v0.14.2 · main
        </span>
      </div>
    </footer>
  );
}
