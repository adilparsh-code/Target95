import { NextRequest } from "next/server.js";

/**
 * Build the Next.js request shape expected by server-auth helpers.
 * Native Web Request does not expose request.cookies.
 */
export function createAdminGateRequest(cookieHeader = "") {
  return new NextRequest("http://local", {
    headers: { cookie: String(cookieHeader || "") },
  });
}
