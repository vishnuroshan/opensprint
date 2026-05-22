import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const API = process.env.API_URL ?? "http://localhost:3001";

async function authToken() {
  return (await cookies()).get("token")?.value;
}

export async function GET(_req: Request, { params }: { params: Promise<{ issueId: string }> }) {
  const { issueId } = await params;
  const token = await authToken();
  const res = await fetch(`${API}/issues/${issueId}/attachments`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return NextResponse.json(await res.json(), { status: res.status });
}

export async function POST(req: Request, { params }: { params: Promise<{ issueId: string }> }) {
  const { issueId } = await params;
  const token = await authToken();
  const formData = await req.formData();
  const res = await fetch(`${API}/issues/${issueId}/attachments`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });
  return NextResponse.json(await res.json(), { status: res.status });
}
