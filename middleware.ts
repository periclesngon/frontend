import { NextResponse, NextRequest } from "next/server"

export function middleware(req: NextRequest) {
  const url = req.nextUrl

  if (url.pathname === "/") {
    // Public landing is /welcome
    url.pathname = "/welcome"
    return NextResponse.redirect(url)
  }

  // Protect /home for authenticated users only (demo via localStorage is client-side; here we allow access to render shell)
  // We can't read localStorage here, so we rely on client redirect if needed. Keep /home public at edge but hide content client-side if not logged in.
  return NextResponse.next()
}

export const config = {
  matcher: ["/", "/home"],
}

