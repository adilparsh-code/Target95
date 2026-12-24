import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

// Regression guard for issue #168: every API route handler must perform a
// server-side authorization check. A new route.js without one fails this test.
const API_ROOT = path.join(process.cwd(), "src/app/api");

const GUARD_PATTERNS = [
  /adminGuard\(/,
  /requireAdmin\(/,
  /requireBlogAdmin\(/,
  /getVerifiedSession/,
  /verifySession:/,
  /isAuthorizedCronRequest/,
  /verifySessionCookie\(/,
  /verifyIdToken\(/,
  /TARGET95_ADMIN_BOOTSTRAP_SECRET/,
];

function collectRoutes(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return collectRoutes(full);
    return entry.name === "route.js" ? [full] : [];
  });
}

// Routes that are public on purpose. Each entry needs a written reason.
const PUBLIC_ROUTES = new Map([
  ["src/app/api/health/route.js", "uptime probe; returns a constant, no data"],
]);

const routes = collectRoutes(API_ROOT);

test("API route inventory is not empty", () => {
  assert.ok(routes.length > 0);
});

for (const file of routes) {
  const rel = path.relative(process.cwd(), file);
  test(`${rel} performs a server-side auth check`, (t) => {
    if (PUBLIC_ROUTES.has(rel)) {
      const source = fs.readFileSync(file, "utf8");
      assert.ok(!/getAdminDb|getAdminAuth|process\.env/.test(source), `${rel} is public and must not touch data or env`);
      return;
    }
    const source = fs.readFileSync(file, "utf8");
    assert.ok(
      GUARD_PATTERNS.some((pattern) => pattern.test(source)),
      `${rel} has no recognised auth guard. Add one (adminGuard, getVerifiedSession, cron secret) or extend GUARD_PATTERNS with justification.`
    );
  });
}

test("admin routes never rely on getVerifiedSession alone", () => {
  for (const file of routes.filter((f) => f.includes(`${path.sep}api${path.sep}admin${path.sep}`))) {
    const source = fs.readFileSync(file, "utf8");
    assert.match(source, /adminGuard\(|requireAdmin\(/, `${file} must use an admin-role guard`);
  }
});
