import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: "https://tuportafolio.com/sitemap.xml",
    host: "https://tuportafolio.com",
  };
}
