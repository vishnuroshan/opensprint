import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const API = process.env.API_URL ?? "http://localhost:3001";

async function authHeaders() {
  const token = (await cookies()).get("token")?.value;
  return { Authorization: `Bearer ${token}` };
}

export async function GET() {
  const res = await fetch(`${API}/workspaces`, { headers: await authHeaders() });
  return NextResponse.json(await res.json(), { status: res.status });
}

export async function POST(req: Request) {
  const body = await req.json();
  const res = await fetch(`${API}/workspaces`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...(await authHeaders()) },
    body: JSON.stringify(body),
  });
  return NextResponse.json(await res.json(), { status: res.status });
}
