import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const API = process.env.API_URL ?? "http://localhost:3001";

export async function PATCH(req: Request, { params }: { params: Promise<{ issueId: string }> }) {
  const { issueId } = await params;
  const token = (await cookies()).get("token")?.value;
  const body = await req.json();
  const res = await fetch(`${API}/issues/${issueId}/move`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}
