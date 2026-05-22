"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { useAppContext } from "@/app/(app)/app-context";

interface Label {
  id: string;
  name: string;
  color: string;
}

interface Member {
  userId: string;
  user: { id: string; name: string; avatarColor: string };
}

interface IssueDetail {
  id: string;
  number: number;
  title: string;
  description: string | null;
  priority: "P1" | "P2" | "P3" | null;
  dueDate: string | null;
  columnId: string | null;
  createdAt: string;
  assignee: { id: string; name: string; avatarColor: string } | null;
  labels: Array<{ label: Label }>;
  commentCount: number;
}

interface Comment {
  id: string;
  body: string;
  createdAt: string;
  author: { id: string; name: string; avatarColor: string };
}

interface Activity {
  id: string;
  type: string;
  payload: Record<string, unknown>;
  createdAt: string;
  actor: { id: string; name: string; avatarColor: string };
}

interface Attachment {
  id: string;
  filename: string;
  url: string;
  size: number;
  mimeType: string;
  createdAt: string;
  uploadedBy: { id: string; name: string; avatarColor: string };
}

interface IssueModalProps {
  issueId: string;
  projectId: string;
  workspaceId: string;
  onClose: () => void;
  onUpdated: () => void;
}

const PRIORITY_OPTIONS = ["P1", "P2", "P3"] as const;
const PRIORITY_COLORS: Record<string, { bg: string; fg: string }> = {
  P1: { bg: "var(--danger-bg)", fg: "var(--danger)" },
  P2: { bg: "var(--warning-bg)", fg: "var(--warning)" },
  P3: { bg: "var(--bg-sunken)", fg: "var(--fg-muted)" },
};

function getInitials(name: string): string {
  return name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function relativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function activityText(event: Activity): string {
  const p = event.payload;
  switch (event.type) {
    case "issue_created": return "created this issue";
    case "comment_added": return "left a comment";
    case "label_added": return `added label "${String(p.name ?? "")}"`;
    case "label_removed": return `removed label "${String(p.name ?? "")}"`;
    case "assignee_changed": return p.name ? `assigned to ${String(p.name)}` : "unassigned";
    case "due_date_changed": return p.dueDate ? `set due date to ${formatDate(String(p.dueDate))}` : "removed due date";
    case "issue_updated": {
      const field = Object.keys(p)[0] ?? "issue";
      return `updated ${field}`;
    }
    default: return event.type.replace(/_/g, " ");
  }
}

export default function IssueModal({ issueId, projectId, workspaceId, onClose, onUpdated }: IssueModalProps) {
  const { currentUser } = useAppContext();
  const [issue, setIssue] = useState<IssueDetail | null>(null);
  const [members, setMembers] = useState<Member[]>([]);
  const [projectLabels, setProjectLabels] = useState<Label[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);
  const [activity, setActivity] = useState<Activity[]>([]);
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"comments" | "activity">("comments");

  const [editingTitle, setEditingTitle] = useState(false);
  const [titleDraft, setTitleDraft] = useState("");
  const [editingDesc, setEditingDesc] = useState(false);
  const [descDraft, setDescDraft] = useState("");

  const [commentDraft, setCommentDraft] = useState("");
  const [submittingComment, setSubmittingComment] = useState(false);
  const [editingCommentId, setEditingCommentId] = useState<string | null>(null);
  const [editCommentDraft, setEditCommentDraft] = useState("");

  const [mentionQuery, setMentionQuery] = useState<string | null>(null);
  const [mentionIndex, setMentionIndex] = useState(0);
  const commentTextareaRef = useRef<HTMLTextAreaElement>(null);

  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dropZoneRef = useRef<HTMLDivElement>(null);

  const [showAssigneeMenu, setShowAssigneeMenu] = useState(false);
  const [showLabelMenu, setShowLabelMenu] = useState(false);
  const [showLabelManager, setShowLabelManager] = useState(false);
  const [newLabelName, setNewLabelName] = useState("");
  const [newLabelColor, setNewLabelColor] = useState("#6B7280");

  const overlayRef = useRef<HTMLDivElement>(null);

  const mentionCandidates = mentionQuery !== null
    ? members.filter((m) => m.user.name.toLowerCase().startsWith(mentionQuery.toLowerCase()))
    : [];

  function handleCommentChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    const val = e.target.value;
    setCommentDraft(val);
    const cursor = e.target.selectionStart ?? val.length;
    const textBeforeCursor = val.slice(0, cursor);
    const match = /@(\w*)$/.exec(textBeforeCursor);
    if (match) {
      setMentionQuery(match[1]);
      setMentionIndex(0);
    } else {
      setMentionQuery(null);
    }
  }

  function handleCommentKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (mentionQuery !== null && mentionCandidates.length > 0) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setMentionIndex((i) => Math.min(i + 1, mentionCandidates.length - 1));
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setMentionIndex((i) => Math.max(i - 1, 0));
        return;
      }
      if (e.key === "Enter" || e.key === "Tab") {
        e.preventDefault();
        insertMention(mentionCandidates[mentionIndex].user.name);
        return;
      }
      if (e.key === "Escape") {
        setMentionQuery(null);
        return;
      }
    }
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") void addComment();
  }

  function insertMention(name: string) {
    const textarea = commentTextareaRef.current;
    if (!textarea) return;
    const cursor = textarea.selectionStart ?? commentDraft.length;
    const before = commentDraft.slice(0, cursor);
    const after = commentDraft.slice(cursor);
    const replaced = before.replace(/@(\w*)$/, `@${name} `);
    const newVal = replaced + after;
    setCommentDraft(newVal);
    setMentionQuery(null);
    setTimeout(() => {
      textarea.focus();
      const newCursor = replaced.length;
      textarea.setSelectionRange(newCursor, newCursor);
    }, 0);
  }

  const load = useCallback(async () => {
    setLoading(true);
    const [issueRes, membersRes, labelsRes, commentsRes, activityRes, attachmentsRes] =
      await Promise.all([
        fetch(`/api/issues/${issueId}`),
        fetch(`/api/workspaces/${workspaceId}/members`),
        fetch(`/api/projects/${projectId}/labels`),
        fetch(`/api/issues/${issueId}/comments`),
        fetch(`/api/issues/${issueId}/activity`),
        fetch(`/api/issues/${issueId}/attachments`),
      ]);
    if (issueRes.ok) setIssue(await issueRes.json() as IssueDetail);
    if (membersRes.ok) setMembers(await membersRes.json() as Member[]);
    if (labelsRes.ok) setProjectLabels(await labelsRes.json() as Label[]);
    if (commentsRes.ok) setComments(await commentsRes.json() as Comment[]);
    if (activityRes.ok) setActivity(await activityRes.json() as Activity[]);
    if (attachmentsRes.ok) setAttachments(await attachmentsRes.json() as Attachment[]);
    setLoading(false);
  }, [issueId, projectId, workspaceId]);

  useEffect(() => { void load(); }, [load]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  async function patchIssue(patch: Partial<IssueDetail>) {
    if (!issue) return;
    const prev = issue;
    setIssue({ ...issue, ...patch });
    const res = await fetch(`/api/issues/${issueId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    if (!res.ok) { setIssue(prev); return; }
    onUpdated();
  }

  async function assignIssue(assigneeId: string | null, assignee: IssueDetail["assignee"]) {
    if (!issue) return;
    const prev = issue;
    setIssue({ ...issue, assignee });
    const res = await fetch(`/api/issues/${issueId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ assigneeId }),
    });
    if (!res.ok) { setIssue(prev); return; }
    onUpdated();
  }

  async function saveTitle() {
    if (!titleDraft.trim() || titleDraft === issue?.title) { setEditingTitle(false); return; }
    await patchIssue({ title: titleDraft.trim() });
    setEditingTitle(false);
  }

  async function saveDesc() {
    if (descDraft === (issue?.description ?? "")) { setEditingDesc(false); return; }
    await patchIssue({ description: descDraft || null });
    setEditingDesc(false);
  }

  async function addComment() {
    if (!commentDraft.trim()) return;
    setSubmittingComment(true);
    const res = await fetch(`/api/issues/${issueId}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ body: commentDraft.trim() }),
    });
    if (res.ok) {
      const comment = await res.json() as Comment;
      setComments((prev) => [...prev, comment]);
      setCommentDraft("");
      onUpdated();
    }
    setSubmittingComment(false);
  }

  async function saveEditComment(commentId: string) {
    if (!editCommentDraft.trim()) return;
    const res = await fetch(`/api/comments/${commentId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ body: editCommentDraft.trim() }),
    });
    if (res.ok) {
      setComments((prev) =>
        prev.map((c) => (c.id === commentId ? { ...c, body: editCommentDraft.trim() } : c))
      );
      setEditingCommentId(null);
    }
  }

  async function deleteComment(commentId: string) {
    setComments((prev) => prev.filter((c) => c.id !== commentId));
    await fetch(`/api/comments/${commentId}`, { method: "DELETE" });
    onUpdated();
  }

  async function toggleLabel(label: Label) {
    if (!issue) return;
    const has = issue.labels.some((l) => l.label.id === label.id);
    const prev = issue;
    const optimistic = has
      ? { ...issue, labels: issue.labels.filter((l) => l.label.id !== label.id) }
      : { ...issue, labels: [...issue.labels, { label }] };
    setIssue(optimistic);
    const res = await fetch(`/api/issues/${issueId}/labels/${label.id}`, {
      method: has ? "DELETE" : "POST",
    });
    if (!res.ok) { setIssue(prev); }
    else onUpdated();
  }

  async function createLabel() {
    if (!newLabelName.trim()) return;
    const res = await fetch(`/api/projects/${projectId}/labels`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newLabelName.trim(), color: newLabelColor }),
    });
    if (res.ok) {
      const label = await res.json() as Label;
      setProjectLabels((prev) => [...prev, label]);
      setNewLabelName("");
    }
  }

  async function deleteLabel(labelId: string) {
    await fetch(`/api/labels/${labelId}`, { method: "DELETE" });
    setProjectLabels((prev) => prev.filter((l) => l.id !== labelId));
    if (issue) {
      setIssue({ ...issue, labels: issue.labels.filter((l) => l.label.id !== labelId) });
    }
    onUpdated();
  }

  async function uploadFile(file: File) {
    setUploadProgress(0);
    const formData = new FormData();
    formData.append("file", file);
    const xhr = new XMLHttpRequest();
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) setUploadProgress(Math.round((e.loaded / e.total) * 100));
    };
    xhr.onload = () => {
      if (xhr.status < 300) {
        const attachment = JSON.parse(xhr.responseText) as Attachment;
        setAttachments((prev) => [...prev, attachment]);
        onUpdated();
      }
      setUploadProgress(null);
    };
    xhr.onerror = () => setUploadProgress(null);
    xhr.open("POST", `/api/issues/${issueId}/attachments`);
    xhr.send(formData);
  }

  async function deleteAttachment(attachmentId: string) {
    setAttachments((prev) => prev.filter((a) => a.id !== attachmentId));
    await fetch(`/api/attachments/${attachmentId}`, { method: "DELETE" });
    onUpdated();
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) void uploadFile(file);
  }

  if (loading || !issue) {
    return (
      <div ref={overlayRef} style={overlayStyle} onClick={(e) => { if (e.target === overlayRef.current) onClose(); }}>
        <div style={modalStyle}>
          <div style={{ padding: 32, color: "var(--fg-subtle)", fontFamily: "var(--font-mono)", fontSize: 12 }}>
            loading…
          </div>
        </div>
      </div>
    );
  }

  const issueLabels = new Set(issue.labels.map((l) => l.label.id));

  return (
    <div
      ref={overlayRef}
      style={overlayStyle}
      onClick={(e) => { if (e.target === overlayRef.current) onClose(); }}
    >
      <div style={modalStyle}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "16px 20px", borderBottom: "1px solid var(--border)", flexShrink: 0 }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--fg-muted)" }}>
            #{issue.number}
          </span>
          <div style={{ flex: 1 }} />
          <button onClick={onClose} style={iconBtnStyle} aria-label="Close">✕</button>
        </div>

        <div style={{ display: "flex", flex: 1, minHeight: 0 }}>
          {/* Main content */}
          <div style={{ flex: 1, overflowY: "auto", padding: "20px 24px", display: "flex", flexDirection: "column", gap: 16 }}>
            {/* Title */}
            {editingTitle ? (
              <input
                autoFocus
                value={titleDraft}
                onChange={(e) => setTitleDraft(e.target.value)}
                onBlur={() => void saveTitle()}
                onKeyDown={(e) => {
                  if (e.key === "Enter") void saveTitle();
                  if (e.key === "Escape") setEditingTitle(false);
                }}
                style={{
                  fontSize: 18, fontWeight: 600, fontFamily: "var(--font-serif)",
                  color: "var(--fg)", background: "var(--bg-sunken)",
                  border: "1px solid var(--border-focus)", borderRadius: 6,
                  padding: "6px 8px", outline: "none", width: "100%",
                }}
              />
            ) : (
              <h2
                onClick={() => { setTitleDraft(issue.title); setEditingTitle(true); }}
                style={{ fontSize: 18, fontWeight: 600, fontFamily: "var(--font-serif)", color: "var(--fg)", margin: 0, cursor: "text", lineHeight: 1.3 }}
              >
                {issue.title}
              </h2>
            )}

            {/* Description */}
            <div>
              <div style={fieldLabelStyle}>Description</div>
              {editingDesc ? (
                <textarea
                  autoFocus
                  value={descDraft}
                  onChange={(e) => setDescDraft(e.target.value)}
                  onBlur={() => void saveDesc()}
                  onKeyDown={(e) => {
                    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") void saveDesc();
                    if (e.key === "Escape") setEditingDesc(false);
                  }}
                  rows={4}
                  style={{
                    width: "100%", background: "var(--bg-sunken)", border: "1px solid var(--border-focus)",
                    borderRadius: 6, padding: "8px 10px", fontSize: 13, fontFamily: "var(--font-sans)",
                    color: "var(--fg)", outline: "none", resize: "vertical", boxSizing: "border-box",
                  }}
                />
              ) : (
                <div
                  onClick={() => { setDescDraft(issue.description ?? ""); setEditingDesc(true); }}
                  style={{ fontSize: 13, color: issue.description ? "var(--fg)" : "var(--fg-subtle)", lineHeight: 1.6, cursor: "text", minHeight: 28, padding: "4px 0" }}
                >
                  {issue.description ?? "Add a description…"}
                </div>
              )}
            </div>

            {/* Labels display */}
            {issue.labels.length > 0 && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                {issue.labels.map(({ label }) => (
                  <span key={label.id} style={{ fontFamily: "var(--font-mono)", fontSize: 10, background: label.color + "22", color: label.color, padding: "2px 8px", borderRadius: 3, border: `1px solid ${label.color}44` }}>
                    {label.name}
                  </span>
                ))}
              </div>
            )}

            {/* Attachments */}
            <div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                <div style={fieldLabelStyle}>Attachments {attachments.length > 0 && `(${attachments.length})`}</div>
                <button onClick={() => fileInputRef.current?.click()} style={{ ...fieldLabelStyle, cursor: "pointer", color: "var(--brand-terracotta)", background: "none", border: 0, padding: 0, marginBottom: 6 }}>
                  attach file
                </button>
              </div>
              <input ref={fileInputRef} type="file" style={{ display: "none" }} onChange={(e) => { const f = e.target.files?.[0]; if (f) void uploadFile(f); }} />

              {/* Drop zone */}
              <div
                ref={dropZoneRef}
                onDrop={handleDrop}
                onDragOver={(e) => e.preventDefault()}
                style={{
                  border: "1px dashed var(--border)", borderRadius: 6, padding: "10px 12px",
                  display: "flex", flexDirection: "column", gap: 6,
                  background: "var(--bg-sunken)", minHeight: 40,
                }}
              >
                {uploadProgress !== null && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                    <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--fg-muted)" }}>Uploading… {uploadProgress}%</div>
                    <div style={{ height: 3, background: "var(--border)", borderRadius: 2 }}>
                      <div style={{ height: "100%", width: `${uploadProgress}%`, background: "var(--brand-terracotta)", borderRadius: 2, transition: "width 100ms" }} />
                    </div>
                  </div>
                )}
                {attachments.length === 0 && uploadProgress === null && (
                  <div style={{ fontSize: 11, color: "var(--fg-subtle)", textAlign: "center", padding: "4px 0" }}>Drop files here or use attach file</div>
                )}
                {attachments.map((att) => (
                  <div key={att.id} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--fg-muted)", flexShrink: 0 }}>📎</span>
                    <a href={att.url} target="_blank" rel="noreferrer" style={{ fontSize: 12, color: "var(--fg)", textDecoration: "none", flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {att.filename}
                    </a>
                    <span style={{ fontSize: 10, color: "var(--fg-subtle)", fontFamily: "var(--font-mono)", flexShrink: 0 }}>{formatSize(att.size)}</span>
                    {(currentUser?.id === att.uploadedBy.id) && (
                      <button onClick={() => void deleteAttachment(att.id)} style={{ ...iconBtnStyle, fontSize: 10, color: "var(--danger)" }}>✕</button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Tabs */}
            <div style={{ borderBottom: "1px solid var(--border)", display: "flex", gap: 0 }}>
              {(["comments", "activity"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    background: "transparent", border: 0, cursor: "pointer",
                    fontFamily: "var(--font-mono)", fontSize: 11,
                    textTransform: "uppercase", letterSpacing: "0.06em",
                    color: activeTab === tab ? "var(--fg)" : "var(--fg-muted)",
                    padding: "6px 14px 8px",
                    borderBottom: activeTab === tab ? "2px solid var(--brand-terracotta)" : "2px solid transparent",
                    marginBottom: -1,
                  }}
                >
                  {tab}{tab === "comments" && comments.length > 0 ? ` (${comments.length})` : ""}
                </button>
              ))}
            </div>

            {/* Comments tab */}
            {activeTab === "comments" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {comments.map((comment) => (
                  <div key={comment.id} style={{ display: "flex", gap: 10 }}>
                    <span style={{ width: 24, height: 24, borderRadius: 999, background: comment.author.avatarColor, color: "#fff", fontSize: 10, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, flexShrink: 0, marginTop: 2 }}>
                      {getInitials(comment.author.name)}
                    </span>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 4 }}>
                        <span style={{ fontSize: 12, fontWeight: 500, color: "var(--fg)" }}>{comment.author.name}</span>
                        <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--fg-subtle)" }}>{relativeTime(comment.createdAt)}</span>
                        {currentUser?.id === comment.author.id && (
                          <>
                            <button onClick={() => { setEditingCommentId(comment.id); setEditCommentDraft(comment.body); }} style={{ ...iconBtnStyle, fontSize: 10, marginLeft: "auto" }}>edit</button>
                            <button onClick={() => void deleteComment(comment.id)} style={{ ...iconBtnStyle, fontSize: 10, color: "var(--danger)" }}>delete</button>
                          </>
                        )}
                      </div>
                      {editingCommentId === comment.id ? (
                        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                          <textarea
                            autoFocus
                            value={editCommentDraft}
                            onChange={(e) => setEditCommentDraft(e.target.value)}
                            rows={3}
                            style={{ width: "100%", background: "var(--bg-sunken)", border: "1px solid var(--border-focus)", borderRadius: 6, padding: "6px 8px", fontSize: 13, fontFamily: "var(--font-sans)", color: "var(--fg)", outline: "none", resize: "vertical", boxSizing: "border-box" }}
                          />
                          <div style={{ display: "flex", gap: 6 }}>
                            <button onClick={() => void saveEditComment(comment.id)} style={primaryBtnStyle}>Save</button>
                            <button onClick={() => setEditingCommentId(null)} style={ghostBtnStyle}>Cancel</button>
                          </div>
                        </div>
                      ) : (
                        <div style={{ fontSize: 13, color: "var(--fg)", lineHeight: 1.5, whiteSpace: "pre-wrap" }}>{comment.body}</div>
                      )}
                    </div>
                  </div>
                ))}

                {/* Add comment */}
                <div style={{ display: "flex", gap: 10 }}>
                  {currentUser && (
                    <span style={{ width: 24, height: 24, borderRadius: 999, background: currentUser.avatarColor, color: "#fff", fontSize: 10, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, flexShrink: 0, marginTop: 2 }}>
                      {getInitials(currentUser.name)}
                    </span>
                  )}
                  <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
                    <div style={{ position: "relative" }}>
                      <textarea
                        ref={commentTextareaRef}
                        placeholder="Add a comment…"
                        value={commentDraft}
                        onChange={handleCommentChange}
                        onKeyDown={handleCommentKeyDown}
                        rows={3}
                        style={{ width: "100%", background: "var(--bg-sunken)", border: "1px solid var(--border)", borderRadius: 6, padding: "8px 10px", fontSize: 13, fontFamily: "var(--font-sans)", color: "var(--fg)", outline: "none", resize: "vertical", boxSizing: "border-box" }}
                      />
                      {mentionQuery !== null && mentionCandidates.length > 0 && (
                        <div style={{ position: "absolute", bottom: "calc(100% + 4px)", left: 0, background: "var(--bg-elevated)", border: "1px solid var(--border-strong)", borderRadius: 8, boxShadow: "var(--shadow-3)", zIndex: 50, minWidth: 180, overflow: "hidden" }}>
                          {mentionCandidates.map((m, i) => (
                            <button
                              key={m.userId}
                              onMouseDown={(e) => { e.preventDefault(); insertMention(m.user.name); }}
                              style={{ display: "flex", alignItems: "center", gap: 8, width: "100%", padding: "7px 10px", background: i === mentionIndex ? "var(--bg-selected)" : "transparent", border: "none", cursor: "pointer", textAlign: "left" }}
                            >
                              <span style={{ width: 20, height: 20, borderRadius: 999, background: m.user.avatarColor, color: "#fff", fontSize: 9, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, flexShrink: 0 }}>
                                {getInitials(m.user.name)}
                              </span>
                              <span style={{ fontSize: 13, color: "var(--fg)" }}>{m.user.name}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    {commentDraft.trim() && (
                      <div style={{ display: "flex", gap: 6 }}>
                        <button onClick={() => void addComment()} disabled={submittingComment} style={primaryBtnStyle}>
                          {submittingComment ? "Saving…" : "Comment"}
                        </button>
                        <button onClick={() => setCommentDraft("")} style={ghostBtnStyle}>Cancel</button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Activity tab */}
            {activeTab === "activity" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {activity.length === 0 && (
                  <div style={{ fontSize: 12, color: "var(--fg-subtle)", padding: "8px 0" }}>No activity yet.</div>
                )}
                {activity.map((event) => (
                  <div key={event.id} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                    <span style={{ width: 20, height: 20, borderRadius: 999, background: event.actor.avatarColor, color: "#fff", fontSize: 9, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, flexShrink: 0, marginTop: 1 }}>
                      {getInitials(event.actor.name)}
                    </span>
                    <div style={{ flex: 1 }}>
                      <span style={{ fontSize: 12, color: "var(--fg)", fontWeight: 500 }}>{event.actor.name}</span>
                      <span style={{ fontSize: 12, color: "var(--fg-muted)" }}> {activityText(event)}</span>
                    </div>
                    <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--fg-subtle)", flexShrink: 0 }}>{relativeTime(event.createdAt)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right sidebar */}
          <div style={{ width: 220, borderLeft: "1px solid var(--border)", padding: "20px 16px", display: "flex", flexDirection: "column", gap: 18, overflowY: "auto", flexShrink: 0 }}>
            {/* Priority */}
            <div>
              <div style={fieldLabelStyle}>Priority</div>
              <div style={{ display: "flex", gap: 4 }}>
                {PRIORITY_OPTIONS.map((p) => {
                  const c = PRIORITY_COLORS[p];
                  const active = issue.priority === p;
                  return (
                    <button key={p} onClick={() => void patchIssue({ priority: p })} style={{ flex: 1, padding: "4px 0", fontSize: 10.5, fontFamily: "var(--font-mono)", border: `1px solid ${active ? c.fg : "var(--border)"}`, borderRadius: 4, background: active ? c.bg : "transparent", color: active ? c.fg : "var(--fg-muted)", cursor: "pointer" }}>
                      {p}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Assignee */}
            <div style={{ position: "relative" }}>
              <div style={fieldLabelStyle}>Assignee</div>
              <button onClick={() => setShowAssigneeMenu((v) => !v)} style={sidebarFieldStyle}>
                {issue.assignee ? (
                  <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ width: 18, height: 18, borderRadius: 999, background: issue.assignee.avatarColor, color: "#fff", fontSize: 9, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, flexShrink: 0 }}>
                      {getInitials(issue.assignee.name)}
                    </span>
                    <span style={{ fontSize: 12, color: "var(--fg)" }}>{issue.assignee.name}</span>
                  </span>
                ) : (
                  <span style={{ fontSize: 12, color: "var(--fg-subtle)" }}>Unassigned</span>
                )}
              </button>
              {showAssigneeMenu && (
                <div style={dropdownStyle}>
                  <button onClick={() => { void assignIssue(null, null); setShowAssigneeMenu(false); }} style={dropItemStyle}>
                    <span style={{ color: "var(--fg-subtle)", fontSize: 12 }}>None</span>
                  </button>
                  {members.map((m) => (
                    <button key={m.userId} onClick={() => { void assignIssue(m.user.id, { id: m.user.id, name: m.user.name, avatarColor: m.user.avatarColor }); setShowAssigneeMenu(false); }} style={dropItemStyle}>
                      <span style={{ width: 18, height: 18, borderRadius: 999, background: m.user.avatarColor, color: "#fff", fontSize: 9, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, flexShrink: 0 }}>
                        {getInitials(m.user.name)}
                      </span>
                      <span style={{ fontSize: 12, color: "var(--fg)" }}>{m.user.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Due Date */}
            <div>
              <div style={fieldLabelStyle}>Due Date</div>
              <input
                type="date"
                value={issue.dueDate ? issue.dueDate.slice(0, 10) : ""}
                onChange={(e) => void patchIssue({ dueDate: e.target.value || null })}
                style={{ ...sidebarFieldStyle, cursor: "pointer", fontFamily: "var(--font-mono)", fontSize: 11, padding: "5px 8px", color: issue.dueDate ? "var(--fg)" : "var(--fg-subtle)" }}
              />
            </div>

            {/* Labels */}
            <div style={{ position: "relative" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={fieldLabelStyle}>Labels</div>
                <button onClick={() => setShowLabelManager((v) => !v)} style={{ ...fieldLabelStyle, cursor: "pointer", color: "var(--brand-terracotta)", background: "none", border: 0, padding: 0, marginBottom: 6 }}>
                  manage
                </button>
              </div>
              <button onClick={() => setShowLabelMenu((v) => !v)} style={sidebarFieldStyle}>
                <span style={{ fontSize: 12, color: "var(--fg-subtle)" }}>
                  {issueLabels.size === 0 ? "Add labels…" : `${issueLabels.size} label${issueLabels.size > 1 ? "s" : ""}`}
                </span>
              </button>
              {showLabelMenu && (
                <div style={dropdownStyle}>
                  {projectLabels.length === 0 && (
                    <div style={{ padding: "8px 10px", fontSize: 11, color: "var(--fg-subtle)" }}>No labels yet</div>
                  )}
                  {projectLabels.map((label) => (
                    <button key={label.id} onClick={() => void toggleLabel(label)} style={dropItemStyle}>
                      <span style={{ width: 8, height: 8, borderRadius: 999, background: label.color, flexShrink: 0 }} />
                      <span style={{ fontSize: 12, color: "var(--fg)", flex: 1 }}>{label.name}</span>
                      {issueLabels.has(label.id) && <span style={{ fontSize: 10, color: "var(--brand-terracotta)" }}>✓</span>}
                    </button>
                  ))}
                </div>
              )}
              {showLabelManager && (
                <div style={{ marginTop: 8, background: "var(--bg-sunken)", borderRadius: 6, padding: "10px 12px", display: "flex", flexDirection: "column", gap: 8 }}>
                  <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--fg-muted)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Manage Labels</div>
                  {projectLabels.map((label) => (
                    <div key={label.id} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ width: 8, height: 8, borderRadius: 999, background: label.color, flexShrink: 0 }} />
                      <span style={{ fontSize: 11, color: "var(--fg)", flex: 1 }}>{label.name}</span>
                      <button onClick={() => void deleteLabel(label.id)} style={{ ...iconBtnStyle, fontSize: 10, color: "var(--danger)" }}>✕</button>
                    </div>
                  ))}
                  <div style={{ display: "flex", gap: 4, marginTop: 4 }}>
                    <input type="color" value={newLabelColor} onChange={(e) => setNewLabelColor(e.target.value)} style={{ width: 28, height: 26, border: "1px solid var(--border)", borderRadius: 4, cursor: "pointer", padding: 2 }} />
                    <input placeholder="Label name" value={newLabelName} onChange={(e) => setNewLabelName(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") void createLabel(); }} style={{ flex: 1, fontSize: 11, fontFamily: "var(--font-sans)", background: "var(--bg-elevated)", border: "1px solid var(--border-focus)", borderRadius: 4, padding: "4px 6px", color: "var(--fg)", outline: "none" }} />
                    <button onClick={() => void createLabel()} style={{ fontSize: 11, fontFamily: "var(--font-sans)", background: "var(--brand-terracotta)", color: "#fff", border: 0, borderRadius: 4, padding: "4px 8px", cursor: "pointer" }}>Add</button>
                  </div>
                </div>
              )}
            </div>

            {/* Created */}
            <div>
              <div style={fieldLabelStyle}>Created</div>
              <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--fg-muted)" }}>{formatDate(issue.createdAt)}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const overlayStyle: React.CSSProperties = {
  position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)",
  zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center",
};

const modalStyle: React.CSSProperties = {
  background: "var(--bg-elevated)", border: "1px solid var(--border-strong)",
  borderRadius: 12, width: "min(900px, 94vw)", maxHeight: "88vh",
  display: "flex", flexDirection: "column",
  boxShadow: "0 20px 60px rgba(0,0,0,0.28)", overflow: "hidden",
};

const fieldLabelStyle: React.CSSProperties = {
  fontFamily: "var(--font-mono)", fontSize: 10, textTransform: "uppercase",
  letterSpacing: "0.06em", color: "var(--fg-muted)", marginBottom: 6,
};

const sidebarFieldStyle: React.CSSProperties = {
  display: "flex", alignItems: "center", gap: 6, width: "100%",
  background: "var(--bg-sunken)", border: "1px solid var(--border)",
  borderRadius: 5, padding: "5px 8px", cursor: "pointer", textAlign: "left",
  fontFamily: "var(--font-sans)",
};

const dropdownStyle: React.CSSProperties = {
  position: "absolute", top: "100%", left: 0, right: 0, zIndex: 20,
  background: "var(--bg-elevated)", border: "1px solid var(--border-strong)",
  borderRadius: 6, padding: 4, display: "flex", flexDirection: "column", gap: 2,
  boxShadow: "0 4px 16px rgba(0,0,0,0.14)", marginTop: 2,
};

const dropItemStyle: React.CSSProperties = {
  display: "flex", alignItems: "center", gap: 8, background: "transparent",
  border: 0, borderRadius: 4, padding: "6px 8px", cursor: "pointer",
  width: "100%", textAlign: "left",
};

const iconBtnStyle: React.CSSProperties = {
  background: "transparent", border: 0, cursor: "pointer",
  color: "var(--fg-subtle)", fontSize: 12, padding: "2px 6px", borderRadius: 4, lineHeight: 1,
};

const primaryBtnStyle: React.CSSProperties = {
  background: "var(--brand-terracotta)", color: "#fff", border: 0,
  borderRadius: 5, padding: "5px 12px", fontSize: 12, fontFamily: "var(--font-sans)",
  cursor: "pointer",
};

const ghostBtnStyle: React.CSSProperties = {
  background: "transparent", color: "var(--fg-muted)", border: "1px solid var(--border)",
  borderRadius: 5, padding: "5px 12px", fontSize: 12, fontFamily: "var(--font-sans)",
  cursor: "pointer",
};
