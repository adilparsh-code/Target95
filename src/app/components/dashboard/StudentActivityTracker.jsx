"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function StudentActivityTracker() {
  const { user, loading } = useAuth();
  const pathname = usePathname();
  useEffect(() => {
    if (loading || !user?.uid || user.role !== "student") return undefined;
    let disposed = false;
    const record = () => {
      if (disposed || document.visibilityState === "hidden") return;
      fetch("/api/student/activity", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({ page: "dashboard" }),
      }).catch(() => {});
    };
    record();
    const interval = window.setInterval(record, 5 * 60 * 1000);
    const onVisible = () => { if (document.visibilityState === "visible") record(); };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      disposed = true;
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [loading, user?.uid, user?.role, pathname]);
  return null;
}