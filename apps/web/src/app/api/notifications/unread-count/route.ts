import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const API = process.env.API_URL ?? "http://localhost:3001";

export async function GET() {
  const token = (await cookies()).get("token")?.value;
  const res = await fetch(`${API}/notifications/unread-count`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return NextResponse.json(await res.json(), { status: res.status });
}
