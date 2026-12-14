import { redirect } from "next/navigation";

/**
 * Android entry route.
 *
 * Keep this route server-side and redirect into the same student experience
 * used by the website. Authentication and authorization remain enforced by
 * the existing Target95 routes and session APIs; the Android wrapper must not
 * create a separate client-side trust boundary.
 */
export const metadata = {
  title: "Target95 Android",
  description: "Continue learning with Target95 on Android.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AndroidEntryPage() {
  redirect("/dashboard");
}
