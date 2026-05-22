import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const API = process.env.API_URL ?? "http://localhost:3001";

async function authHeaders() {
  const token = (await cookies()).get("token")?.value;
  return { Authorization: `Bearer ${token}` };
}

export async function GET() {
  const res = await fetch(`${API}/notifications`, { headers: await authHeaders() });
  return NextResponse.json(await res.json(), { status: res.status });
}
