import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      // Explicitly allow AI crawlers
      {
        userAgent: [
          "GPTBot",
          "ChatGPT-User",
          "OAI-SearchBot",
          "ClaudeBot",
          "anthropic-ai",
          "PerplexityBot",
          "Google-Extended",
          "CCBot",
          "Meta-ExternalAgent",
          "Applebot-Extended",
          "DuckAssistBot",
        ],
        allow: "/",
      },
    ],
    sitemap: "https://rayyans-showroom.vercel.app/sitemap.xml",
  };
}
