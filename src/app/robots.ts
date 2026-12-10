import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://kokobuilders.co.uk/sitemap.xml",
    host: "https://kokobuilders.co.uk",
  };
}
