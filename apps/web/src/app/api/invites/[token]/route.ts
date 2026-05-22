import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const API = process.env.API_URL ?? "http://localhost:3001";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ token: string }> }
) {
  const { token } = await params;
  const res = await fetch(`${API}/invites/${token}`);
  return NextResponse.json(await res.json(), { status: res.status });
}

export async function POST(
  _req: Request,
  { params }: { params: Promise<{ token: string }> }
) {
  const { token } = await params;
  const authToken = (await cookies()).get("token")?.value;
  const res = await fetch(`${API}/invites/${token}/accept`, {
    method: "POST",
    headers: { Authorization: `Bearer ${authToken}` },
  });
  return NextResponse.json(await res.json(), { status: res.status });
}
