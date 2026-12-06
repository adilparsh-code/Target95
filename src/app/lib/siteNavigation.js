// Single source of truth for site-wide links. Navbar (desktop + mobile) and Footer
// both read from here so a route is added, renamed or removed in exactly one place.

export const navGroups = [
  {
    label: "Learn",
    items: [
      { href: "/study", label: "Study Chapters", description: "Notes and concepts by chapter", icon: "📖" },
      { href: "/learn", label: "Board Curriculum", description: "Boards, classes and subjects", icon: "📚" },
      { href: "/isc", label: "ICSE & ISC", description: "Class IX to XII", icon: "🎓" },
      { href: "/cbse", label: "CBSE", description: "Class IX to XII", icon: "💻" },
      { href: "/office", label: "Microsoft Office", description: "Word, Excel and PowerPoint", icon: "📄" },
    ],
  },
  {
    label: "Practice",
    items: [
      { href: "/question-bank", label: "Question Bank", description: "Topic-wise board-style questions", icon: "📘" },
      { href: "/mock-test", label: "Mock Tests", description: "Timed exam simulations", icon: "📝" },
      { href: "/daily-challenge", label: "Daily Challenge", description: "One question a day, earn XP", icon: "⚡" },
      { href: "/ai-tutor", label: "AI Tutor", description: "Get unstuck on any concept", icon: "🤖" },
    ],
  },
  {
    label: "My Space",
    items: [
      { href: "/dashboard", label: "Dashboard", description: "Your progress at a glance", icon: "📊" },
      { href: "/my-learning", label: "My Learning", description: "Your personal roadmap", icon: "🧭" },
      { href: "/analytics", label: "Analytics", description: "Strengths and weak topics", icon: "📈" },
      { href: "/rewards", label: "Rewards", description: "Badges and streaks", icon: "🏆" },
    ],
  },
];

export const standaloneLinks = [
  { href: "/blog", label: "Blog", description: "Guides and exam tips", icon: "📰" },
  { href: "/about", label: "About", description: "Our mission", icon: "ℹ️" },
  { href: "/contact", label: "Contact", description: "Get in touch", icon: "✉️" },
];

// Desktop bar: grouped dropdowns first, then plain links.
export const desktopNav = [
  ...navGroups.map((group) => ({ label: group.label, dropdown: group.items })),
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
];

export const footerColumns = [
  {
    title: "Learn",
    items: [
      { label: "Study Chapters", href: "/study" },
      { label: "Board Curriculum", href: "/learn" },
      { label: "ICSE & ISC", href: "/isc" },
      { label: "CBSE", href: "/cbse" },
      { label: "Microsoft Office", href: "/office" },
    ],
  },
  {
    title: "Practice",
    items: [
      { label: "Question Bank", href: "/question-bank" },
      { label: "Mock Tests", href: "/mock-test" },
      { label: "Daily Challenge", href: "/daily-challenge" },
      { label: "AI Tutor", href: "/ai-tutor" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "About Us", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Contact Us", href: "/contact" },
      { label: "Report a Bug", href: "/report-bug" },
    ],
  },
  {
    title: "Legal",
    items: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Copyright & Content Use", href: "/copyright" },
    ],
  },
];

export const SUPPORT_EMAIL = "support@target95.com";

/** True when `pathname` is `href` or a child route of it. "/" only matches exactly. */
export function isRouteActive(pathname, href) {
  if (!href || !pathname) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
