export default function robots() {
  const siteUrl = "https://target95.vercel.app";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin/", "/dashboard", "/profile", "/settings", "/login", "/register", "/forgot-password"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
