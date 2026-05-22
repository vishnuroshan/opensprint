const PILLARS = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M9 3v18M15 3v18" />
      </svg>
    ),
    title: "one board. that’s it.",
    body: "no roadmaps, no epics, no okrs. a kanban with the columns you need and the issues you actually have.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    title: "self-hosted by default.",
    body: "one docker compose, one postgres. running on your box in under five minutes. no telemetry. no upsell.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M2 9h20" />
        <path d="m7 14 2 2 6-6" />
      </svg>
    ),
    title: "keyboard-first.",
    body: "every action has a shortcut. press ⌘K to open the command palette. the mouse is optional, the trackpad is for animals.",
  },
];

export default function Pillars() {
  return (
    <section className="section" style={{ paddingTop: 40 }}>
      <div className="container">
        <div className="eyebrow" style={{ marginBottom: 14 }}>the jira alternative for people who like undo.</div>
        <h2
          style={{
            fontSize: 32,
            fontWeight: 600,
            letterSpacing: "-0.015em",
            maxWidth: 640,
            margin: "0 0 56px",
            lineHeight: 1.2,
          }}
        >
          three opinions. every one of them in service of focus.
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
          {PILLARS.map((p) => (
            <article
              key={p.title}
              style={{
                background: "var(--bg-elevated)",
                border: "1px solid var(--border)",
                borderRadius: 10,
                padding: 24,
                display: "flex",
                flexDirection: "column",
                gap: 14,
                boxShadow: "var(--shadow-1)",
              }}
            >
              <span className="feature-icon">{p.icon}</span>
              <h3 style={{ margin: 0, fontSize: 18, fontWeight: 600, color: "var(--fg)", letterSpacing: "-0.01em" }}>{p.title}</h3>
              <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.55, color: "var(--fg-muted)" }}>{p.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
