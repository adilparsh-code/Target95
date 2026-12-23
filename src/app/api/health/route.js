import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * GET /api/health
 * Public liveness probe for uptime monitors (issue #172). Intentionally
 * returns no configuration, environment names, versions or dependency detail.
 */
export function GET() {
  return NextResponse.json({ ok: true, status: "up" }, { headers: { "Cache-Control": "no-store" } });
}
