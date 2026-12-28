import { NextResponse, type NextRequest } from "next/server"

// Keep the deferred portal out of this release, including bookmarked and API routes.
export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname.replace(/\/$/, "")
  if (path.startsWith("/api/") || !["GET", "HEAD"].includes(request.method)) {
    return new Response(null, { status: 404 })
  }
  const destination = path === "/portal/terms" ? "/terms" : "/contact"
  return NextResponse.redirect(new URL(destination, request.url), 307)
}

export const config = { matcher: ["/portal/:path*", "/api/portal/:path*"] }
