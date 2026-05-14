# OpenSprint — App UI Kit

A high-fidelity recreation of the OpenSprint desktop app. Three-pane shell — sidebar / main / inspector — modeled on the Zed IDE: keyboard-first, dense, calm.

## Interactions in the demo

- **⌘K** opens the command palette. Type, arrow keys, enter, esc.
- **Click an issue card** on the board to open the right-side inspector.
- **Click "+ new"** in the todo column to fake-create an issue and watch it land.
- **Click "todo / in progress / done"** chips on the inspector to fake-change status.

It is not real code — handlers fake-mutate local state — but the visual surface is what the real app should look like.

## Files

| File | What |
|---|---|
| `index.html` | Loads tokens, React, then `app.jsx`. |
| `app.jsx` | Root state and composition (`AppShell` + palette overlay). |
| `Sidebar.jsx` | Left navigation: inbox, my issues, active, projects, teams. |
| `TopBar.jsx` | View-switcher (board / list / timeline) + filter chips + ⌘K hint. |
| `Board.jsx` + `IssueCard.jsx` | Kanban columns and the issue card primitive. |
| `Inspector.jsx` | Right-side issue detail panel. |
| `CommandPalette.jsx` | Floating ⌘K palette. |
| `StatusBar.jsx` | Bottom 28px mono strip. |
| `data.js` | Fake seed data — projects, issues, people. |
