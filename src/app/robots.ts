import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const base = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
  // Private areas stay out of search results.
  const hidden = ["admin", "account", "dashboard", "checkout", "orders", "login", "register", "forgot", "reset", "verify-email", "certificate"];
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", ...["ar", "en"].flatMap((l) => hidden.map((h) => `/${l}/${h}`))] }],
    sitemap: `${base}/sitemap.xml`,
  };
}
