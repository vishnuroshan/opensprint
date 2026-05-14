export default function Hero() {
  return (
    <section className="section" style={{ paddingTop: 96, paddingBottom: 96, position: "relative" }}>
      {/* dotted grid backdrop */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          backgroundImage: "radial-gradient(rgba(26,23,20,0.06) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(0,0,0,0) 80%)",
          WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(0,0,0,0) 80%)",
        }}
      />

      <div className="container" style={{ position: "relative", maxWidth: 880, textAlign: "left" }}>
        <div className="eyebrow" style={{ marginBottom: 28 }}>
          ✦ &nbsp; v0.14 · gplv3 · self-hostable
        </div>

        <h1
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: 80,
            fontWeight: 400,
            lineHeight: 1.02,
            letterSpacing: "-0.022em",
            margin: 0,
            color: "var(--fg)",
          }}
        >
          project tracking,<br />
          <em style={{ color: "var(--brand-terracotta)", fontStyle: "italic" }}>finally calm.</em>
        </h1>

        <p
          style={{
            fontSize: 19,
            lineHeight: 1.55,
            color: "var(--fg-muted)",
            maxWidth: 580,
            marginTop: 28,
          }}
        >
          the open-source jira alternative. a focused kanban board that lives on your server
          — free, gplv3, and running in under five minutes.
        </p>

        <div style={{ display: "flex", gap: 12, marginTop: 36, alignItems: "center", flexWrap: "wrap" }}>
          <a href="#get-started" className="btn btn-primary" style={{ padding: "11px 18px", fontSize: 15 }}>
            get started
          </a>
          <a href="https://github.com/opensprint/opensprint" className="btn btn-secondary" style={{ padding: "11px 18px", fontSize: 15 }}>
            view on github
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
            </svg>
          </a>
        </div>

        <div style={{ marginTop: 28, display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
          <span className="install">
            <span className="prompt">$</span>
            <span>docker compose up -d</span>
            <span className="copy">copy</span>
          </span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--fg-subtle)" }}>
            → running in under 5 minutes
          </span>
        </div>
      </div>
    </section>
  );
}
