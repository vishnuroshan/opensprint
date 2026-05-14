export interface Person {
  id: string;
  name: string;
  color: string;
}

export interface LabelStyle {
  bg: string;
  fg: string;
}

export interface StatusStyle {
  label: string;
  dot: string;
  bg: string;
  fg: string;
}

export interface Project {
  id: string;
  name: string;
  icon: string;
}

export type StatusKey = "todo" | "prog" | "review" | "done" | "blocked";
export type LabelKey = "performance" | "bug" | "ui" | "infra" | "docs";
export type Priority = "p1" | "p2" | "p3";

export interface Issue {
  id: string;
  title: string;
  status: StatusKey;
  who: string | null;
  label: LabelKey;
  updated: string;
  priority: Priority;
}

export const PEOPLE: Person[] = [
  { id: "jl", name: "jamie lee",  color: "#C2522D" },
  { id: "mt", name: "morgan tan", color: "#4D6F8F" },
  { id: "ki", name: "kira ito",   color: "#5D8054" },
  { id: "ra", name: "raj aiyar",  color: "#8A5A9A" },
  { id: "sb", name: "sam björk",  color: "#B78534" },
  { id: "on", name: "olu nweke",  color: "#B15A86" },
];

export const LABELS: Record<LabelKey, LabelStyle> = {
  performance: { bg: "#F4E8C8", fg: "#8a6320" },
  bug:         { bg: "#F3D8CF", fg: "#8a352e" },
  ui:          { bg: "#D8E1EC", fg: "#3a567a" },
  infra:       { bg: "#E8ECD9", fg: "#4a6843" },
  docs:        { bg: "#EDE5D6", fg: "#6B6155" },
};

export const STATUSES: Record<StatusKey, StatusStyle> = {
  todo:    { label: "todo",        dot: "#97897a", bg: "#EDE5D6", fg: "#6B6155" },
  prog:    { label: "in progress", dot: "#B78534", bg: "#F4E8C8", fg: "#8a6320" },
  review:  { label: "in review",   dot: "#4D6F8F", bg: "#D8E1EC", fg: "#3a567a" },
  done:    { label: "done",        dot: "#5D8054", bg: "#E8ECD9", fg: "#4a6843" },
  blocked: { label: "blocked",     dot: "#A8443C", bg: "#F3D8CF", fg: "#8a352e" },
};

export const PROJECTS: Project[] = [
  { id: "core",    name: "opensprint-core", icon: "cube" },
  { id: "docs",    name: "docs",            icon: "book" },
  { id: "landing", name: "landing-site",    icon: "globe" },
];

export const SEED_ISSUES: Issue[] = [
  { id: "OS-1284", title: "palette: prefix-weighted fuzzy match",                         status: "todo",    who: "jl", label: "performance", updated: "3d",        priority: "p2" },
  { id: "OS-1291", title: "webhook payloads truncated above 64kb on self-hosted instances", status: "todo",    who: "mt", label: "bug",         updated: "yesterday", priority: "p1" },
  { id: "OS-1304", title: "cli: opensprint issues ls --mine flag",                         status: "todo",    who: null, label: "docs",        updated: "today",     priority: "p3" },
  { id: "OS-1310", title: "dark theme: sidebar contrast on retina",                        status: "todo",    who: "ra", label: "ui",          updated: "1h",        priority: "p3" },

  { id: "OS-1267", title: "rewrite the issue inspector with shadcn dialog",                status: "prog",    who: "ki", label: "ui",          updated: "20m",       priority: "p2" },
  { id: "OS-1278", title: "postgres migration: nullable assignees",                        status: "prog",    who: "jl", label: "infra",       updated: "2h",        priority: "p1" },
  { id: "OS-1289", title: "yaml schema: workflows can reference labels",                   status: "prog",    who: "sb", label: "docs",        updated: "4h",        priority: "p2" },

  { id: "OS-1212", title: "oauth: bitbucket support behind a flag",                        status: "review",  who: "on", label: "infra",       updated: "6h",        priority: "p3" },

  { id: "OS-1254", title: "dark theme: tune sidebar contrast",                             status: "done",    who: "ra", label: "ui",          updated: "2d",        priority: "p3" },
  { id: "OS-1259", title: "docs: write self-hosting guide for nix",                        status: "done",    who: "sb", label: "docs",        updated: "2d",        priority: "p2" },
  { id: "OS-1262", title: "sentry-style breadcrumbs in error reporter",                    status: "done",    who: "mt", label: "infra",       updated: "3d",        priority: "p2" },

  { id: "OS-1244", title: "safari: input focus ring rendered 1px too thick",               status: "blocked", who: "jl", label: "ui",          updated: "1w",        priority: "p3" },
];
