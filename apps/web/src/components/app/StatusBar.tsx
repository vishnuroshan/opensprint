export default function StatusBar() {
  return (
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
        flex: "none",
      }}
    >
      <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
          <path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" />
        </svg>
        main
      </span>
      <span style={{ color: "var(--fg-subtle)" }}>·</span>
      <span>↑ 2 ↓ 0</span>
      <span style={{ color: "var(--fg-subtle)" }}>·</span>
      <span>0 issues failing ci</span>
      <span style={{ color: "var(--fg-subtle)" }}>·</span>
      <span>last sync 2m ago</span>

      <span style={{ marginLeft: "auto", display: "inline-flex", alignItems: "center", gap: 12 }}>
        <span>v0.14.2</span>
        <span style={{ color: "var(--fg-subtle)" }}>·</span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
          <span style={{ width: 6, height: 6, borderRadius: 999, background: "var(--success)", display: "inline-block" }} />
          connected
        </span>
      </span>
    </div>
  );
}
