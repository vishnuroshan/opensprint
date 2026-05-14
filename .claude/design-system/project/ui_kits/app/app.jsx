// app.jsx — main composition + state
function App() {
  const [issues, setIssues] = React.useState(window.SEED_ISSUES);
  const [selectedId, setSelectedId] = React.useState('OS-1284');
  const [project, setProject] = React.useState('core');
  const [palette, setPalette] = React.useState(false);

  React.useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault(); setPalette(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const selected = issues.find((i) => i.id === selectedId);

  const onStatusChange = (newStatus) => {
    setIssues((all) => all.map((i) => (i.id === selectedId ? { ...i, status: newStatus, updated: 'just now' } : i)));
  };

  const onNew = () => {
    const n = issues.length + 1;
    const fake = { id: `OS-${1300 + n}`, title: 'new issue — add a title', status: 'todo', who: 'jl', label: 'docs', updated: 'just now', priority: 'p3' };
    setIssues((all) => [fake, ...all]);
    setSelectedId(fake.id);
  };

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg)', overflow: 'hidden' }}>
      <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
        <Sidebar activeProject={project} onSelectProject={setProject} />
        <main style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          <TopBar onPaletteOpen={() => setPalette(true)} onNew={onNew} />
          <Board issues={issues} selectedId={selectedId} onSelect={setSelectedId} onNew={onNew} />
        </main>
        <Inspector issue={selected} onClose={() => setSelectedId(null)} onStatusChange={onStatusChange} />
      </div>
      <StatusBar />
      <CommandPalette open={palette} onClose={() => setPalette(false)} onJump={setSelectedId} />
    </div>
  );
}

function ListView({ issues, selectedId, onSelect }) {
  return (
    <div style={{ flex: 1, overflow: 'auto', padding: '8px 0', background: 'var(--bg)' }}>
      {issues.map((i) => {
        const st = window.STATUSES[i.status];
        const p = window.PEOPLE.find((x) => x.id === i.who);
        const lab = window.LABELS[i.label];
        const active = i.id === selectedId;
        return (
          <div key={i.id} onClick={() => onSelect(i.id)}
            style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: '6px 18px',
              borderBottom: '1px solid var(--border)', cursor: 'pointer',
              background: active ? 'var(--bg-selected)' : 'transparent',
              borderLeft: active ? '2px solid var(--brand-terracotta)' : '2px solid transparent',
              paddingLeft: active ? 16 : 18,
            }}>
            <span style={{ width: 6, height: 6, borderRadius: 999, background: st.dot, flex: 'none' }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-muted)', flex: 'none', width: 64 }}>{i.id}</span>
            <span style={{ fontSize: 13, color: 'var(--fg)', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{i.title}</span>
            {lab && <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, background: lab.bg, color: lab.fg, padding: '1px 6px', borderRadius: 3, flex: 'none' }}>{i.label}</span>}
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--fg-subtle)', width: 60, textAlign: 'right' }}>{i.updated}</span>
            <span style={{ width: 18, height: 18, borderRadius: 999, background: p?.color || 'var(--border-strong)', color: '#fff', fontSize: 9.5, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, flex: 'none' }}>{p?.id || '·'}</span>
          </div>
        );
      })}
    </div>
  );
}

function TimelinePlaceholder() {
  return (
    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)', color: 'var(--fg-subtle)' }}>
      <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 22, color: 'var(--fg-muted)' }}>timeline view</div>
        <div style={{ fontSize: 13 }}>not implemented in this kit · would render a gantt-style strip here</div>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
