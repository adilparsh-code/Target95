import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getAdminAuth, getAdminDb } from "@/app/lib/firebase-admin";
import { verifyActiveSession } from "@/lib/accountStatus.mjs";
import { checkDashboardSession, DASHBOARD_SESSION_STATE } from "@/app/lib/dashboardSession.mjs";

export const metadata = {
  title: "Dashboard | Target95+",
  description: "Track your Target95+ learning progress, practice activity and upcoming mock tests.",
};

// This layout reads an httpOnly session cookie and must not be prerendered.
export const dynamic = "force-dynamic";

export default async function DashboardLayout({ children }) {
  const sessionCookie = (await cookies()).get("session")?.value ?? "";
  const access = await checkDashboardSession(sessionCookie, (cookie) =>
    verifyActiveSession(cookie, { auth: getAdminAuth(), adminDb: getAdminDb() })
  );

  if (access.status === DASHBOARD_SESSION_STATE.MISSING || access.status === DASHBOARD_SESSION_STATE.INVALID) {
    redirect("/login?next=/dashboard&reason=session-invalid");
  }

  if (access.status === DASHBOARD_SESSION_STATE.UNAVAILABLE) {
    // Keep the existing cookie; this is an infrastructure outage, not a
    // rejected credential. The login page can show a retryable message.
    console.error("[dashboard] session verification unavailable:", access.errorCode);
    redirect("/login?next=/dashboard&reason=session-unavailable");
  }

  return children;
}
