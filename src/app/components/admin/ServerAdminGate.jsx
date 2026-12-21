import { headers as nextHeaders } from "next/headers";
import { requireAdmin } from "@/app/lib/server-auth";
import { createAdminGateRequest } from "@/app/lib/adminGateRequest.mjs";
import AdminAccessDenied from "./AdminAccessDenied";

/** Server-side RBAC gate: client-side guards are UX only, never authorization. */
export default async function ServerAdminGate({ children }) {
  const headerList = await nextHeaders();
  const cookie = headerList.get("cookie") || "";
  const session = cookie.split(";").map((part) => part.trim()).find((part) => part.startsWith("session="));
  // server-auth requires NextRequest.cookies; native Web Request does not expose it.
  const request = createAdminGateRequest(session || "");
  const admin = await requireAdmin(request);
  if (!admin) return <AdminAccessDenied />;
  return children;
}
