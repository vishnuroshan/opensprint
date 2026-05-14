import { NextRequest, NextResponse } from "next/server";

const API_URL = process.env.API_URL ?? "http://localhost:3001";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ columnId: string }> }
) {
  const token = req.cookies.get("token")?.value;
  if (!token) return NextResponse.json({ message: "unauthorized" }, { status: 401 });

  const { columnId } = await params;
  const body = await req.json() as unknown;
  const upstream = await fetch(`${API_URL}/columns/${columnId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(body),
  });

  const data = await upstream.json() as unknown;
  return NextResponse.json(data, { status: upstream.status });
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ columnId: string }> }
) {
  const token = req.cookies.get("token")?.value;
  if (!token) return NextResponse.json({ message: "unauthorized" }, { status: 401 });

  const { columnId } = await params;
  const upstream = await fetch(`${API_URL}/columns/${columnId}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });

  if (upstream.status === 204 || upstream.headers.get("content-length") === "0") {
    return new NextResponse(null, { status: upstream.status });
  }

  const data = await upstream.json() as unknown;
  return NextResponse.json(data, { status: upstream.status });
}
