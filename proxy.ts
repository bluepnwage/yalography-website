import { NextRequest, NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

export async function proxy(req: NextRequest) {
  const notFound = new URL("/404", req.url);
  const sessionCookie = getSessionCookie(req);

  if (!sessionCookie) {
    return NextResponse.rewrite(notFound);
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/admin/:path*"
};
