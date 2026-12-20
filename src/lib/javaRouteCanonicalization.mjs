/**
 * Return the canonical Java pathname for a legacy/mixed-case Java URL.
 * Returning null means the path is already canonical or is not a Java route.
 */
export function canonicalJavaPathname(pathname) {
  if (typeof pathname !== "string" || !/^\\/java(?:\\/|$)/i.test(pathname)) {
    return null;
  }

  const canonical = pathname.replace(/^\\/java(?=\\/|$)/i, "/Java");
  return canonical === pathname ? null : canonical;
}
