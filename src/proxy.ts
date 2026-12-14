import { NextResponse, type NextRequest } from "next/server";

// English is served without a prefix: /projects/x is rendered by /en/projects/x.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/ar" || pathname.startsWith("/ar/")) return;

  const url = request.nextUrl.clone();
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  url.pathname = `/en${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next.js internals, API routes, metadata routes and files with an extension.
  matcher: [
    "/((?!_next|api|sitemap\\.xml|robots\\.txt|icon|.*opengraph-image|.*\\..*).*)",
  ],
};
