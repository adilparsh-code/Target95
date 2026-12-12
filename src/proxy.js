import { NextResponse } from "next/server";

const protectedPrefixes = [
  "/admin",
  "/analytics",
  "/bookmarks",
  "/dashboard",
  "/student/dashboard",
  "/daily-challenge",
  "/ai-tutor",
  "/mock-test",
  "/my-learning",
  "/practice",
  "/profile",
  "/rewards",
  "/settings",
  "/teacher",
];

const authPages = new Set(["/login", "/register", "/forgot-password"]);
const canonicalOrigin = "https://target95.web.app";

function noindex(response) {
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

/**
 * Lowercase Java URLs were previously implemented as duplicate App Router
 * routes beside /Java. On case-insensitive deployments that creates a route
 * collision. Redirect legacy aliases here, before App Router route matching.
 *
 * Match only the first path segment, preserve the full suffix and query string,
 * and keep the redirect permanent to match the old permanentRedirect behavior.
 */
function redirectLegacyJavaPath(request) {
  // Use the raw request URL rather than NextURL.pathname, which may already
  // have had its path casing normalized by the hosting router.
  const incomingUrl = new URL(request.url);
  const match = incomingUrl.pathname.match(/^\/java(?=\/|$)(.*)$/);
  if (!match) return null;

  incomingUrl.pathname = `/Java${match[1]}`;
  return noindex(NextResponse.redirect(incomingUrl, 308));
}

export function proxy(request) {
  const legacyJavaRedirect = redirectLegacyJavaPath(request);
  if (legacyJavaRedirect) return legacyJavaRedirect;

  const pathname = request.nextUrl.pathname;
  const session = request.cookies.get("session")?.value;
  const isProtected = protectedPrefixes.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );

  if (isProtected && !session) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("next", pathname);
    return noindex(NextResponse.redirect(loginUrl));
  }

  // A valid session cookie is not treated as proof of a role here. Role
  // authorization remains enforced by Firebase/ProtectedRoute until the
  // server-side role-claims migration is completed.
  if (authPages.has(pathname) && session) {
    return noindex(NextResponse.redirect(new URL("/dashboard", request.url)));
  }

  const response = NextResponse.next();
  if (pathname.toLowerCase().startsWith("/java")) {
    const rawPath = new URL(request.url).pathname;
    response.headers.set("X-Debug-Raw-Path", rawPath);
    response.headers.set("X-Debug-Next-Path", pathname);
    for (const key of ["x-original-url", "x-rewrite-url", "x-invoke-path", "x-matched-path"]) {
      const value = request.headers.get(key);
      if (value) response.headers.set(`X-Debug-${key.replaceAll("_", "-")}`, value.slice(0, 200));
    }
  }
  if (isProtected || authPages.has(pathname)) return noindex(response);

  // Public pages receive a query-free HTTP canonical. The lowercase Java
  // aliases redirect before this can be indexed, while their /Java targets
  // retain their explicit route metadata.
  response.headers.set("Link", `<${canonicalOrigin}${pathname}>; rel="canonical"`);
  return response;
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)"],
};
