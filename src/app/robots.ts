import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      {
        userAgent: [
          "Googlebot", "Bingbot", "GPTBot", "ChatGPT-User", "OAI-SearchBot",
          "ClaudeBot", "Claude-User", "Claude-SearchBot", "anthropic-ai",
          "PerplexityBot", "Perplexity-User", "Google-Extended", "CCBot",
          "Meta-ExternalAgent", "Meta-ExternalFetcher", "Applebot",
          "Applebot-Extended", "DuckAssistBot", "cohere-ai", "YouBot",
          "Amazonbot", "Bytespider", "MistralAI-User", "DuckDuckBot",
          "GoogleOther", "YandexBot", "ia_archiver", "Diffbot", "Timpibot",
        ],
        allow: ["/", "/llms.txt", "/llms-full.txt", "/ai.txt", "/profile.json", "/projects.txt", "/sitemap.xml"],
        disallow: ["/api/"],
      },
    ],
    sitemap: "https://rayyans-showroom.vercel.app/sitemap.xml",
    host: "https://rayyans-showroom.vercel.app",
  };
}
