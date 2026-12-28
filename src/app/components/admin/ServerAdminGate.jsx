import { headers as nextHeaders } from "next/headers";
import { requireAdmin } from "@/app/lib/server-auth";
import { createAdminGateRequest } from "@/app/lib/adminGateRequest.mjs";
import AdminAccessDenied from "./AdminAccessDenied";

/**
 * Server-side RBAC gate for /admin/*.
 *
 * ProtectedRoute (client-side) is convenience UX only — this gate re-checks
 * the verified session cookie on the server for every admin page render, so a
 * non-admin (or unsigned) visitor can never receive admin UI markup.
 */
export default async function ServerAdminGate({ children }) {
  const headerList = await nextHeaders();
  const cookie = headerList.get("cookie") || "";
  const session = cookie
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith("session="));

  // requireAdmin reads NextRequest.cookies; a native Web Request has no
  // cookies API and silently makes every server-side admin check fail.
  const request = createAdminGateRequest(session || "");
  const admin = await requireAdmin(request);

  if (!admin) {
    return <AdminAccessDenied />;
  }

  return children;
}
