import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Don't advertise the framework version.
  poweredByHeader: false,
  // Serve modern image formats from the optimizer where the browser supports them.
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      // Legacy indexed URL from the previous showroom: send its ranking
      // signals to the current e-commerce service page instead of 404ing.
      { source: "/online-stores", destination: "/services/online-store-jordan", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        // Security headers on every route (invisible to visitors).
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
        ],
      },
      // Machine-readable AI files stay fetchable and indexable for AI
      // crawlers. Only Google/Bing are told not to index them: the txt
      // files were outranking the homepage in web search and
      // cannibalising its result. robots.txt still allows crawling.
      ...["/llms.txt", "/llms-full.txt", "/ai.txt", "/projects.txt", "/profile.json"].map((source) => ({
        source,
        headers: [
          { key: "X-Robots-Tag", value: "googlebot: noindex" },
          { key: "X-Robots-Tag", value: "bingbot: noindex" },
        ],
      })),
      {
        // Project covers and the portrait change rarely: let browsers keep them
        // for a week instead of revalidating on every visit.
        source: "/work/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" },
        ],
      },
      {
        source: "/portrait.webp",
        headers: [
          { key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" },
        ],
      },
    ];
  },
};

export default nextConfig;
