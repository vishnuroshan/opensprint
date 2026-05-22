import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const API = process.env.API_URL ?? "http://localhost:3001";

async function authHeaders() {
  const token = (await cookies()).get("token")?.value;
  return { Authorization: `Bearer ${token}` };
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ workspaceId: string }> }
) {
  const { workspaceId } = await params;
  const res = await fetch(`${API}/workspaces/${workspaceId}/projects`, {
    headers: await authHeaders(),
  });
  return NextResponse.json(await res.json(), { status: res.status });
}

export async function POST(
  req: Request,
  { params }: { params: Promise<{ workspaceId: string }> }
) {
  const { workspaceId } = await params;
  const body = await req.json();
  const res = await fetch(`${API}/workspaces/${workspaceId}/projects`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...(await authHeaders()) },
    body: JSON.stringify(body),
  });
  return NextResponse.json(await res.json(), { status: res.status });
}
