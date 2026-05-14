import { NextRequest, NextResponse } from "next/server";

const API_URL = process.env.API_URL ?? "http://localhost:3001";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ workspaceId: string }> }
) {
  const token = req.cookies.get("token")?.value;
  if (!token) return NextResponse.json({ message: "unauthorized" }, { status: 401 });

  const { workspaceId } = await params;
  const upstream = await fetch(`${API_URL}/workspaces/${workspaceId}/projects`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  const data = await upstream.json() as unknown;
  return NextResponse.json(data, { status: upstream.status });
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ workspaceId: string }> }
) {
  const token = req.cookies.get("token")?.value;
  if (!token) return NextResponse.json({ message: "unauthorized" }, { status: 401 });

  const { workspaceId } = await params;
  const body = await req.json() as unknown;
  const upstream = await fetch(`${API_URL}/workspaces/${workspaceId}/projects`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(body),
  });

  const data = await upstream.json() as unknown;
  return NextResponse.json(data, { status: upstream.status });
}
