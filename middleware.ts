import { NextRequest, NextResponse } from "next/server";
import { unsealData } from "iron-session";
import { sessionOptions, type SessionData } from "./lib/session";

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  if (pathname === "/admin/login") return NextResponse.next();

  if (pathname.startsWith("/admin")) {
    const cookieValue = request.cookies.get(sessionOptions.cookieName)?.value;

    if (!cookieValue) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }

    try {
      const session = await unsealData<SessionData>(cookieValue, {
        password: sessionOptions.password as string,
      });
      if (!session.isAdmin) {
        return NextResponse.redirect(new URL("/admin/login", request.url));
      }
    } catch {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
