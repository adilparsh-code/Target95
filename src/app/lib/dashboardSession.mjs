export const DASHBOARD_SESSION_STATE = Object.freeze({
  MISSING: "missing",
  INVALID: "invalid",
  VALID: "valid",
  UNAVAILABLE: "unavailable",
});

export async function checkDashboardSession(sessionCookie, verifySession) {
  if (!sessionCookie) return { status: DASHBOARD_SESSION_STATE.MISSING, user: null };
  try {
    const user = await verifySession(sessionCookie);
    return user
      ? { status: DASHBOARD_SESSION_STATE.VALID, user }
      : { status: DASHBOARD_SESSION_STATE.INVALID, user: null };
  } catch (error) {
    return {
      status: DASHBOARD_SESSION_STATE.UNAVAILABLE,
      user: null,
      errorCode: error?.code || error?.name || "unknown",
    };
  }
}
