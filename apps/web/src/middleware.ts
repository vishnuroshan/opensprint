import { NextResponse, type NextRequest } from "next/server";

const PROTECTED = ["/", "/board", "/onboarding"];
const AUTH_PAGES = ["/login", "/register"];
const PUBLIC = ["/invite"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("token")?.value;

  const isPublic = PUBLIC.some((p) => pathname.startsWith(p));
  const isProtected = !isPublic && PROTECTED.some((p) => pathname === p || pathname.startsWith(p + "/"));
  const isAuthPage = AUTH_PAGES.some((p) => pathname.startsWith(p));

  if (isProtected && !token) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  if (isAuthPage && token) {
    const url = request.nextUrl.clone();
    url.pathname = "/board";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/board/:path*", "/onboarding/:path*", "/login", "/register", "/invite/:path*", "/board/settings/:path*"],
};
