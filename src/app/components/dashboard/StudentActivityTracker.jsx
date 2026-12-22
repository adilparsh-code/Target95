"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

const EXCLUDED_PATH = /^\/(?:$|login|register|forgot-password|reset-password|verify-email|admin|blog|privacy|terms|contact)(?:\/|$)/;

function getPageCategory(pathname) {
  if (pathname.startsWith("/dashboard")) return "dashboard";
  if (/chapter|subject|boardprep|icse|isc|cbse|java/i.test(pathname)) return "learning";
  if (/practice|quiz/i.test(pathname)) return "practice";
  if (/mock-test|mocktest/i.test(pathname)) return "mock-test";
  return "student-area";
}

export default function StudentActivityTracker() {
  const { user, loading } = useAuth();
  const pathname = usePathname();

  useEffect(() => {
    if (loading || !user?.uid || user.role !== "student" || !pathname || EXCLUDED_PATH.test(pathname)) return undefined;

    let disposed = false;
    const page = getPageCategory(pathname);
    const send = (eventType) => {
      if (disposed || document.visibilityState === "hidden") return;
      fetch("/api/student/activity", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({ page, eventType }),
      }).catch(() => {});
    };

    send("page_view");
    const interval = window.setInterval(() => send("heartbeat"), 5 * 60 * 1000);
    const onVisible = () => { if (document.visibilityState === "visible") send("heartbeat"); };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      disposed = true;
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [loading, user?.uid, user?.role, pathname]);

  return null;
}