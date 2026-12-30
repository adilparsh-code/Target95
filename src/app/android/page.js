import { redirect } from "next/navigation";

/**
 * Android app entry route.
 * Existing login and session security remain authoritative.
 */
export const metadata = {
  title: "Target95 Android",
  description: "Continue learning with Target95 on Android.",
  robots: { index: false, follow: false },
};

export default function AndroidEntryPage() {
  redirect("/login?source=android");
}
