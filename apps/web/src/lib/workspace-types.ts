export interface Workspace {
  id: string;
  slug: string;
  name: string;
  membersCount?: number;
}

export interface Project {
  id: string;
  slug: string;
  name: string;
  icon?: string;
  board?: { id: string };
}
