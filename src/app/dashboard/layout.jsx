import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getAdminAuth, getAdminDb } from "@/app/lib/firebase-admin";
import { SESSION_VALIDITY, readActiveSession } from "@/lib/accountStatus.mjs";

export const metadata = {
  title: "Dashboard | Target95+",
  description: "Track your Target95+ learning progress, practice activity and upcoming mock tests.",
};

// The gate below reads the session cookie, so this cannot be prerendered.
export const dynamic = "force-dynamic";

/**
 * Server-side gate for every page under /dashboard.
 *
 * The client-side ProtectedRoute still exists for role-aware UI, but it must
 * not be the only check: a client-only guard renders the protected shell and
 * relies on the browser to redirect. This layout refuses to render the page at
 * all unless the httpOnly session cookie verifies server-side against an
 * active profile, and every failure — including an outage — denies access.
 */
export default async function DashboardLayout({ children }) {
  const sessionCookieValue = (await cookies()).get("session")?.value ?? "";
  if (!sessionCookieValue) redirect("/login?next=/dashboard");

  let session;
  try {
    session = await readActiveSession(sessionCookieValue, {
      auth: getAdminAuth(),
      adminDb: getAdminDb(),
    });
  } catch (error) {
    // Admin initialisation failed. Deny access; log the code only.
    console.error("[dashboard] session check unavailable:", error?.code ?? error?.name ?? "unknown");
    redirect("/login?next=/dashboard");
  }

  if (session.validity === SESSION_VALIDITY.UNAVAILABLE) {
    console.error("[dashboard] session check unavailable:", session.error?.code ?? "unknown");
  }
  if (session.validity !== SESSION_VALIDITY.VALID) redirect("/login?next=/dashboard");

  return children;
}
