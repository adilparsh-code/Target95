import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import crypto from "node:crypto";

/**
 * Local-only storage for the staging test-account passwords.
 * The file lives outside the repository (default ~/.target95-staging/test-accounts.json,
 * mode 0600). The scripts never print passwords; a path inside the repo is refused so a
 * password can never be committed by accident.
 */
export function credentialsPath(env = process.env) {
  const target = path.resolve(env.STAGING_CREDENTIALS_FILE || path.join(os.homedir(), ".target95-staging", "test-accounts.json"));
  let repoRoot;
  try {
    repoRoot = execFileSync("git", ["rev-parse", "--show-toplevel"], { cwd: process.cwd(), encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    throw new Error("Unable to determine the repository root; refusing to store staging credentials.");
  }
  try {
    repoRoot = fs.realpathSync.native(path.resolve(repoRoot));
  } catch {
    throw new Error("Unable to resolve the repository root; refusing to store staging credentials.");
  }

  // Resolve the target itself, or its nearest existing parent plus the missing suffix.
  // This catches symlinked parents that look outside the worktree lexically but point inside it.
  let existing = target;
  const suffix = [];
  while (true) {
    try {
      // lstat (unlike existsSync) detects dangling symlinks. realpath below then
      // fails closed rather than allowing writeCredentials to follow the link later.
      fs.lstatSync(existing);
      break;
    } catch (error) {
      if (error?.code !== "ENOENT") {
        throw new Error("Unable to resolve the credentials path; refusing to store staging credentials.");
      }
      const parent = path.dirname(existing);
      if (parent === existing) {
        throw new Error("Unable to resolve the credentials path; refusing to store staging credentials.");
      }
      suffix.unshift(path.basename(existing));
      existing = parent;
    }
  }

  let canonicalTarget;
  try {
    canonicalTarget = path.resolve(fs.realpathSync.native(existing), ...suffix);
  } catch {
    throw new Error("Unable to resolve the credentials path; refusing to store staging credentials.");
  }

  if (canonicalTarget === repoRoot || canonicalTarget.startsWith(`${repoRoot}${path.sep}`)) {
    throw new Error("Refusing to keep credentials inside the repository. Set STAGING_CREDENTIALS_FILE to a path outside it.");
  }
  return canonicalTarget;
}

export function readCredentials(file) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return {};
  }
}

export function writeCredentials(file, data) {
  fs.mkdirSync(path.dirname(file), { recursive: true, mode: 0o700 });
  fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`, { mode: 0o600 });
  fs.chmodSync(file, 0o600);
}

/** 24 random bytes, base64url: strong, no shell-hostile characters. */
export function generatePassword() {
  return crypto.randomBytes(24).toString("base64url");
}
