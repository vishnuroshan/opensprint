import { NextRequest, NextResponse } from "next/server";

const API_URL = process.env.API_URL ?? "http://localhost:3001";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ workspaceId: string }> }
) {
  const token = req.cookies.get("token")?.value;
  if (!token) return NextResponse.json({ message: "unauthorized" }, { status: 401 });

  const { workspaceId } = await params;
  const upstream = await fetch(`${API_URL}/workspaces/${workspaceId}/members`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  const data = await upstream.json() as unknown;
  return NextResponse.json(data, { status: upstream.status });
}
