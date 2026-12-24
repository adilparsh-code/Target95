import { NextResponse } from "next/server";
import { getAdminDb, getAdminAuth } from "@/app/lib/firebase-admin";
import { verifyActiveSession } from "@/lib/accountStatus.mjs";
import { createActivityHandler } from "@/lib/studentActivityHandler.mjs";

export const dynamic = "force-dynamic";

export const POST = createActivityHandler({
  getDb: getAdminDb,
  getAuth: getAdminAuth,
  verifySession: verifyActiveSession,
  jsonResponse: (body, status = 200) => NextResponse.json(body, { status }),
});
