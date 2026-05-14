import { NextRequest, NextResponse } from "next/server";

const API_URL = process.env.API_URL ?? "http://localhost:3001";

export async function POST(req: NextRequest) {
  const body = await req.json() as unknown;

  const upstream = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await upstream.json() as { token?: string; message?: string | string[] };

  if (!upstream.ok) {
    return NextResponse.json({ message: data.message ?? "registration failed" }, { status: upstream.status });
  }

  const response = NextResponse.json({ ok: true }, { status: 201 });
  response.cookies.set("token", data.token!, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return response;
}
