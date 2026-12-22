"use client";

import { AuthProvider } from "@/context/AuthContext";
import StudentActivityTracker from "@/app/components/dashboard/StudentActivityTracker";

export default function AuthProviderWrapper({ children }) {
  return <AuthProvider><StudentActivityTracker />{children}</AuthProvider>;
}