import test from "node:test";
import assert from "node:assert/strict";
import { createAdminGateRequest } from "../src/app/lib/adminGateRequest.mjs";

test("admin gate request exposes the session cookie through NextRequest.cookies", () => {
  const request = createAdminGateRequest("session=verified-token; theme=dark");
  assert.equal(request.cookies.get("session")?.value, "verified-token");
});

test("admin gate request without a session has no session cookie", () => {
  const request = createAdminGateRequest("");
  assert.equal(request.cookies.get("session"), undefined);
});
