"use client";

export default function SiteHeader() {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "rgba(250, 247, 242, 0.88)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div className="container" style={{ display: "flex", alignItems: "center", height: 60 }}>
        <a href="/" style={{ display: "inline-flex", alignItems: "baseline", color: "var(--fg)", textDecoration: "none" }}>
          <span style={{ fontFamily: "var(--font-serif)", fontSize: 26, letterSpacing: "-0.02em" }}>OpenSprint</span>
          <span style={{ width: 5, height: 5, borderRadius: 999, background: "var(--brand-terracotta)", marginLeft: 5, alignSelf: "center", display: "inline-block" }} />
        </a>

        <nav style={{ display: "flex", gap: 28, marginLeft: 48 }}>
          {(["features", "docs", "changelog", "github"] as const).map((label) => (
            <a
              key={label}
              href="#"
              style={{ fontSize: 14, color: "var(--fg-muted)", textDecoration: "none" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "var(--fg)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "var(--fg-muted)")}
            >
              {label}
            </a>
          ))}
        </nav>

        <div style={{ marginLeft: "auto", display: "flex", gap: 8, alignItems: "center" }}>
          <a href="#" className="btn btn-ghost">sign in</a>
          <a href="#" className="btn btn-primary">
            install
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </header>
  );
}
